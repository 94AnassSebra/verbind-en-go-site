-- 0025 Mailmelding contactaanvraag: link naar het portaal (scherm Contactaanvragen) in plaats van Supabase (22 dec 2026)
create or replace function intern.meld_nieuwe_contactaanvragen() returns void
language plpgsql security definer set search_path = '' as $$
declare
  st intern.contactmelding;
  tot timestamptz := now();
  nieuw int;
  token text;
  verzoek bigint;
  zin text;
begin
  select * into st from intern.contactmelding where id = 1 for update;
  if st.laatst_verstuurd is not null and st.laatst_verstuurd > tot - interval '30 minutes' then
    return;
  end if;
  select count(*) into nieuw from public.contactaanvragen
   where created_at > st.laatst_gecontroleerd and created_at <= tot;
  if nieuw = 0 then
    update intern.contactmelding set laatst_gecontroleerd = tot where id = 1;
    return;
  end if;
  select decrypted_secret into token from vault.decrypted_secrets where name = 'lettermint_token' limit 1;
  if coalesce(token, '') = '' then
    return;
  end if;
  zin := case when nieuw = 1 then 'Er is 1 nieuwe contactaanvraag binnengekomen via verbindengo.nl.'
              else 'Er zijn ' || nieuw || ' nieuwe contactaanvragen binnengekomen via verbindengo.nl.' end;
  select net.http_post(
    url := 'https://api.lettermint.co/v1/send',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-lettermint-token', token),
    body := jsonb_build_object(
      'from', 'Verbind&GO website <info@verbindengo.nl>',
      'to', jsonb_build_array('info@verbindengo.nl'),
      'subject', case when nieuw = 1 then 'Nieuwe contactaanvraag via de website' else nieuw || ' nieuwe contactaanvragen via de website' end,
      'text', 'Hallo,' || E'\n\n' || zin || E'\n\n'
        || 'De inhoud staat bewust niet in deze mail. Log in op het portaal en kies in het menu "Contactaanvragen":' || E'\n'
        || 'https://verbindengo.nl/mijn-portaal.html' || E'\n\n'
        || 'Dit is een automatisch bericht van de website van Verbind&GO.',
      'tag', 'contactmelding'
    ),
    timeout_milliseconds := 10000
  ) into verzoek;
  update intern.contactmelding
     set laatst_gecontroleerd = tot, laatst_verstuurd = tot, laatste_verzoek_id = verzoek
   where id = 1;
end $$;
revoke all on function intern.meld_nieuwe_contactaanvragen() from public, anon, authenticated;
