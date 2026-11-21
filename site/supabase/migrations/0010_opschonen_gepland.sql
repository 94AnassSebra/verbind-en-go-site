-- 0010 Contactaanvragen ouder dan 12 maanden elke nacht automatisch verwijderen (20 nov 2026)
create extension if not exists pg_cron;
select cron.schedule('ruim-contactaanvragen-op', '17 3 * * *', $$select public.ruim_contactaanvragen_op()$$);
