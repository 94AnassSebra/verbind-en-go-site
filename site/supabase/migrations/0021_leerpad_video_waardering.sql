-- 0021 Leerpad, uitleg en video's, waardering (12 dec 2026)
-- A. Leerdoelen per module en niveau ("Ik kan ..."), met markering "nodig om te starten op het werk".
-- B. Lesmateriaal: uitlegkaarten en eigen video's (bucket 'lesvideos', openbaar leesbaar, geen deelnemers in beeld).
-- C. Oefenitems kunnen bij een leerdoel horen; nieuwe soort 'videovraag'.
-- D. Per deelnemer: welke leerdoelen beheerst zijn (bevestigd door de begeleider).
-- E. Waardering: badges en complimenten, uitgereikt door de begeleider. Reeks en sterren worden berekend uit oefenrondes.

-- A. Leerdoelen
create table if not exists public.leerdoelen (
  id uuid primary key default gen_random_uuid(),
  module_id text not null references public.modules (id) on delete cascade,
  niveau text not null check (niveau in ('A1', 'A2', 'B1', 'B2')),
  code text not null,                          -- vaste sleutel, bijv. 'LOG-A1-1'
  tekst text not null check (length(tekst) between 3 and 300),
  toelichting text check (toelichting is null or length(toelichting) <= 1000),
  start boolean not null default false,        -- nodig om te kunnen starten op het werk
  actief boolean not null default true,
  volgorde int not null default 0,
  bron text not null default 'eigen',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (module_id, code)
);
create index if not exists leerdoelen_module_idx on public.leerdoelen (module_id, niveau, volgorde);
alter table public.leerdoelen enable row level security;
create policy leerdoelen_lezen on public.leerdoelen for select to authenticated using (true);
create policy leerdoelen_beheer on public.leerdoelen for all to authenticated using (public.is_beheerder()) with check (public.is_beheerder());
revoke all on public.leerdoelen from anon;
grant select, insert, update, delete on public.leerdoelen to authenticated;
create trigger leerdoelen_updated_at before update on public.leerdoelen for each row execute function public.tg_set_updated_at();
create trigger leerdoelen_logboek after insert or update or delete on public.leerdoelen for each row execute function public.tg_logboek();

-- B. Lesmateriaal (uitleg en video)
create table if not exists public.lesmateriaal (
  id uuid primary key default gen_random_uuid(),
  module_id text not null references public.modules (id) on delete cascade,
  leerdoel_id uuid references public.leerdoelen (id) on delete set null,
  niveau text not null check (niveau in ('A1', 'A2', 'B1', 'B2')),
  soort text not null check (soort in ('uitleg', 'video')),
  titel text not null check (length(titel) between 2 and 160),
  tekst text check (tekst is null or length(tekst) <= 6000),   -- uitlegtekst, of bij video: uitgeschreven tekst / draaiboek
  video text,                                   -- pad in bucket lesvideos
  ondertitels text,                             -- pad in bucket lesvideos (.vtt)
  afbeelding text,                              -- pad in bucket oefenbeelden
  duur_sec int check (duur_sec is null or duur_sec between 1 and 3600),
  actief boolean not null default true,
  volgorde int not null default 0,
  bron text not null default 'eigen',
  bijgewerkt_door uuid references public.profielen (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists lesmateriaal_module_idx on public.lesmateriaal (module_id, niveau, volgorde);
create index if not exists lesmateriaal_doel_idx on public.lesmateriaal (leerdoel_id);
create index if not exists lesmateriaal_door_idx on public.lesmateriaal (bijgewerkt_door);
alter table public.lesmateriaal enable row level security;
create policy lesmateriaal_lezen on public.lesmateriaal for select to authenticated using (true);
create policy lesmateriaal_beheer on public.lesmateriaal for all to authenticated using (public.is_beheerder()) with check (public.is_beheerder());
revoke all on public.lesmateriaal from anon;
grant select, insert, update, delete on public.lesmateriaal to authenticated;
create trigger lesmateriaal_door before insert or update on public.lesmateriaal for each row execute function public.tg_oefenitem_door();
create trigger lesmateriaal_updated_at before update on public.lesmateriaal for each row execute function public.tg_set_updated_at();
create trigger lesmateriaal_logboek after insert or update or delete on public.lesmateriaal for each row execute function public.tg_logboek();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lesvideos', 'lesvideos', true, 209715200, array['video/mp4', 'video/webm', 'text/vtt'])
on conflict (id) do nothing;
create policy lesvideos_uploaden on storage.objects for insert to authenticated
  with check (bucket_id = 'lesvideos' and public.is_beheerder());
create policy lesvideos_wijzigen on storage.objects for update to authenticated
  using (bucket_id = 'lesvideos' and public.is_beheerder()) with check (bucket_id = 'lesvideos' and public.is_beheerder());
create policy lesvideos_verwijderen on storage.objects for delete to authenticated
  using (bucket_id = 'lesvideos' and public.is_beheerder());

-- C. Oefenitems: koppeling aan leerdoel en videovraag
alter table public.oefenitems add column if not exists leerdoel_id uuid references public.leerdoelen (id) on delete set null;
create index if not exists oefenitems_doel_idx on public.oefenitems (leerdoel_id);
alter table public.oefenitems drop constraint if exists oefenitems_soort_check;
alter table public.oefenitems add constraint oefenitems_soort_check
  check (soort in ('woord', 'werkwoord', 'tegenstelling', 'zin', 'situatie', 'instructie', 'schrijf', 'vraag', 'videovraag'));

-- D. Leerdoelen per deelnemer
create table if not exists public.deelnemer_leerdoelen (
  deelnemer_id uuid not null references public.deelnemers (id) on delete cascade,
  leerdoel_id uuid not null references public.leerdoelen (id) on delete cascade,
  status text not null default 'beheerst' check (status in ('bezig', 'beheerst')),
  door uuid references public.profielen (id) on delete set null,
  bijgewerkt_op timestamptz not null default now(),
  primary key (deelnemer_id, leerdoel_id)
);
create index if not exists deelnemer_leerdoelen_doel_idx on public.deelnemer_leerdoelen (leerdoel_id);
create index if not exists deelnemer_leerdoelen_door_idx on public.deelnemer_leerdoelen (door);
alter table public.deelnemer_leerdoelen enable row level security;
create policy deelnemer_leerdoelen_lezen on public.deelnemer_leerdoelen for select to authenticated
  using (public.is_begeleider_van(deelnemer_id) or deelnemer_id = public.mijn_deelnemer_id());
create policy deelnemer_leerdoelen_beheer on public.deelnemer_leerdoelen for all to authenticated
  using (public.is_begeleider_van(deelnemer_id)) with check (public.is_begeleider_van(deelnemer_id));
revoke all on public.deelnemer_leerdoelen from anon;
grant select, insert, update, delete on public.deelnemer_leerdoelen to authenticated;

create or replace function public.tg_door_altijd_ik() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'UPDATE' and tg_table_name = 'waarderingen' then new.door := old.door; else new.door := auth.uid(); end if;
  if tg_table_name = 'deelnemer_leerdoelen' then new.bijgewerkt_op := now(); end if;
  return new;
end $$;
revoke execute on function public.tg_door_altijd_ik() from public, anon, authenticated;
create trigger deelnemer_leerdoelen_door before insert or update on public.deelnemer_leerdoelen for each row execute function public.tg_door_altijd_ik();
create trigger deelnemer_leerdoelen_logboek after insert or update or delete on public.deelnemer_leerdoelen for each row execute function public.tg_logboek();

-- E. Waardering
create table if not exists public.waarderingen (
  id uuid primary key default gen_random_uuid(),
  deelnemer_id uuid not null references public.deelnemers (id) on delete cascade,
  soort text not null check (soort in ('niveau', 'start', 'compliment')),
  module_id text references public.modules (id) on delete set null,
  niveau text check (niveau is null or niveau in ('A1', 'A2', 'B1', 'B2')),
  tekst text check (tekst is null or length(tekst) <= 500),     -- compliment; valt onder het logboekfilter
  door uuid references public.profielen (id) on delete set null,
  created_at timestamptz not null default now(),
  check (soort = 'compliment' or module_id is not null),
  check (soort <> 'niveau' or niveau is not null),
  check (soort <> 'compliment' or (tekst is not null and length(trim(tekst)) >= 2))
);
create unique index if not exists waarderingen_badge_uniek on public.waarderingen (deelnemer_id, soort, module_id, coalesce(niveau, '-')) where soort in ('niveau', 'start');
create index if not exists waarderingen_deelnemer_idx on public.waarderingen (deelnemer_id, created_at desc);
create index if not exists waarderingen_module_idx on public.waarderingen (module_id);
create index if not exists waarderingen_door_idx on public.waarderingen (door);
alter table public.waarderingen enable row level security;
create policy waarderingen_lezen on public.waarderingen for select to authenticated
  using (public.is_begeleider_van(deelnemer_id) or deelnemer_id = public.mijn_deelnemer_id());
create policy waarderingen_beheer on public.waarderingen for all to authenticated
  using (public.is_begeleider_van(deelnemer_id)) with check (public.is_begeleider_van(deelnemer_id));
revoke all on public.waarderingen from anon;
grant select, insert, update, delete on public.waarderingen to authenticated;
create trigger waarderingen_door before insert or update on public.waarderingen for each row execute function public.tg_door_altijd_ik();
create trigger waarderingen_logboek after insert or update or delete on public.waarderingen for each row execute function public.tg_logboek();
