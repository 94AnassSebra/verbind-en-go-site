-- 0013 Mailmelding bij nieuwe contactaanvragen (12 dec 2026)
-- Elke 5 minuten kijkt de database of er nieuwe contactaanvragen zijn. Zo ja: één mail naar info@verbindengo.nl
-- via Lettermint, met alleen het aantal. Geen naam, e-mail, telefoon, type of toelichting in de mail.
-- Minstens 30 minuten tussen twee mails (bescherming tegen misbruik en tegen opmaken van het maandtegoed).
-- Het Lettermint-token staat in Supabase Vault onder de naam 'lettermint_token' (zelf in te vullen door de beheerder).
-- Zonder token wordt niets verstuurd; de aanvragen blijven dan wachten tot er een token is.

create extension if not exists pg_net;

create schema if not exists intern;
revoke all on schema intern from public, anon, authenticated;

create table if not exists intern.contactmelding (
  id int primary key default 1 check (id = 1),
  laatst_gecontroleerd timestamptz not null default now(),
  laatst_verstuurd timestamptz,
  laatste_verzoek_id bigint
);
insert into intern.contactmelding default values on conflict (id) do nothing;
revoke all on intern.contactmelding from public, anon, authenticated;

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
    return; -- te kort na de vorige mail; volgende ronde opnieuw proberen
  end if;

  select count(*) into nieuw from public.contactaanvragen
   where created_at > st.laatst_gecontroleerd and created_at <= tot;
  if nieuw = 0 then
    update intern.contactmelding set laatst_gecontroleerd = tot where id = 1;
    return;
  end if;

  select decrypted_secret into token from vault.decrypted_secrets where name = 'lettermint_token' limit 1;
  if coalesce(token, '') = '' then
    return; -- nog geen token ingevuld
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
        || 'De inhoud staat bewust niet in deze mail. Bekijk de aanvraag in Supabase:' || E'\n'
        || 'https://supabase.com/dashboard/project/tqxnjouxtimcgjvcmxjm/editor' || E'\n'
        || '(tabel contactaanvragen)' || E'\n\n'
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

-- Controle voor de beheerder (alleen via SQL-editor): wanneer gecontroleerd/verstuurd en wat Lettermint antwoordde.
create or replace function intern.contactmelding_status()
returns table (laatst_gecontroleerd timestamptz, laatst_verstuurd timestamptz, token_ingevuld boolean, http_status int, antwoord_tijd timestamptz)
language sql security definer set search_path = '' as $$
  select m.laatst_gecontroleerd, m.laatst_verstuurd,
         exists (select 1 from vault.secrets s where s.name = 'lettermint_token'),
         r.status_code, r.created
    from intern.contactmelding m
    left join net._http_response r on r.id = m.laatste_verzoek_id
   where m.id = 1
$$;
revoke all on function intern.contactmelding_status() from public, anon, authenticated;

select cron.schedule('meld-contactaanvragen', '*/5 * * * *', $$select intern.meld_nieuwe_contactaanvragen()$$);
