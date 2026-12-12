-- 0017 Auteur en aanmaker automatisch (12 dec 2026)
-- Bij doelen, afspraken en evaluaties wordt "aangemaakt door" / "auteur" altijd de ingelogde gebruiker.
-- Zo kan niemand een doel, afspraak of evaluatie op naam van een ander zetten.
create or replace function public.tg_zet_auteur() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_table_name = 'evaluaties' then
    if tg_op = 'INSERT' then new.auteur_id := auth.uid(); else new.auteur_id := old.auteur_id; end if;
  else
    if tg_op = 'INSERT' then new.aangemaakt_door := auth.uid(); else new.aangemaakt_door := old.aangemaakt_door; end if;
  end if;
  return new;
end $$;
revoke execute on function public.tg_zet_auteur() from public, anon, authenticated;

create trigger doelen_auteur before insert or update on public.doelen for each row execute function public.tg_zet_auteur();
create trigger afspraken_auteur before insert or update on public.afspraken for each row execute function public.tg_zet_auteur();
create trigger evaluaties_auteur before insert or update on public.evaluaties for each row execute function public.tg_zet_auteur();
