-- 0019 Oefenrondes (12 dec 2026)
-- Per ronde: module, niveau, aantal vragen, aantal goed, score en per vraag goed/fout (voor gespreide herhaling).
-- Schrijfopdracht (B1) wordt bewaard zodat de begeleider feedback kan geven; telt niet mee in de score.
-- Zichtbaar voor de begeleider van de deelnemer en de deelnemer zelf; niet voor werkgever of gemeente.
create table if not exists public.oefenrondes (
  id uuid primary key default gen_random_uuid(),
  deelnemer_id uuid not null references public.deelnemers (id) on delete cascade,
  module_id text not null references public.modules (id) on delete restrict,
  niveau text not null check (niveau in ('A1', 'A2', 'B1', 'B2')),
  aantal int not null check (aantal between 1 and 60),
  goed int not null check (goed >= 0),
  score int not null check (score between 0 and 100),
  resultaten jsonb not null default '{}'::jsonb,   -- { "<vraagsleutel>": true/false }
  tekst text check (tekst is null or length(tekst) <= 2000),            -- schrijfopdracht; "tekst" valt onder het logboekfilter
  samen boolean not null default true,
  versie text not null default 'v1-2026-12',
  door uuid references public.profielen (id) on delete set null,
  gedaan_op timestamptz not null default now(),
  check (goed <= aantal)
);
create index if not exists oefenrondes_deelnemer_idx on public.oefenrondes (deelnemer_id, module_id, niveau, gedaan_op desc);
create index if not exists oefenrondes_module_idx on public.oefenrondes (module_id);
create index if not exists oefenrondes_door_idx on public.oefenrondes (door);
alter table public.oefenrondes enable row level security;

create policy oefenrondes_lezen on public.oefenrondes for select to authenticated
  using (public.is_begeleider_van(deelnemer_id) or deelnemer_id = public.mijn_deelnemer_id());
create policy oefenrondes_beheer on public.oefenrondes for all to authenticated
  using (public.is_begeleider_van(deelnemer_id)) with check (public.is_begeleider_van(deelnemer_id));
revoke all on public.oefenrondes from anon;
grant select, insert, update, delete on public.oefenrondes to authenticated;

create or replace function public.tg_oefenronde_door() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then new.door := auth.uid(); else new.door := old.door; end if;
  return new;
end $$;
revoke execute on function public.tg_oefenronde_door() from public, anon, authenticated;
create trigger oefenrondes_door before insert or update on public.oefenrondes for each row execute function public.tg_oefenronde_door();
create trigger oefenrondes_logboek after insert or update or delete on public.oefenrondes for each row execute function public.tg_logboek();
