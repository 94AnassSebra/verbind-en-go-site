-- 0011 Tweestapsverificatie verplicht voor begeleiders en beheerders (20 nov 2026)
-- Zonder sessie op niveau aal2 krijgen begeleiders en beheerders geen toegang tot dossiergegevens of beheerfuncties;
-- alleen hun eigen profiel blijft leesbaar. Deelnemers, werkgevers en gemeenten worden niet geraakt.
create or replace function public.mfa_ok() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select p.rol not in ('begeleider', 'beheerder') from public.profielen p where p.id = auth.uid()), true)
      or coalesce(auth.jwt()->>'aal', '') = 'aal2'
$$;

create or replace function public.rol_bij(d uuid) returns public.rol
language sql stable security definer set search_path = public as $$
  select case when not public.mfa_ok() then null
    when exists (select 1 from public.deelnemers x join public.profielen p on p.id = x.profiel_id
                 where x.id = d and p.id = auth.uid() and p.actief and p.rol = 'deelnemer') then 'deelnemer'::public.rol
    else (select t.rol from public.toewijzingen t join public.profielen p on p.id = t.profiel_id
          where t.deelnemer_id = d and t.profiel_id = auth.uid() and p.actief and p.rol = t.rol)
  end
$$;

create or replace function public.is_beheerder() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select rol = 'beheerder' from public.profielen where id = auth.uid() and actief), false) and public.mfa_ok()
$$;

create or replace function public.mijn_rol() returns public.rol
language sql stable security definer set search_path = public as $$
  select rol from public.profielen where id = auth.uid() and actief and public.mfa_ok()
$$;

create or replace function public.deelt_traject_met(p uuid) returns boolean
language sql stable security definer set search_path = public as $$
  with mijn as (
    select deelnemer_id from public.toewijzingen where profiel_id = auth.uid()
    union select id from public.deelnemers where profiel_id = auth.uid()
  ), hun as (
    select deelnemer_id from public.toewijzingen where profiel_id = p
    union select id from public.deelnemers where profiel_id = p
  )
  select public.mfa_ok() and exists (select 1 from mijn join hun using (deelnemer_id))
$$;

drop policy if exists toewijzingen_lezen on public.toewijzingen;
create policy toewijzingen_lezen on public.toewijzingen for select to authenticated using (
  (profiel_id = (select auth.uid()) and public.mfa_ok()) or public.is_beheerder()
  or public.is_begeleider_van(deelnemer_id) or deelnemer_id = public.mijn_deelnemer_id());
