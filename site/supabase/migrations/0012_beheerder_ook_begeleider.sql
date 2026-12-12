-- 0012 Beheerder ook begeleider (5 dec 2026) — overgenomen uit het project (stond nog niet in de repo).
-- Een beheerder mag ook begeleider zijn van deelnemers die expliciet aan hem/haar zijn toegewezen.
-- Beheer zelf geeft nog steeds geen toegang tot dossiers: alleen een toewijzing als begeleider doet dat.
create or replace function public.rol_bij(d uuid)
 returns rol
 language sql
 stable security definer
 set search_path to 'public'
as $function$
  select case when not public.mfa_ok() then null
    when exists (select 1 from public.deelnemers x join public.profielen p on p.id = x.profiel_id
                 where x.id = d and p.id = auth.uid() and p.actief and p.rol = 'deelnemer') then 'deelnemer'::public.rol
    else (select t.rol from public.toewijzingen t join public.profielen p on p.id = t.profiel_id
          where t.deelnemer_id = d and t.profiel_id = auth.uid() and p.actief
            and (p.rol = t.rol or (p.rol = 'beheerder' and t.rol = 'begeleider'))
          limit 1)
  end
$function$;

comment on function public.rol_bij(uuid) is 'Rol van de ingelogde gebruiker bij deelnemer d. Beheerder telt als begeleider alleen bij een begeleider-toewijzing (0012).';
