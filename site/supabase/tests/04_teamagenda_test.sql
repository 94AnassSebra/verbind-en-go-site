-- Toegangstest voor migratie 0027. Alles in één transactie die wordt teruggedraaid.
begin;
create temp table uitslag (nr serial, wat text, ok boolean); grant all on uitslag to authenticated; grant usage on sequence uitslag_nr_seq to authenticated;
create temp table t (k text primary key, id uuid); grant all on t to authenticated;
create function pg_temp.als(n text, aal text default 'aal2') returns void language sql as $$ select set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-0000000000' || n, true), set_config('request.jwt.claims', json_build_object('sub', '00000000-0000-4000-8000-0000000000' || n, 'aal', aal)::text, true) $$;
create function pg_temp.p(n text) returns uuid language sql immutable as $$ select ('00000000-0000-4000-8000-0000000000' || n)::uuid $$;
create function pg_temp.check(w text, b boolean) returns void language sql as $$ insert into uitslag (wat, ok) values (w, coalesce(b, false)) $$;
create function pg_temp.faalt(w text, q text, code text default '') returns void language plpgsql as $$ begin execute q; insert into uitslag (wat, ok) values (w, false); exception when others then insert into uitslag (wat, ok) values (w, code = '' or sqlerrm like '%' || code || '%'); end $$;
insert into auth.users (id, email, raw_user_meta_data, raw_app_meta_data)
 select pg_temp.p(n), n || '@test.invalid', json_build_object('naam', naam, 'rol', rol)::jsonb, json_build_object('rol', rol)::jsonb from (values ('a1','Beheer A','beheerder'),('a2','Beheer B','beheerder'),('a3','Beheer C','beheerder'),('b1','Begeleider B','begeleider'),('b2','Begeleider D','begeleider'),('d1','Deelnemer','deelnemer'),('c1','Werkgever','werkgever')) x(n, naam, rol);
insert into public.profielen (id, naam, email, rol, actief) select id, raw_user_meta_data->>'naam', email, (raw_user_meta_data->>'rol')::public.rol, true from auth.users where email like '%@test.invalid' on conflict (id) do update set rol = excluded.rol, actief = true, naam = excluded.naam;
insert into public.deelnemers (id, naam, profiel_id) values (pg_temp.p('e1'), 'Geheime Naam', pg_temp.p('d1'));
insert into public.toewijzingen (deelnemer_id, profiel_id, rol, hoofd) values (pg_temp.p('e1'), pg_temp.p('a2'), 'begeleider', true), (pg_temp.p('e1'), pg_temp.p('c1'), 'werkgever', false);
set local role authenticated;
select pg_temp.als('a2');
insert into public.afspraken (deelnemer_id, titel, start, einde, locatie, toelichting) values (pg_temp.p('e1'), 'Geheime titel', '2027-02-01 09:00+01', '2027-02-01 10:00+01', 'Geheime plek', 'Geheim'), (pg_temp.p('e1'), 'Zonder eind', '2027-02-01 13:00+01', null, null, null);
insert into public.afspraken (deelnemer_id, titel, start, einde, status) values (pg_temp.p('e1'), 'Afgezegd', '2027-02-02 09:00+01', '2027-02-02 10:00+01', 'geannuleerd');
-- beheerder zonder koppeling
select pg_temp.als('a1');
select pg_temp.check('collega ziet twee keer bezet, afgezegd niet', (select count(*) = 2 and bool_and(profiel_id = pg_temp.p('a2') and vergadering_id is null) from public.team_bezet('2027-02-01', '2027-02-08')));
select pg_temp.check('zonder eindtijd telt als 1 uur', (select einde - start = interval '1 hour' from public.team_bezet('2027-02-01', '2027-02-08') where start = '2027-02-01 13:00+01'));
select pg_temp.check('teamagenda bevat nergens naam, titel, plek of id van de afspraak', (select string_agg(x::text, '') !~* 'geheim' and count(*) = 2 from public.team_bezet('2027-02-01', '2027-02-08') x));
select pg_temp.check('teruggegeven velden: alleen wie, begin, einde, vergadering', (select array_agg(k order by k) = array['einde', 'profiel_id', 'start', 'vergadering_id'] from (select distinct jsonb_object_keys(to_jsonb(x)) k from public.team_bezet('2027-02-01', '2027-02-08') x) y));
select pg_temp.check('afspraak zelf blijft onzichtbaar voor beheerder zonder koppeling', (select count(*) = 0 from public.afspraken));
select pg_temp.faalt('te lange periode geweigerd', $q$select * from public.team_bezet('2027-01-01', '2028-01-01')$q$, 'periode_ongeldig');
insert into t select 'v', public.plan_vergadering(null, 'Teamoverleg', '2027-02-03 10:00+01', '2027-02-03 11:00+01', false, 'Kantoor', 'Agenda volgt', array[pg_temp.p('a2'), pg_temp.p('b1')]);
select pg_temp.check('planner doet zelf mee met ja', (select mijn_antwoord = 'ja' and van_mij and jsonb_array_length(leden) = 3 from public.mijn_vergaderingen('2027-02-01', '2027-02-08')));
select pg_temp.faalt('geen genodigden', $q$select public.plan_vergadering(null, 'X', '2027-02-03 10:00+01', '2027-02-03 11:00+01', false, null, null, array[pg_temp.p('a1')])$q$, 'geen_genodigden');
select pg_temp.faalt('trajectdeelnemer uitnodigen kan niet', $q$select public.plan_vergadering(null, 'X', '2027-02-03 10:00+01', '2027-02-03 11:00+01', false, null, null, array[pg_temp.p('d1')])$q$, 'genodigde_ongeldig');
select pg_temp.faalt('eindtijd voor begintijd', $q$select public.plan_vergadering(null, 'X', '2027-02-03 11:00+01', '2027-02-03 10:00+01', false, null, null, array[pg_temp.p('a2')])$q$, 'tijd_ongeldig');
select pg_temp.faalt('in het verleden plannen', $q$select public.plan_vergadering(null, 'X', '2020-02-03 10:00+01', '2020-02-03 11:00+01', false, null, null, array[pg_temp.p('a2')])$q$, 'tijd_voorbij');
select pg_temp.faalt('rechtstreeks invoegen kan niet', $q$insert into public.vergaderingen (titel, start, einde) values ('X', now(), now() + interval '1 hour')$q$);
-- niet uitgenodigde beheerder
select pg_temp.als('a3');
select pg_temp.check('niet-genodigde beheerder ziet geen vergadering', (select count(*) = 0 from public.vergaderingen) and (select count(*) = 0 from public.vergadering_deelnemers) and (select count(*) = 0 from public.mijn_vergaderingen('2027-02-01', '2027-02-08')));
select pg_temp.check('niet-genodigde beheerder ziet drie keer bezet zonder verwijzing', (select count(*) = 3 and bool_and(vergadering_id is null) from public.team_bezet('2027-02-03', '2027-02-04')));
select pg_temp.faalt('andere beheerder wijzigt niet', format($q$select public.plan_vergadering(%L, 'Hack', '2027-02-03 10:00+01', '2027-02-03 11:00+01', false, null, null, array[pg_temp.p('a2')])$q$, (select id from t)), 'geen_toegang');
select pg_temp.faalt('andere beheerder zegt niet af', format('select public.zeg_vergadering_af(%L)', (select id from t)), 'geen_toegang');
select pg_temp.faalt('niet-genodigde antwoordt niet', format($q$select public.antwoord_vergadering(%L, 'ja')$q$, (select id from t)), 'geen_toegang');
-- begeleider
select pg_temp.als('b1');
select pg_temp.faalt('begeleider ziet geen teamagenda', $q$select * from public.team_bezet('2027-02-01', '2027-02-08')$q$, 'geen_toegang');
select pg_temp.faalt('begeleider plant geen vergadering', $q$select public.plan_vergadering(null, 'X', '2027-02-03 10:00+01', '2027-02-03 11:00+01', false, null, null, array[pg_temp.p('a2')])$q$, 'geen_toegang');
select pg_temp.check('genodigde begeleider ziet vergadering met namen', (select titel = 'Teamoverleg' and planner = 'Beheer A' and not van_mij and mijn_antwoord = 'uitgenodigd' and leden::text like '%Beheer B%' from public.mijn_vergaderingen('2027-02-01', '2027-02-08')));
select public.antwoord_vergadering((select id from t), 'nee');
select pg_temp.faalt('onzin-antwoord geweigerd', format($q$select public.antwoord_vergadering(%L, 'hoi')$q$, (select id from t)), 'antwoord_ongeldig');
select pg_temp.als('b1', 'aal1'); select pg_temp.check('zonder tweestaps geen vergaderingen', (select count(*) = 0 from public.vergaderingen) and (select count(*) = 0 from public.mijn_vergaderingen('2027-02-01', '2027-02-08')));
select pg_temp.als('b2'); select pg_temp.check('andere begeleider ziet niets', (select count(*) = 0 from public.vergaderingen));
select pg_temp.als('a1', 'aal1'); select pg_temp.faalt('beheerder zonder tweestaps: geen teamagenda', $q$select * from public.team_bezet('2027-02-01', '2027-02-08')$q$, 'geen_toegang');
select pg_temp.als('d1', 'aal1'); select pg_temp.faalt('trajectdeelnemer: geen teamagenda', $q$select * from public.team_bezet('2027-02-01', '2027-02-08')$q$, 'geen_toegang'); select pg_temp.check('trajectdeelnemer ziet geen vergaderingen', (select count(*) = 0 from public.vergaderingen));
select pg_temp.als('c1', 'aal1'); select pg_temp.faalt('werkgever: geen teamagenda', $q$select * from public.team_bezet('2027-02-01', '2027-02-08')$q$, 'geen_toegang'); select pg_temp.check('werkgever ziet geen vergaderingen', (select count(*) = 0 from public.vergaderingen));
-- afgeslagen = vrij; verzetten vraagt nieuw antwoord
select pg_temp.als('a1');
select pg_temp.check('wie nee zegt is niet bezet', (select count(*) = 2 and not bool_or(profiel_id = pg_temp.p('b1')) and bool_and(vergadering_id is not null) from public.team_bezet('2027-02-03', '2027-02-04')));
select public.plan_vergadering((select id from t), 'Teamoverleg', '2027-02-03 10:00+01', '2027-02-03 11:00+01', true, 'link', null, array[pg_temp.p('a2'), pg_temp.p('b1')]);
select pg_temp.check('alleen tekst wijzigen: antwoorden blijven', (select leden::text like '%"nee"%' from public.mijn_vergaderingen('2027-02-01', '2027-02-08')));
select public.plan_vergadering((select id from t), 'Teamoverleg', '2027-02-03 14:00+01', '2027-02-03 15:00+01', true, 'link', null, array[pg_temp.p('b1')]);
select pg_temp.check('verzetten: opnieuw uitgenodigd, verwijderde collega weg', (select leden::text not like '%"nee"%' and leden::text not like '%Beheer B%' and jsonb_array_length(leden) = 2 from public.mijn_vergaderingen('2027-02-01', '2027-02-08')));
select public.zeg_vergadering_af((select id from t));
select pg_temp.check('afgezegd = niemand bezet', (select count(*) = 0 from public.team_bezet('2027-02-03', '2027-02-04')));
select pg_temp.faalt('afgezegde vergadering niet meer wijzigen', format($q$select public.plan_vergadering(%L, 'X', '2027-02-03 10:00+01', '2027-02-03 11:00+01', false, null, null, array[pg_temp.p('a2')])$q$, (select id from t)), 'afgezegd');
reset role;
-- overdracht: nieuwe begeleider is bezet, oude niet
delete from public.toewijzingen where deelnemer_id = pg_temp.p('e1') and rol = 'begeleider'; insert into public.toewijzingen (deelnemer_id, profiel_id, rol, hoofd) values (pg_temp.p('e1'), pg_temp.p('b2'), 'begeleider', true);
set local role authenticated; select pg_temp.als('a1');
select pg_temp.check('na overdracht staat de afspraak bij de nieuwe begeleider', (select count(*) = 2 and bool_and(profiel_id = pg_temp.p('b2')) from public.team_bezet('2027-02-01', '2027-02-02')));
reset role;
select pg_temp.check('logboek zonder inhoud van vergaderingen', (select count(*) > 0 and count(*) filter (where details::text ~* 'teamoverleg|kantoor|agenda volgt|"link"') = 0 from public.logboek where tabel like 'vergadering%'));
select case when ok then 'goed' else 'FOUT' end as r, wat from uitslag order by ok, nr;
select count(*) filter (where ok) || ' van ' || count(*) || ' goed' as totaal from uitslag;
rollback;
