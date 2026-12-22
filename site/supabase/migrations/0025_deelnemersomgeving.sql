-- 0025 Deelnemersomgeving, gesprekspartner en begrijptaal (22 dec 2026)
-- A. Instellingen van de deelnemer: begrijptaal (vrijwillig) en akkoord voor de AI-gesprekspartner.
--    Eigen tabel, zodat werkgever en gemeente (die wel een regel in 'deelnemers' mogen lezen) dit nooit zien.
-- B. Zelf oefenen: de deelnemer bewaart eigen rondes via een functie. "Toepassen gelukt" kan alleen de begeleider vastleggen.
-- C. Openzetten: de begeleider opent een niveau van een training direct.
-- D. Gesprekken: per gesprek alleen kerntaak, vorm, gelukt en aantal hulpjes. Nooit de tekst van het gesprek.
-- E. AI: hoofdschakelaar (staat UIT), limiet per dag en per maand.

-- ---------- A. instellingen ----------
create table if not exists public.deelnemer_instellingen (
  deelnemer_id uuid primary key references public.deelnemers (id) on delete cascade,
  taal text check (taal is null or taal in ('ar', 'ti', 'tr', 'uk', 'so', 'ku')),   -- begrijptaal; de naam 'taal' valt onder het logboekfilter
  ai_akkoord_op timestamptz,                                                          -- leeg = geen akkoord
  updated_at timestamptz not null default now()
);
alter table public.deelnemer_instellingen enable row level security;
create policy deelnemer_instellingen_lezen on public.deelnemer_instellingen for select to authenticated
  using (public.is_begeleider_van(deelnemer_id) or deelnemer_id = public.mijn_deelnemer_id());
revoke all on public.deelnemer_instellingen from anon, authenticated;
grant select on public.deelnemer_instellingen to authenticated;
create trigger deelnemer_instellingen_logboek after insert or update or delete on public.deelnemer_instellingen for each row execute function public.tg_logboek();

create or replace function public.zet_taal(p_deelnemer uuid, p_taal text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not (coalesce(p_deelnemer = public.mijn_deelnemer_id(), false) or coalesce(public.is_begeleider_van(p_deelnemer), false)) then raise exception 'geen_toegang'; end if;
  insert into public.deelnemer_instellingen (deelnemer_id, taal) values (p_deelnemer, nullif(p_taal, ''))
  on conflict (deelnemer_id) do update set taal = excluded.taal, updated_at = now();
end $$;

-- Akkoord geeft of trekt alleen de deelnemer zelf in.
create or replace function public.zet_mijn_ai(p_akkoord boolean) returns void
language plpgsql security definer set search_path = public as $$
declare d uuid := public.mijn_deelnemer_id();
begin
  if d is null then raise exception 'geen_toegang'; end if;
  insert into public.deelnemer_instellingen (deelnemer_id, ai_akkoord_op) values (d, case when p_akkoord then now() end)
  on conflict (deelnemer_id) do update set ai_akkoord_op = case when p_akkoord then now() end, updated_at = now();
end $$;

-- ---------- B. zelf oefenen ----------
create or replace function public.bewaar_mijn_ronde(p_module text, p_niveau text, p_aantal int, p_goed int, p_resultaten jsonb, p_les text default null, p_toepas_gedaan boolean default false, p_tekst text default null, p_versie text default 'v1-2026-12')
returns uuid language plpgsql security definer set search_path = public as $$
declare d uuid := public.mijn_deelnemer_id(); r jsonb; nieuw uuid;
begin
  if d is null then raise exception 'geen_toegang'; end if;
  if p_aantal is null or p_goed is null or p_aantal not between 1 and 60 or p_goed not between 0 and p_aantal then raise exception 'ronde_ongeldig'; end if;
  if pg_column_size(coalesce(p_resultaten, '{}'::jsonb)) > 20000 then raise exception 'ronde_ongeldig'; end if;
  if (select count(*) from public.oefenrondes where deelnemer_id = d and gedaan_op > now() - interval '1 day') >= 60 then raise exception 'te_veel_rondes'; end if;
  -- alleen goed/fout per vraag overnemen; sleutels met _ zet de server zelf
  select coalesce(jsonb_object_agg(key, value), '{}'::jsonb) into r from jsonb_each(coalesce(p_resultaten, '{}'::jsonb)) where left(key, 1) <> '_' and jsonb_typeof(value) = 'boolean';
  if p_les is not null then
    r := r || jsonb_build_object('_les', left(p_les, 40));
    if p_toepas_gedaan then r := r || jsonb_build_object('_toepas', 'gedaan'); end if;   -- 'gelukt' beslist de begeleider
  end if;
  insert into public.oefenrondes (deelnemer_id, module_id, niveau, aantal, goed, score, resultaten, tekst, samen, versie)
  values (d, p_module, p_niveau, p_aantal, p_goed, round(p_goed * 100.0 / p_aantal), r, nullif(left(trim(coalesce(p_tekst, '')), 2000), ''), false, left(coalesce(p_versie, 'v1'), 40))
  returning id into nieuw;
  return nieuw;
end $$;

create or replace function public.oordeel_toepassen(p_ronde uuid, p_oordeel text) returns void
language plpgsql security definer set search_path = public as $$
declare d uuid;
begin
  if p_oordeel not in ('gelukt', 'oefenen') then raise exception 'oordeel_ongeldig'; end if;
  select deelnemer_id into d from public.oefenrondes where id = p_ronde and resultaten ? '_les';
  if d is null or not coalesce(public.is_begeleider_van(d), false) then raise exception 'geen_toegang'; end if;
  update public.oefenrondes set resultaten = resultaten || jsonb_build_object('_toepas', p_oordeel) where id = p_ronde;
end $$;

-- ---------- C. openzetten ----------
create table if not exists public.deelnemer_open (
  deelnemer_id uuid not null references public.deelnemers (id) on delete cascade,
  module_id text not null references public.modules (id) on delete cascade,
  niveau text not null check (niveau in ('A2', 'B1')),
  door uuid default auth.uid() references public.profielen (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (deelnemer_id, module_id, niveau)
);
create index if not exists deelnemer_open_module_idx on public.deelnemer_open (module_id);
create index if not exists deelnemer_open_door_idx on public.deelnemer_open (door);
alter table public.deelnemer_open enable row level security;
create policy deelnemer_open_lezen on public.deelnemer_open for select to authenticated
  using (public.is_begeleider_van(deelnemer_id) or deelnemer_id = public.mijn_deelnemer_id());
create policy deelnemer_open_maken on public.deelnemer_open for insert to authenticated with check (public.is_begeleider_van(deelnemer_id) and door = (select auth.uid()));
create policy deelnemer_open_weg on public.deelnemer_open for delete to authenticated using (public.is_begeleider_van(deelnemer_id));
revoke all on public.deelnemer_open from anon, authenticated;
grant select, insert, delete on public.deelnemer_open to authenticated;
create trigger deelnemer_open_logboek after insert or delete on public.deelnemer_open for each row execute function public.tg_logboek();

-- ---------- D. gesprekken ----------
create table if not exists public.gesprekken (
  id uuid primary key default gen_random_uuid(),
  deelnemer_id uuid not null references public.deelnemers (id) on delete cascade,
  kerntaak smallint not null check (kerntaak between 0 and 12),       -- 0 = werkdag of thema (telt niet mee per kerntaak)
  vorm text not null check (vorm in ('oefenen', 'vrij', 'tempo', 'werkdag', 'thema')),
  thema text check (thema is null or thema ~ '^(A1|A2|B1)-[0-9]{1,2}$'),
  niveau text not null check (niveau in ('A0', 'A1', 'A2', 'B1')),
  gelukt boolean not null,
  hulp smallint not null default 0 check (hulp between 0 and 100),
  gedaan_op timestamptz not null default now()
);
create index if not exists gesprekken_deelnemer_idx on public.gesprekken (deelnemer_id, kerntaak, gedaan_op desc);
alter table public.gesprekken enable row level security;
create policy gesprekken_lezen on public.gesprekken for select to authenticated
  using (public.is_begeleider_van(deelnemer_id) or deelnemer_id = public.mijn_deelnemer_id());
revoke all on public.gesprekken from anon, authenticated;
grant select on public.gesprekken to authenticated;
create trigger gesprekken_logboek after insert or delete on public.gesprekken for each row execute function public.tg_logboek();

create or replace function public.bewaar_mijn_gesprek(p_kerntaak int, p_vorm text, p_niveau text, p_gelukt boolean, p_hulp int, p_thema text default null) returns void
language plpgsql security definer set search_path = public as $$
declare d uuid := public.mijn_deelnemer_id();
begin
  if d is null then raise exception 'geen_toegang'; end if;
  if (select count(*) from public.gesprekken where deelnemer_id = d and gedaan_op > now() - interval '1 day') >= 80 then raise exception 'te_veel_rondes'; end if;
  insert into public.gesprekken (deelnemer_id, kerntaak, vorm, niveau, gelukt, hulp, thema) values (d, p_kerntaak, p_vorm, p_niveau, p_gelukt, least(100, greatest(0, coalesce(p_hulp, 0))), p_thema);
end $$;

-- Status per kerntaak. "Lukt zelf" pas na minstens 3 gelukte gesprekken zonder hulp, op minstens 2 verschillende dagen.
create or replace function public.kerntaken_status(p_deelnemer uuid)
returns table (kerntaak int, status text, gesprekken int, zonder_hulp int, laatst timestamptz)
language sql stable security invoker set search_path = public as $$
  select g.kerntaak::int,
    case when count(*) filter (where g.gelukt and g.hulp = 0) >= 3
          and count(distinct (g.gedaan_op at time zone 'Europe/Amsterdam')::date) filter (where g.gelukt and g.hulp = 0) >= 2 then 'lukt_zelf'
         when bool_or(g.gelukt) then 'lukt_met_hulp' else 'nog_oefenen' end,
    count(*)::int, (count(*) filter (where g.gelukt and g.hulp = 0))::int, max(g.gedaan_op)
  from public.gesprekken g where g.deelnemer_id = p_deelnemer and g.kerntaak > 0 group by g.kerntaak order by g.kerntaak
$$;

-- ---------- E. AI: schakelaar en limiet ----------
create table if not exists public.portaal_instellingen (
  id boolean primary key default true check (id),
  ai_aan boolean not null default false,
  ai_max_dag int not null default 60 check (ai_max_dag between 0 and 500),
  ai_max_maand int not null default 5000 check (ai_max_maand between 0 and 100000),
  updated_at timestamptz not null default now()
);
insert into public.portaal_instellingen (id) values (true) on conflict do nothing;
alter table public.portaal_instellingen enable row level security;
create policy portaal_instellingen_beheer on public.portaal_instellingen for all to authenticated using (public.is_beheerder()) with check (public.is_beheerder());
revoke all on public.portaal_instellingen from anon, authenticated;
grant select, update on public.portaal_instellingen to authenticated;
create trigger portaal_instellingen_logboek after update on public.portaal_instellingen for each row execute function public.tg_logboek();

create table if not exists public.ai_gebruik (
  deelnemer_id uuid not null references public.deelnemers (id) on delete cascade,
  dag date not null,
  beurten int not null default 0,
  primary key (deelnemer_id, dag)
);
create index if not exists ai_gebruik_dag_idx on public.ai_gebruik (dag);
alter table public.ai_gebruik enable row level security;
create policy ai_gebruik_lezen on public.ai_gebruik for select to authenticated
  using (public.is_begeleider_van(deelnemer_id) or deelnemer_id = public.mijn_deelnemer_id());
revoke all on public.ai_gebruik from anon, authenticated;
grant select on public.ai_gebruik to authenticated;

-- De serverfunctie roept dit aan vóór elke beurt, met de sessie van de deelnemer. Telt en bewaakt in één keer.
create or replace function public.ai_beurt() returns int
language plpgsql security definer set search_path = public as $$
declare d uuid := public.mijn_deelnemer_id(); i public.portaal_instellingen; v date := (now() at time zone 'Europe/Amsterdam')::date; n int; m int;
begin
  if d is null then raise exception 'geen_toegang'; end if;
  select * into i from public.portaal_instellingen where id for update;   -- één tegelijk: zo klopt de maandlimiet
  if not i.ai_aan then raise exception 'ai_uit'; end if;
  if not exists (select 1 from public.deelnemer_instellingen where deelnemer_id = d and ai_akkoord_op is not null) then raise exception 'ai_geen_akkoord'; end if;
  select coalesce(sum(beurten), 0) into m from public.ai_gebruik where dag >= date_trunc('month', v)::date;
  if m >= i.ai_max_maand then raise exception 'ai_maandlimiet'; end if;
  if i.ai_max_dag < 1 then raise exception 'ai_daglimiet'; end if;
  insert into public.ai_gebruik as a (deelnemer_id, dag, beurten) values (d, v, 1)
  on conflict (deelnemer_id, dag) do update set beurten = a.beurten + 1 where a.beurten < i.ai_max_dag
  returning a.beurten into n;
  if n is null then raise exception 'ai_daglimiet'; end if;
  return i.ai_max_dag - n;
end $$;

create or replace function public.mijn_ai_status() returns table (aan boolean, akkoord boolean, over int)
language sql stable security definer set search_path = public as $$
  select p.ai_aan, exists (select 1 from public.deelnemer_instellingen x where x.deelnemer_id = public.mijn_deelnemer_id() and x.ai_akkoord_op is not null),
    greatest(0, p.ai_max_dag - coalesce((select beurten from public.ai_gebruik g where g.deelnemer_id = public.mijn_deelnemer_id() and g.dag = (now() at time zone 'Europe/Amsterdam')::date), 0))
  from public.portaal_instellingen p where public.mijn_deelnemer_id() is not null
$$;

-- ---------- Account koppelen (alleen beheerder) ----------
-- Na de uitnodiging (rol deelnemer) koppelt de beheerder het account aan het traject. Leeg e-mailadres = ontkoppelen.
create or replace function public.koppel_deelnemer_account(p_deelnemer uuid, p_email text) returns void
language plpgsql security definer set search_path = public as $$
declare p uuid;
begin
  if not public.is_beheerder() then raise exception 'geen_toegang'; end if;
  if nullif(trim(coalesce(p_email, '')), '') is null then update public.deelnemers set profiel_id = null where id = p_deelnemer; return; end if;
  select id into p from public.profielen where lower(email) = lower(trim(p_email)) and rol = 'deelnemer' and actief;
  if p is null then raise exception 'account_niet_gevonden'; end if;
  if exists (select 1 from public.deelnemers where profiel_id = p and id <> p_deelnemer) then raise exception 'account_al_gekoppeld'; end if;
  update public.deelnemers set profiel_id = p where id = p_deelnemer;
end $$;

do $$ declare f text; begin
  foreach f in array array['zet_taal(uuid,text)', 'zet_mijn_ai(boolean)', 'bewaar_mijn_ronde(text,text,int,int,jsonb,text,boolean,text,text)', 'oordeel_toepassen(uuid,text)',
    'bewaar_mijn_gesprek(int,text,text,boolean,int,text)', 'kerntaken_status(uuid)', 'ai_beurt()', 'mijn_ai_status()', 'koppel_deelnemer_account(uuid,text)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon';
    execute 'grant execute on function public.' || f || ' to authenticated';
  end loop;
end $$;
