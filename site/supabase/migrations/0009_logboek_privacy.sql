-- 0009 Logboek zonder namen en achtergrond (20 nov 2026)
-- Het logboek legt vast wie wat wanneer wijzigde, maar niet de inhoud van naam-, achtergrond- en vrije-tekstvelden.
create or replace function public.tg_logboek() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  rid text; did uuid; det jsonb;
  geheim text[] := array['naam','email','situatie','taal','opleiding','werkervaring','interesses','ondersteuning',
                         'opdrachtgever','focus','functie_werkplek','titel','tekst','antwoord','feedback','toelichting',
                         'instructie','wijziging_verzoek','locatie'];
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
