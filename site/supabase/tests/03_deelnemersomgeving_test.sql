-- Toegangstest voor migratie 0026. Alles in één transactie die wordt teruggedraaid.
begin;
create temp table uitslag (nr serial, wat text, ok boolean); grant all on uitslag to authenticated; grant usage on sequence uitslag_nr_seq to authenticated;
create function pg_temp.als(p uuid, aal text) returns void language sql as $$ select set_config('request.jwt.claim.sub', p::text, true), set_config('request.jwt.claims', json_build_object('sub', p, 'aal', aal)::text, true) $$;
create function pg_temp.check(w text, b boolean) returns void language sql as $$ insert into uitslag (wat, ok) values (w, coalesce(b, false)) $$;
create function pg_temp.faalt(w text, q text, code text default '') returns void language plpgsql as $$ begin execute q; insert into uitslag (wat, ok) values (w, false); exception when others then insert into uitslag (wat, ok) values (w, code = '' or sqlerrm like '%' || code || '%'); end $$;
insert into auth.users (id, email, raw_user_meta_data, raw_app_meta_data) values
 ('00000000-0000-4000-8000-0000000000a1', 'd1@test.invalid', '{"naam":"Test Een","rol":"deelnemer"}', '{"rol":"deelnemer"}'),
 ('00000000-0000-4000-8000-0000000000a2', 'd2@test.invalid', '{"naam":"Test Twee","rol":"deelnemer"}', '{"rol":"deelnemer"}'),
 ('00000000-0000-4000-8000-0000000000b1', 'b1@test.invalid', '{"naam":"Test Begeleider","rol":"begeleider"}', '{"rol":"begeleider"}'),
 ('00000000-0000-4000-8000-0000000000c1', 'w1@test.invalid', '{"naam":"Test Werkgever","rol":"werkgever"}', '{"rol":"werkgever"}'),
 ('00000000-0000-4000-8000-0000000000e1', 'z1@test.invalid', '{"naam":"Test Beheer","rol":"beheerder"}', '{"rol":"beheerder"}');
insert into public.profielen (id, naam, email, rol, actief) select id, raw_user_meta_data->>'naam', email, (raw_user_meta_data->>'rol')::public.rol, true from auth.users where email like '%@test.invalid'
 on conflict (id) do update set rol = excluded.rol, actief = true, email = excluded.email;
insert into public.deelnemers (id, naam, profiel_id) values ('00000000-0000-4000-8000-00000000d001', 'Test Een', '00000000-0000-4000-8000-0000000000a1'), ('00000000-0000-4000-8000-00000000d002', 'Test Twee', null);
insert into public.toewijzingen (deelnemer_id, profiel_id, rol) values ('00000000-0000-4000-8000-00000000d001', '00000000-0000-4000-8000-0000000000b1', 'begeleider'), ('00000000-0000-4000-8000-00000000d001', '00000000-0000-4000-8000-0000000000c1', 'werkgever');
set local role authenticated;
-- deelnemer
select pg_temp.als('00000000-0000-4000-8000-0000000000a1', 'aal1');
select public.zet_taal('00000000-0000-4000-8000-00000000d001', 'ti');
select pg_temp.check('deelnemer zet eigen taal', (select taal = 'ti' from public.deelnemer_instellingen));
select pg_temp.faalt('deelnemer zet geen taal bij ander', $q$select public.zet_taal('00000000-0000-4000-8000-00000000d002', 'ti')$q$, 'geen_toegang');
select pg_temp.faalt('onbekende taal geweigerd', $q$select public.zet_taal('00000000-0000-4000-8000-00000000d001', 'xx')$q$);
select public.bewaar_mijn_ronde('werktaal', 'A1', 10, 9, '{"a":true,"b":false,"_toepas":"gelukt","x":"tekst"}', 'WT-A1-1', true);
select pg_temp.check('eigen ronde bewaard, niet samen', (select count(*) = 1 and bool_and(not samen and score = 90) from public.oefenrondes));
select pg_temp.check('deelnemer kan "gelukt" niet zelf zetten', (select resultaten->>'_toepas' = 'gedaan' and not resultaten ? 'x' from public.oefenrondes));
select pg_temp.faalt('rechtstreeks ronde invoegen mag niet', $q$insert into public.oefenrondes (deelnemer_id, module_id, niveau, aantal, goed, score) values ('00000000-0000-4000-8000-00000000d001','werktaal','A1',1,1,100)$q$);
select pg_temp.faalt('meer goed dan vragen geweigerd', $q$select public.bewaar_mijn_ronde('werktaal','A1',5,6,'{}')$q$, 'ronde_ongeldig');
select pg_temp.faalt('deelnemer oordeelt niet over toepassen', $q$select public.oordeel_toepassen((select id from public.oefenrondes limit 1), 'gelukt')$q$, 'geen_toegang');
select pg_temp.faalt('deelnemer zet niveau niet zelf open', $q$insert into public.deelnemer_open (deelnemer_id, module_id, niveau) values ('00000000-0000-4000-8000-00000000d001','werktaal','A2')$q$);
select public.bewaar_mijn_gesprek(2, 'oefenen', 'A0', true, 0) from generate_series(1, 3);
select pg_temp.check('3 keer op één dag is nog niet "lukt zelf"', (select status = 'lukt_met_hulp' from public.kerntaken_status('00000000-0000-4000-8000-00000000d001') where kerntaak = 2));
select pg_temp.faalt('gesprek rechtstreeks invoegen mag niet', $q$insert into public.gesprekken (deelnemer_id, kerntaak, vorm, niveau, gelukt) values ('00000000-0000-4000-8000-00000000d001',1,'oefenen','A0',true)$q$);
select pg_temp.faalt('AI staat standaard uit', 'select public.ai_beurt()', 'ai_uit');
select pg_temp.check('deelnemer ziet instellingen van het portaal niet', (select count(*) = 0 from public.portaal_instellingen));
select public.bewaar_mijn_gesprek(0, 'thema', 'A2', true, 0, 'A2-7'); select pg_temp.check('themagesprek telt niet mee als kerntaak', (select count(*) = 1 from public.kerntaken_status('00000000-0000-4000-8000-00000000d001')));
select pg_temp.faalt('onbekend thema geweigerd', $q$select public.bewaar_mijn_gesprek(0, 'thema', 'A2', true, 0, 'mijn adres')$q$);
reset role; update public.gesprekken set gedaan_op = now() - interval '2 days' where id = (select id from public.gesprekken where kerntaak = 2 limit 1);
update public.portaal_instellingen set ai_aan = true, ai_max_dag = 2; set local role authenticated;
select pg_temp.check('3 keer op twee dagen is "lukt zelf"', (select status = 'lukt_zelf' from public.kerntaken_status('00000000-0000-4000-8000-00000000d001') where kerntaak = 2));
select pg_temp.faalt('AI vraagt akkoord', 'select public.ai_beurt()', 'ai_geen_akkoord');
select public.zet_mijn_ai(true);
select pg_temp.check('eerste beurt: nog 1 over', public.ai_beurt() = 1); select pg_temp.check('tweede beurt: nog 0 over', public.ai_beurt() = 0);
select pg_temp.faalt('daglimiet werkt', 'select public.ai_beurt()', 'ai_daglimiet');
select pg_temp.check('status meldt 0 over', (select aan and akkoord and over = 0 from public.mijn_ai_status()));
select public.zet_mijn_ai(false);
select pg_temp.faalt('akkoord intrekken stopt AI', 'select public.ai_beurt()', 'ai_geen_akkoord');
select pg_temp.faalt('deelnemer koppelt geen account', $q$select public.koppel_deelnemer_account('00000000-0000-4000-8000-00000000d002','d2@test.invalid')$q$, 'geen_toegang');
-- andere deelnemer
select pg_temp.als('00000000-0000-4000-8000-0000000000a2', 'aal1');
select pg_temp.check('ander account ziet niets', (select (select count(*) from public.gesprekken) + (select count(*) from public.oefenrondes) + (select count(*) from public.deelnemer_instellingen) + (select count(*) from public.ai_gebruik) = 0));
select pg_temp.faalt('account zonder traject bewaart niets', $q$select public.bewaar_mijn_gesprek(1,'oefenen','A0',true,0)$q$, 'geen_toegang');
-- werkgever
select pg_temp.als('00000000-0000-4000-8000-0000000000c1', 'aal1');
select pg_temp.check('werkgever ziet deelnemer wel, taal/gesprekken/oefenen niet', (select (select count(*) from public.deelnemers) = 1 and (select count(*) from public.gesprekken) + (select count(*) from public.oefenrondes) + (select count(*) from public.deelnemer_instellingen) + (select count(*) from public.deelnemer_open) + (select count(*) from public.ai_gebruik) = 0));
select pg_temp.faalt('werkgever zet geen taal', $q$select public.zet_taal('00000000-0000-4000-8000-00000000d001','tr')$q$, 'geen_toegang');
-- begeleider
select pg_temp.als('00000000-0000-4000-8000-0000000000b1', 'aal1');
select pg_temp.check('begeleider zonder tweestaps ziet niets', (select count(*) = 0 from public.gesprekken));
select pg_temp.als('00000000-0000-4000-8000-0000000000b1', 'aal2');
select pg_temp.check('begeleider ziet kerntaakstatus', (select count(*) = 1 from public.kerntaken_status('00000000-0000-4000-8000-00000000d001')));
select public.oordeel_toepassen((select id from public.oefenrondes limit 1), 'gelukt');
select pg_temp.check('begeleider bevestigt toepassen', (select resultaten->>'_toepas' = 'gelukt' from public.oefenrondes));
insert into public.deelnemer_open (deelnemer_id, module_id, niveau) values ('00000000-0000-4000-8000-00000000d001', 'werktaal', 'A2');
select pg_temp.check('begeleider zet niveau open', (select count(*) = 1 from public.deelnemer_open));
select pg_temp.faalt('begeleider zet niets open bij ander', $q$insert into public.deelnemer_open (deelnemer_id, module_id, niveau) values ('00000000-0000-4000-8000-00000000d002','werktaal','A2')$q$);
-- beheerder
select pg_temp.als('00000000-0000-4000-8000-0000000000e1', 'aal2');
select public.koppel_deelnemer_account('00000000-0000-4000-8000-00000000d002', 'D2@test.invalid');
select pg_temp.check('beheerder ziet geen gesprekken', (select count(*) = 0 from public.gesprekken));
select pg_temp.faalt('account maar één keer koppelen', $q$select public.koppel_deelnemer_account('00000000-0000-4000-8000-00000000d001','d2@test.invalid')$q$, 'account_al_gekoppeld');
select pg_temp.faalt('begeleidersaccount niet te koppelen', $q$select public.koppel_deelnemer_account('00000000-0000-4000-8000-00000000d001','b1@test.invalid')$q$, 'account_niet_gevonden');
update public.portaal_instellingen set ai_aan = false; select pg_temp.check('beheerder bedient de AI-schakelaar', (select not ai_aan from public.portaal_instellingen));
reset role;
select pg_temp.check('logboek bevat de taal niet', (select count(*) = 0 from public.logboek where tabel = 'deelnemer_instellingen' and details::text like '%"ti"%'));
select case when ok then 'goed' else 'FOUT' end as r, wat from uitslag order by ok, nr;
select count(*) filter (where ok) || ' van ' || count(*) || ' goed' as totaal from uitslag;
rollback;
