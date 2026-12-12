-- 0015 Koppelen (bedrijf, begeleiders) en trainingen (12 dec 2026)
-- A. Een deelnemer hoort bij een bedrijf (werkgever) en eventueel een gemeente; de soort wordt gecontroleerd.
-- B. Eigenaren (beheerders) koppelen deelnemers aan begeleiders: zichzelf of medewerkers die zij aannemen.
-- C. Trainingen: de modules en lessen uit de modulecatalogus, en per deelnemer welke modules gevolgd worden.

-- ---------- A. bedrijf en gemeente: juiste soort ----------
create or replace function public.tg_deelnemer_organisaties() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.werkgever_org_id is not null and not exists (select 1 from public.organisaties o where o.id = new.werkgever_org_id and o.soort = 'werkgever') then
    raise exception 'werkgever_ongeldig' using errcode = '22023';
  end if;
  if new.gemeente_org_id is not null and not exists (select 1 from public.organisaties o where o.id = new.gemeente_org_id and o.soort = 'gemeente') then
    raise exception 'gemeente_ongeldig' using errcode = '22023';
  end if;
  return new;
end $$;
revoke execute on function public.tg_deelnemer_organisaties() from public, anon, authenticated;
create trigger deelnemers_organisaties before insert or update of werkgever_org_id, gemeente_org_id on public.deelnemers
  for each row execute function public.tg_deelnemer_organisaties();

-- ---------- B. begeleiders koppelen (alleen beheerder) ----------
-- Overzicht van wie begeleider kan zijn (actieve begeleiders en beheerders). Alleen voor beheerders.
create or replace function public.begeleiders_lijst()
returns table (id uuid, naam text, rol public.rol)
language sql stable security definer set search_path = public as $$
  select p.id, p.naam, p.rol from public.profielen p
  where public.is_beheerder() and p.actief and p.rol in ('begeleider', 'beheerder')
  order by p.naam
$$;

create or replace function public.koppel_begeleider(p_deelnemer uuid, p_profiel uuid, p_hoofd boolean default false)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_beheerder() then raise exception 'geen_toegang' using errcode = '42501'; end if;
  if not exists (select 1 from public.deelnemers where id = p_deelnemer) then raise exception 'deelnemer_onbekend' using errcode = '22023'; end if;
  if not exists (select 1 from public.profielen where id = p_profiel and actief and rol in ('begeleider', 'beheerder')) then
    raise exception 'geen_begeleider' using errcode = '22023';
  end if;
  insert into public.toewijzingen (deelnemer_id, profiel_id, rol, hoofd)
  values (p_deelnemer, p_profiel, 'begeleider', coalesce(p_hoofd, false))
  on conflict (deelnemer_id, profiel_id) do update set rol = 'begeleider', hoofd = excluded.hoofd or public.toewijzingen.hoofd;
  if coalesce(p_hoofd, false) then
    update public.toewijzingen set hoofd = false
     where deelnemer_id = p_deelnemer and rol = 'begeleider' and profiel_id <> p_profiel and hoofd;
  end if;
end $$;

create or replace function public.ontkoppel_begeleider(p_deelnemer uuid, p_profiel uuid)
returns void language plpgsql security definer set search_path = public as $$
declare was_hoofd boolean;
begin
  if not public.is_beheerder() then raise exception 'geen_toegang' using errcode = '42501'; end if;
  if (select count(*) from public.toewijzingen where deelnemer_id = p_deelnemer and rol = 'begeleider') <= 1 then
    raise exception 'laatste_begeleider' using errcode = '22023';
  end if;
  delete from public.toewijzingen where deelnemer_id = p_deelnemer and profiel_id = p_profiel and rol = 'begeleider'
  returning hoofd into was_hoofd;
  if coalesce(was_hoofd, false) then
    update public.toewijzingen set hoofd = true
     where (deelnemer_id, profiel_id) = (select deelnemer_id, profiel_id from public.toewijzingen
                                          where deelnemer_id = p_deelnemer and rol = 'begeleider' order by created_at limit 1);
  end if;
end $$;

revoke all on function public.begeleiders_lijst(), public.koppel_begeleider(uuid, uuid, boolean), public.ontkoppel_begeleider(uuid, uuid) from public, anon;
grant execute on function public.begeleiders_lijst(), public.koppel_begeleider(uuid, uuid, boolean), public.ontkoppel_begeleider(uuid, uuid) to authenticated;

-- ---------- C. trainingen ----------
create table if not exists public.modules (
  id text primary key,                 -- bijv. 'werktaal', 'logistiek'
  naam text not null,
  groep text not null check (groep in ('basis', 'sector')),
  voor_wie text,
  doelen text[] not null default '{}',
  woorden text[] not null default '{}',
  certificaat text,                    -- alleen voorbereiding; examen bij erkende instelling
  volgorde int not null default 0,
  actief boolean not null default true
);
create table if not exists public.lessen (
  id uuid primary key default gen_random_uuid(),
  module_id text not null references public.modules (id) on delete cascade,
  titel text not null,
  soort text,                          -- Werktaal, Vaktaal, Digitaal, Werknemersvaardigheid, Veilig werken, Kennis
  duur_minuten int,
  volgorde int not null default 0,
  unique (module_id, titel)
);
create index if not exists lessen_module_idx on public.lessen (module_id, volgorde);

create table if not exists public.deelnemer_modules (
  deelnemer_id uuid not null references public.deelnemers (id) on delete cascade,
  module_id text not null references public.modules (id) on delete restrict,
  status text not null default 'nog_starten' check (status in ('nog_starten', 'bezig', 'afgerond', 'gestopt')),
  oefenniveau text check (oefenniveau in ('A1', 'A2', 'B1', 'B2')),
  toegevoegd_door uuid references public.profielen (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (deelnemer_id, module_id)
);
create index if not exists deelnemer_modules_module_idx on public.deelnemer_modules (module_id);
create index if not exists deelnemer_modules_door_idx on public.deelnemer_modules (toegevoegd_door);

alter table public.modules enable row level security;
alter table public.lessen enable row level security;
alter table public.deelnemer_modules enable row level security;

-- Catalogus: lezen voor iedereen die is ingelogd (geen persoonsgegevens); beheren alleen door beheerders.
create policy modules_lezen on public.modules for select to authenticated using (true);
create policy modules_beheer on public.modules for all to authenticated using (public.is_beheerder()) with check (public.is_beheerder());
create policy lessen_lezen on public.lessen for select to authenticated using (true);
create policy lessen_beheer on public.lessen for all to authenticated using (public.is_beheerder()) with check (public.is_beheerder());

-- Per deelnemer: begeleider van de deelnemer beheert; de deelnemer ziet de eigen modules. Werkgever en gemeente niet (later eventueel via delen).
create policy deelnemer_modules_lezen on public.deelnemer_modules for select to authenticated
  using (public.is_begeleider_van(deelnemer_id) or deelnemer_id = public.mijn_deelnemer_id());
create policy deelnemer_modules_beheer on public.deelnemer_modules for all to authenticated
  using (public.is_begeleider_van(deelnemer_id)) with check (public.is_begeleider_van(deelnemer_id));

revoke all on public.modules, public.lessen, public.deelnemer_modules from anon;
grant select on public.modules, public.lessen to authenticated;
grant insert, update, delete on public.modules, public.lessen to authenticated;
grant select, insert, update, delete on public.deelnemer_modules to authenticated;

create trigger deelnemer_modules_updated_at before update on public.deelnemer_modules for each row execute function public.tg_set_updated_at();
create trigger deelnemer_modules_logboek after insert or update or delete on public.deelnemer_modules for each row execute function public.tg_logboek();
create trigger modules_logboek after insert or update or delete on public.modules for each row execute function public.tg_logboek();

create or replace function public.tg_deelnemer_module_door() returns trigger
language plpgsql security definer set search_path = public as $$
begin new.toegevoegd_door := auth.uid(); return new; end $$;
revoke execute on function public.tg_deelnemer_module_door() from public, anon, authenticated;
create trigger deelnemer_modules_door before insert on public.deelnemer_modules for each row execute function public.tg_deelnemer_module_door();
