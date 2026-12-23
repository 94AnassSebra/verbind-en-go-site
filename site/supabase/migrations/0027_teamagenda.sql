-- 0027 Teamagenda en vergaderingen (23 dec 2026, besluiten Anass: zie claude/agenda-team.md)
-- A. Vergaderingen: alleen beheerders plannen; alleen de planner en genodigden zien de inhoud.
-- B. Teamagenda: alleen voor beheerders. Van een collega komt alleen begin, einde en "bezet" terug;
--    nooit de naam van een deelnemer, titel, plaats of toelichting. De database geeft die velden niet, ook niet aan wie de API rechtstreeks aanroept.
-- C. Alle wijzigingen gaan via functies; logboek zonder inhoud (alleen veldnamen).

create table if not exists public.vergaderingen (
  id uuid primary key default gen_random_uuid(),
  titel text not null check (length(trim(titel)) between 1 and 160),
  start timestamptz not null,
  einde timestamptz not null,
  online boolean not null default false,
  locatie text check (locatie is null or length(locatie) <= 300),          -- plaats of link
  toelichting text check (toelichting is null or length(toelichting) <= 1000),
  status text not null default 'gepland' check (status in ('gepland', 'geannuleerd')),
  aangemaakt_door uuid references public.profielen (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (einde > start and einde <= start + interval '12 hours')
);
create table if not exists public.vergadering_deelnemers (                   -- deelnemers aan de vergadering = medewerkers, geen trajectdeelnemers
  id uuid not null default gen_random_uuid() unique,
  vergadering_id uuid not null references public.vergaderingen (id) on delete cascade,
  profiel_id uuid not null references public.profielen (id) on delete cascade,
  antwoord text not null default 'uitgenodigd' check (antwoord in ('uitgenodigd', 'ja', 'nee', 'misschien')),
  updated_at timestamptz not null default now(),
  primary key (vergadering_id, profiel_id)
);
create index if not exists vergaderingen_start_idx on public.vergaderingen (start);
create index if not exists vergaderingen_door_idx on public.vergaderingen (aangemaakt_door);
create index if not exists vergadering_deelnemers_profiel_idx on public.vergadering_deelnemers (profiel_id);
create index if not exists afspraken_start_idx on public.afspraken (start);

create or replace function public.is_bij_vergadering(v uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(public.mijn_rol() in ('begeleider', 'beheerder'), false) and (
    exists (select 1 from public.vergadering_deelnemers d where d.vergadering_id = v and d.profiel_id = auth.uid())
    or exists (select 1 from public.vergaderingen x where x.id = v and x.aangemaakt_door = auth.uid()))
$$;

alter table public.vergaderingen enable row level security; alter table public.vergaderingen force row level security;
alter table public.vergadering_deelnemers enable row level security; alter table public.vergadering_deelnemers force row level security;
create policy vergaderingen_lezen on public.vergaderingen for select to authenticated using (public.is_bij_vergadering(id));
create policy vergadering_deelnemers_lezen on public.vergadering_deelnemers for select to authenticated using (public.is_bij_vergadering(vergadering_id));
revoke all on public.vergaderingen, public.vergadering_deelnemers from anon, authenticated;
grant select on public.vergaderingen, public.vergadering_deelnemers to authenticated;
create trigger vergaderingen_updated before update on public.vergaderingen for each row execute function public.tg_set_updated_at();
create trigger vergaderingen_logboek after insert or update or delete on public.vergaderingen for each row execute function public.tg_logboek();
create trigger vergadering_deelnemers_logboek after insert or update or delete on public.vergadering_deelnemers for each row execute function public.tg_logboek();

-- Mijn vergaderingen, met de namen van de andere genodigden (die kan een begeleider niet zelf opvragen).
create or replace function public.mijn_vergaderingen(p_van timestamptz, p_tot timestamptz)
returns table (id uuid, titel text, start timestamptz, einde timestamptz, online boolean, locatie text, toelichting text, status text, van_mij boolean, mijn_antwoord text, planner text, leden jsonb)
language sql stable security definer set search_path = public as $$
  select v.id, v.titel, v.start, v.einde, v.online, v.locatie, v.toelichting, v.status, coalesce(v.aangemaakt_door = auth.uid(), false),
    (select d.antwoord from public.vergadering_deelnemers d where d.vergadering_id = v.id and d.profiel_id = auth.uid()),
    (select p.naam from public.profielen p where p.id = v.aangemaakt_door),
    (select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'naam', p.naam, 'antwoord', d.antwoord) order by p.naam), '[]'::jsonb) from public.vergadering_deelnemers d join public.profielen p on p.id = d.profiel_id where d.vergadering_id = v.id)
  from public.vergaderingen v
  where public.is_bij_vergadering(v.id) and v.start < p_tot and v.einde > p_van and p_tot <= p_van + interval '200 days'
  order by v.start limit 500
$$;

-- Bezette tijden van het team. Alleen voor beheerders. Bewust geen id, titel, plaats of deelnemer van afspraken.
-- vergadering_id alleen als je zelf bij die vergadering hoort.
create or replace function public.team_bezet(p_van timestamptz, p_tot timestamptz)
returns table (profiel_id uuid, start timestamptz, einde timestamptz, vergadering_id uuid)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_beheerder() then raise exception 'geen_toegang' using errcode = '42501'; end if;
  if p_tot <= p_van or p_tot > p_van + interval '62 days' then raise exception 'periode_ongeldig' using errcode = '22023'; end if;
  return query
  with team as (select p.id from public.profielen p where p.actief and p.rol in ('begeleider', 'beheerder')),
  afs as (
    select a.id, a.start as s, greatest(coalesce(a.einde, a.start + interval '1 hour'), a.start + interval '5 minutes') as e,
      -- wie is bezet: de maker als die de deelnemer nog begeleidt, anders de (hoofd)begeleider
      coalesce((select t.profiel_id from public.toewijzingen t where t.deelnemer_id = a.deelnemer_id and t.rol = 'begeleider' and t.profiel_id = a.aangemaakt_door),
               (select t.profiel_id from public.toewijzingen t where t.deelnemer_id = a.deelnemer_id and t.rol = 'begeleider' order by t.hoofd desc, t.profiel_id limit 1)) as wie
    from public.afspraken a where a.status <> 'geannuleerd' and a.start < p_tot and a.start > p_van - interval '1 day'
  ),
  alles as (
    select afs.wie, afs.s, afs.e, null::uuid as v from afs
    union select b.profiel_id, afs.s, afs.e, null::uuid from afs join public.afspraak_betrokkenen b on b.afspraak_id = afs.id
    union select d.profiel_id, x.start, x.einde, case when public.is_bij_vergadering(x.id) then x.id end
      from public.vergaderingen x join public.vergadering_deelnemers d on d.vergadering_id = x.id
      where x.status = 'gepland' and d.antwoord <> 'nee' and x.start < p_tot and x.einde > p_van
  )
  select q.wie, q.s, q.e, q.v from alles q join team on team.id = q.wie where q.e > p_van order by q.s, q.wie;
end $$;

-- Plannen of wijzigen. De planner doet zelf altijd mee. Verandert de tijd, dan geven de anderen opnieuw antwoord.
create or replace function public.plan_vergadering(p_id uuid, p_titel text, p_start timestamptz, p_einde timestamptz, p_online boolean, p_locatie text, p_toelichting text, p_leden uuid[])
returns uuid language plpgsql security definer set search_path = public as $$
declare v public.vergaderingen; nieuw uuid; leden uuid[]; verzet boolean := false;
begin
  if not public.is_beheerder() then raise exception 'geen_toegang' using errcode = '42501'; end if;
  if nullif(trim(coalesce(p_titel, '')), '') is null then raise exception 'titel_ontbreekt' using errcode = '22023'; end if;
  if p_start is null or p_einde is null or p_einde <= p_start or p_einde > p_start + interval '12 hours' then raise exception 'tijd_ongeldig' using errcode = '22023'; end if;
  select array_agg(distinct x) into leden from unnest(coalesce(p_leden, '{}'::uuid[])) x where x is not null and x <> auth.uid();
  if coalesce(cardinality(leden), 0) = 0 then raise exception 'geen_genodigden' using errcode = '22023'; end if;
  if exists (select 1 from unnest(leden) x where not exists (select 1 from public.profielen p where p.id = x and p.actief and p.rol in ('begeleider', 'beheerder'))) then raise exception 'genodigde_ongeldig' using errcode = '22023'; end if;
  if p_id is null then
    if p_start < now() - interval '1 hour' then raise exception 'tijd_voorbij' using errcode = '22023'; end if;
    insert into public.vergaderingen (titel, start, einde, online, locatie, toelichting, aangemaakt_door)
    values (trim(p_titel), p_start, p_einde, coalesce(p_online, false), nullif(trim(coalesce(p_locatie, '')), ''), nullif(trim(coalesce(p_toelichting, '')), ''), auth.uid()) returning id into nieuw;
  else
    select * into v from public.vergaderingen where id = p_id for update;
    if v.id is null or v.aangemaakt_door is distinct from auth.uid() then raise exception 'geen_toegang' using errcode = '42501'; end if;
    if v.status <> 'gepland' then raise exception 'vergadering_afgezegd' using errcode = '22023'; end if;
    verzet := v.start <> p_start or v.einde <> p_einde; nieuw := p_id;
    if verzet and p_start < now() - interval '1 hour' then raise exception 'tijd_voorbij' using errcode = '22023'; end if;
    update public.vergaderingen set titel = trim(p_titel), start = p_start, einde = p_einde, online = coalesce(p_online, false), locatie = nullif(trim(coalesce(p_locatie, '')), ''), toelichting = nullif(trim(coalesce(p_toelichting, '')), '') where id = p_id;
    delete from public.vergadering_deelnemers d where d.vergadering_id = p_id and d.profiel_id <> auth.uid() and not d.profiel_id = any (leden);
    if verzet then update public.vergadering_deelnemers d set antwoord = 'uitgenodigd', updated_at = now() where d.vergadering_id = p_id and d.profiel_id <> auth.uid() and d.antwoord <> 'uitgenodigd'; end if;
  end if;
  insert into public.vergadering_deelnemers (vergadering_id, profiel_id, antwoord) values (nieuw, auth.uid(), 'ja') on conflict do nothing;
  insert into public.vergadering_deelnemers (vergadering_id, profiel_id) select nieuw, x from unnest(leden) x on conflict do nothing;
  return nieuw;
end $$;

create or replace function public.zeg_vergadering_af(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_beheerder() then raise exception 'geen_toegang' using errcode = '42501'; end if;
  update public.vergaderingen set status = 'geannuleerd' where id = p_id and aangemaakt_door = auth.uid() and status = 'gepland';
  if not found then raise exception 'geen_toegang' using errcode = '42501'; end if;
end $$;

create or replace function public.antwoord_vergadering(p_id uuid, p_antwoord text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_antwoord is null or p_antwoord not in ('ja', 'nee', 'misschien') then raise exception 'antwoord_ongeldig' using errcode = '22023'; end if;
  if not coalesce(public.mijn_rol() in ('begeleider', 'beheerder'), false) then raise exception 'geen_toegang' using errcode = '42501'; end if;
  update public.vergadering_deelnemers d set antwoord = p_antwoord, updated_at = now() from public.vergaderingen v
   where v.id = d.vergadering_id and v.status = 'gepland' and v.aangemaakt_door is distinct from auth.uid() and d.vergadering_id = p_id and d.profiel_id = auth.uid();
  if not found then raise exception 'geen_toegang' using errcode = '42501'; end if;
end $$;

do $$ declare f text; begin
  foreach f in array array['is_bij_vergadering(uuid)', 'mijn_vergaderingen(timestamptz,timestamptz)', 'team_bezet(timestamptz,timestamptz)', 'plan_vergadering(uuid,text,timestamptz,timestamptz,boolean,text,text,uuid[])', 'zeg_vergadering_af(uuid)', 'antwoord_vergadering(uuid,text)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon'; execute 'grant execute on function public.' || f || ' to authenticated';
  end loop;
end $$;
