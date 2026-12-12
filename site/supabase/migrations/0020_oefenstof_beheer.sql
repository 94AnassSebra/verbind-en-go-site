-- 0020 Oefenstof in de database, te beheren in het portaal (12 dec 2026)
-- Elk woord, werkwoord, tegenstelling, werkzin, situatie, werkinstructie, schrijfopdracht en eigen vraag
-- is een rij met een vast id (stabiele sleutel voor gespreide herhaling) en een ERK-niveau.
-- Lezen: iedereen die is ingelogd (lesmateriaal, geen persoonsgegevens). Beheren: alleen beheerders.
-- Afbeeldingen in de openbare bucket 'oefenbeelden' (geen persoonsgegevens; geen herkenbare personen).
create table if not exists public.oefenitems (
  id uuid primary key default gen_random_uuid(),
  module_id text not null references public.modules (id) on delete cascade,
  niveau text not null check (niveau in ('A1', 'A2', 'B1', 'B2')),
  soort text not null check (soort in ('woord', 'werkwoord', 'tegenstelling', 'zin', 'situatie', 'instructie', 'schrijf', 'vraag')),
  inhoud jsonb not null,
  afbeelding text,                       -- pad in bucket oefenbeelden
  actief boolean not null default true,
  volgorde int not null default 0,
  bron text not null default 'eigen',    -- 'demo-v1' voor de startinhoud
  bijgewerkt_door uuid references public.profielen (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists oefenitems_module_idx on public.oefenitems (module_id, niveau, soort, volgorde);
create index if not exists oefenitems_door_idx on public.oefenitems (bijgewerkt_door);
alter table public.oefenitems enable row level security;
create policy oefenitems_lezen on public.oefenitems for select to authenticated using (true);
create policy oefenitems_beheer on public.oefenitems for all to authenticated using (public.is_beheerder()) with check (public.is_beheerder());
revoke all on public.oefenitems from anon;
grant select, insert, update, delete on public.oefenitems to authenticated;

create or replace function public.tg_oefenitem_door() returns trigger
language plpgsql security definer set search_path = public as $$
begin new.bijgewerkt_door := auth.uid(); return new; end $$;
revoke execute on function public.tg_oefenitem_door() from public, anon, authenticated;
create trigger oefenitems_door before insert or update on public.oefenitems for each row execute function public.tg_oefenitem_door();
create trigger oefenitems_updated_at before update on public.oefenitems for each row execute function public.tg_set_updated_at();
create trigger oefenitems_logboek after insert or update or delete on public.oefenitems for each row execute function public.tg_logboek();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('oefenbeelden', 'oefenbeelden', true, 2097152, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;
create policy oefenbeelden_uploaden on storage.objects for insert to authenticated
  with check (bucket_id = 'oefenbeelden' and public.is_beheerder());
create policy oefenbeelden_wijzigen on storage.objects for update to authenticated
  using (bucket_id = 'oefenbeelden' and public.is_beheerder()) with check (bucket_id = 'oefenbeelden' and public.is_beheerder());
create policy oefenbeelden_verwijderen on storage.objects for delete to authenticated
  using (bucket_id = 'oefenbeelden' and public.is_beheerder());
