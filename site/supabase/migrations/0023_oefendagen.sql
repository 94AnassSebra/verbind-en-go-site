-- 0023 Oefendagen (21 dec 2026): deelnemers oefenen 3 of 4 dagen per week. Per deelnemer vastgelegd door de begeleider.
alter table public.deelnemers add column if not exists oefendagen smallint not null default 4 check (oefendagen in (3, 4));
grant update (oefendagen) on public.deelnemers to authenticated;
grant select (oefendagen) on public.deelnemers to authenticated;
