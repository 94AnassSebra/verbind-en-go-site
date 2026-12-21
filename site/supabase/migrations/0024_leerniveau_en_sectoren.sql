-- 0024 Leerniveau en sectoren (21 dec 2026)
-- Besluit Anass: basistrainingen gelden voor iedereen; een sector hangt af van de plaatsing en wordt alleen door een beheerder aangevinkt.
alter table public.deelnemers add column if not exists leerniveau text check (leerniveau is null or leerniveau in ('A1', 'A2', 'B1'));
grant select (leerniveau), update (leerniveau) on public.deelnemers to authenticated;

create or replace function public.tg_sector_alleen_beheerder() returns trigger
language plpgsql security definer set search_path = public as $$
declare g text;
begin
  select groep into g from public.modules where id = coalesce(new.module_id, old.module_id);
  if g = 'sector' and not public.is_beheerder() then
    if tg_op = 'INSERT' or tg_op = 'DELETE' or (tg_op = 'UPDATE' and new.module_id is distinct from old.module_id) then
      raise exception 'sector_alleen_beheerder' using hint = 'Alleen een beheerder kiest de sector van een deelnemer.';
    end if;
  end if;
  return coalesce(new, old);
end $$;
revoke execute on function public.tg_sector_alleen_beheerder() from public, anon, authenticated;
drop trigger if exists deelnemer_modules_sector on public.deelnemer_modules;
create trigger deelnemer_modules_sector before insert or update or delete on public.deelnemer_modules for each row execute function public.tg_sector_alleen_beheerder();
