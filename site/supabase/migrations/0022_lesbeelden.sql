-- 0022 Lesbeelden (21 dec 2026): eigen afbeeldingen (bijv. gemaakt met ChatGPT) in plaats van de pictogrammen in de lessen.
-- Bestanden staan in de openbare bucket 'oefenbeelden' onder lessen/. Deze tabel koppelt een pictogram-sleutel aan een bestand.
create table if not exists public.lesbeelden (
  sleutel text primary key check (sleutel ~ '^[a-z0-9]{2,40}$'),
  pad text not null check (pad like 'lessen/%'),
  bijgewerkt_door uuid references public.profielen (id) on delete set null default auth.uid(),
  bijgewerkt_op timestamptz not null default now()
);
create index if not exists lesbeelden_door_idx on public.lesbeelden (bijgewerkt_door);
alter table public.lesbeelden enable row level security;
create policy lesbeelden_lezen on public.lesbeelden for select to authenticated using (true);
create policy lesbeelden_beheer on public.lesbeelden for all to authenticated using (public.is_beheerder()) with check (public.is_beheerder());
revoke all on public.lesbeelden from anon;
grant select, insert, update, delete on public.lesbeelden to authenticated;

create or replace function public.tg_lesbeeld_door() returns trigger
language plpgsql security definer set search_path = public as $$
begin new.bijgewerkt_door := auth.uid(); new.bijgewerkt_op := now(); return new; end $$;
revoke execute on function public.tg_lesbeeld_door() from public, anon, authenticated;
create trigger lesbeelden_door before insert or update on public.lesbeelden for each row execute function public.tg_lesbeeld_door();
create trigger lesbeelden_logboek after insert or update or delete on public.lesbeelden for each row execute function public.tg_logboek();
