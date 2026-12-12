-- 0014 Nieuwe deelnemer aanmaken vanuit het portaal (12 dec 2026)
-- Maakt de deelnemer aan én koppelt de aanmaker als hoofdbegeleider, in één transactie.
-- Zonder die toewijzing zou de begeleider de eigen nieuwe deelnemer niet kunnen zien (RLS).
-- Alleen begeleider of beheerder met tweestapsverificatie (mijn_rol() bevat mfa_ok()).
-- Bewust geen velden voor BSN, medische gegevens of reden van uitkering.
create or replace function public.nieuwe_deelnemer(
  p_naam text,
  p_status public.traject_status default 'intake',
  p_fase text default null,
  p_focus text default null,
  p_functie_werkplek text default null,
  p_startdatum date default null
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
  insert into public.deelnemers (naam, status, fase, focus, functie_werkplek, startdatum)
  values (trim(p_naam), coalesce(p_status, 'intake'),
          nullif(left(trim(p_fase), 120), ''), nullif(left(trim(p_focus), 200), ''),
          nullif(left(trim(p_functie_werkplek), 160), ''), p_startdatum)
  returning id into v;
  insert into public.toewijzingen (deelnemer_id, profiel_id, rol, hoofd)
  values (v, auth.uid(), 'begeleider', true);
  return v;
end $$;

revoke all on function public.nieuwe_deelnemer(text, public.traject_status, text, text, text, date) from public, anon;
grant execute on function public.nieuwe_deelnemer(text, public.traject_status, text, text, text, date) to authenticated;
