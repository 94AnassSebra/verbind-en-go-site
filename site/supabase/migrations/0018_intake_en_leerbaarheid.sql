-- 0018 Intake en leerbaarheidstest (12 dec 2026)
-- A. Contact en intake bij de deelnemer. Alleen zichtbaar voor begeleider en deelnemer (via deelnemer_intake());
--    werkgever en gemeente hebben geen kolomrecht op deze velden.
--    Bewust NIET: BSN, geboortedatum, adres, medische gegevens, uitkeringsreden, kopie ID, verblijfsstatus,
--    vluchtverhaal, nationaliteit, religie (besluit teamoverleg 20 nov 2026 + aanvulling 12 dec).
-- B. Nieuwe deelnemer met contact en opdrachtgever.
-- C. Leerbaarheidstest: uitkomst per afname. Geen intelligentietest; momentopname; altijd nabespreken.

-- ---------- A. intakevelden ----------
alter table public.deelnemers
  add column if not exists telefoon text check (telefoon is null or length(telefoon) <= 30),
  add column if not exists email text check (email is null or length(email) <= 200),
  add column if not exists beschikbaarheid text,
  add column if not exists vervoer text,
  add column if not exists digitaal text,
  add column if not exists leren text;
-- Bestaande velden uit 0006 krijgen een vaste betekenis in het scherm:
--   situatie     = werksituatie (werkt / zoekt werk / werkervaringsplek / nog niet beschikbaar)
--   taal         = indicatie Nederlands (nog geen A1, A1, A2, B1, B2 of hoger)
--   opdrachtgever = soort aanmelding (gemeente, werkgever, eigen aanmelding, anders)
--   ondersteuning = wat helpt bij leren en werken (wat je ziet, niet waarom)
comment on column public.deelnemers.leren is 'Reserve; in het scherm wordt ondersteuning gebruikt voor "wat helpt bij leren".';

create or replace function public.deelnemer_intake(p_deelnemer uuid)
returns table (telefoon text, email text, opdrachtgever text, situatie text, taal text, opleiding text, werkervaring text,
               interesses text, beschikbaarheid text, vervoer text, digitaal text, ondersteuning text)
language sql stable security definer set search_path = public as $$
  select d.telefoon, d.email, d.opdrachtgever, d.situatie, d.taal, d.opleiding, d.werkervaring,
         d.interesses, d.beschikbaarheid, d.vervoer, d.digitaal, d.ondersteuning
  from public.deelnemers d
  where d.id = p_deelnemer and public.rol_bij(p_deelnemer) in ('begeleider', 'deelnemer')
$$;
revoke all on function public.deelnemer_intake(uuid) from public, anon;
grant execute on function public.deelnemer_intake(uuid) to authenticated;

-- ---------- B. nieuwe deelnemer met contact en opdrachtgever ----------
drop function if exists public.nieuwe_deelnemer(text, public.traject_status, text, text, text, date);
create or replace function public.nieuwe_deelnemer(
  p_naam text,
  p_status public.traject_status default 'intake',
  p_fase text default null,
  p_focus text default null,
  p_functie_werkplek text default null,
  p_startdatum date default null,
  p_telefoon text default null,
  p_email text default null,
  p_opdrachtgever text default null
) returns uuid
language plpgsql security definer set search_path = public as $$
declare
  v uuid;
  r public.rol := public.mijn_rol();
begin
  if r is null or r not in ('begeleider', 'beheerder') then
    raise exception 'geen_toegang' using errcode = '42501';
  end if;
  if coalesce(trim(p_naam), '') = '' or length(trim(p_naam)) > 120 then
    raise exception 'naam_ongeldig' using errcode = '22023';
  end if;
  insert into public.deelnemers (naam, status, fase, focus, functie_werkplek, startdatum, telefoon, email, opdrachtgever)
  values (trim(p_naam), coalesce(p_status, 'intake'),
          nullif(left(trim(p_fase), 120), ''), nullif(left(trim(p_focus), 200), ''),
          nullif(left(trim(p_functie_werkplek), 160), ''), p_startdatum,
          nullif(left(trim(p_telefoon), 30), ''), nullif(lower(left(trim(p_email), 200)), ''),
          nullif(left(trim(p_opdrachtgever), 40), ''))
  returning id into v;
  insert into public.toewijzingen (deelnemer_id, profiel_id, rol, hoofd)
  values (v, auth.uid(), 'begeleider', true);
  return v;
end $$;
revoke all on function public.nieuwe_deelnemer(text, public.traject_status, text, text, text, date, text, text, text) from public, anon;
grant execute on function public.nieuwe_deelnemer(text, public.traject_status, text, text, text, date, text, text, text) to authenticated;

-- ---------- C. leerbaarheidstest ----------
create table if not exists public.leertesten (
  id uuid primary key default gen_random_uuid(),
  deelnemer_id uuid not null references public.deelnemers (id) on delete cascade,
  afgenomen_op timestamptz not null default now(),
  afgenomen_door uuid references public.profielen (id) on delete set null,
  samen boolean not null default true,              -- samen met begeleider afgenomen
  versie text not null default 'v1-2026-12',        -- versie van de vragen
  antwoorden jsonb not null default '{}'::jsonb,    -- per vraag het gekozen antwoord + gebruikte hints
  uitkomst jsonb not null default '{}'::jsonb,      -- per opdracht: eerst / na uitleg / toepassen / hint / label
  profiel text not null check (profiel in ('snel', 'herhaling', 'stapjes')),
  score int check (score between 0 and 100),
  nabespreking text,                                -- wat begeleider en deelnemer samen opmerkten
  gedeeld_werkgever boolean not null default false,
  gedeeld_gemeente boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists leertesten_deelnemer_idx on public.leertesten (deelnemer_id, afgenomen_op desc);
create index if not exists leertesten_door_idx on public.leertesten (afgenomen_door);
alter table public.leertesten enable row level security;

create policy leertesten_lezen on public.leertesten for select to authenticated using (
  public.is_begeleider_van(deelnemer_id)
  or deelnemer_id = public.mijn_deelnemer_id()
  or (gedeeld_werkgever and public.rol_bij(deelnemer_id) = 'werkgever')
  or (gedeeld_gemeente and public.rol_bij(deelnemer_id) = 'gemeente'));
create policy leertesten_beheer on public.leertesten for all to authenticated
  using (public.is_begeleider_van(deelnemer_id)) with check (public.is_begeleider_van(deelnemer_id));
revoke all on public.leertesten from anon;
grant select, insert, update, delete on public.leertesten to authenticated;

create or replace function public.tg_leertest_door() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then new.afgenomen_door := auth.uid(); else new.afgenomen_door := old.afgenomen_door; end if;
  return new;
end $$;
revoke execute on function public.tg_leertest_door() from public, anon, authenticated;
create trigger leertesten_door before insert or update on public.leertesten for each row execute function public.tg_leertest_door();
create trigger leertesten_updated_at before update on public.leertesten for each row execute function public.tg_set_updated_at();
create trigger leertesten_logboek after insert or update or delete on public.leertesten for each row execute function public.tg_logboek();

-- ---------- D. logboek: ook de nieuwe velden alleen als "gewijzigd" ----------
create or replace function public.tg_logboek() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  rid text; did uuid; det jsonb;
  geheim text[] := array['naam','email','situatie','taal','opleiding','werkervaring','interesses','ondersteuning',
                         'opdrachtgever','focus','functie_werkplek','titel','tekst','antwoord','feedback','toelichting',
                         'instructie','wijziging_verzoek','locatie',
                         'telefoon','beschikbaarheid','vervoer','digitaal','leren','nabespreking','antwoorden','uitkomst'];
begin
  if tg_op = 'DELETE' then
    rid := coalesce(to_jsonb(old)->>'id', (to_jsonb(old)->>'deelnemer_id') || '/' || coalesce(to_jsonb(old)->>'profiel_id', to_jsonb(old)->>'item_id', ''));
    did := nullif(to_jsonb(old)->>'deelnemer_id', '')::uuid;
    det := jsonb_build_object('oud', to_jsonb(old) - geheim);
  else
    rid := coalesce(to_jsonb(new)->>'id', (to_jsonb(new)->>'deelnemer_id') || '/' || coalesce(to_jsonb(new)->>'profiel_id', to_jsonb(new)->>'item_id', ''));
    did := nullif(to_jsonb(new)->>'deelnemer_id', '')::uuid;
    if tg_op = 'UPDATE' then
      select jsonb_object_agg(key, case when key = any(geheim) then to_jsonb('gewijzigd'::text) else value end) into det
      from jsonb_each(to_jsonb(new)) n
      where n.value is distinct from (to_jsonb(old)->n.key) and n.key <> 'updated_at';
    else
      det := jsonb_build_object('velden', (select jsonb_agg(key) from jsonb_object_keys(to_jsonb(new)) key));
    end if;
  end if;
  if tg_table_name = 'deelnemers' then did := coalesce(did, (case when tg_op = 'DELETE' then old.id else new.id end)); end if;
  insert into public.logboek (profiel_id, actie, tabel, record_id, deelnemer_id, details)
  values (auth.uid(), tg_op, tg_table_name, rid, did, det);
  return null;
end $$;
revoke execute on function public.tg_logboek() from public, anon, authenticated;
