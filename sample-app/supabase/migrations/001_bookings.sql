-- Route A: Supabase. Paste into Supabase Dashboard -> SQL Editor -> Run,
-- or use the Supabase CLI: `supabase db push`.
--
-- Security model:
--   * Anyone (anon) may CREATE a booking for today or later.
--   * Nobody but an OWNER may READ or DELETE bookings (they contain emails).
--   * The public can see which TIMES are taken through taken_times(), nothing more.

create table if not exists public.bookings (
  id          uuid primary key,
  name        text not null check (char_length(name) between 2 and 80),
  email       text not null check (email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  date        date not null,
  time        text not null check (time ~ '^\d{2}:\d{2}$'),
  notes       text not null default '' check (char_length(notes) <= 500),
  created_at  timestamptz not null default now(),
  -- Stops double-booking even if two people click at the same moment.
  constraint bookings_slot_unique unique (date, time)
);

-- Who counts as an owner. Add yourself after signing up:
--   insert into public.app_owners (user_id) values ('<your auth user id>');
create table if not exists public.app_owners (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- Row Level Security: with RLS on and no policy, NOTHING is allowed.
alter table public.bookings   enable row level security;
alter table public.app_owners enable row level security;

create or replace function public.is_owner()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.app_owners where user_id = (select auth.uid()));
$$;

drop policy if exists "Public can create future bookings" on public.bookings;
create policy "Public can create future bookings"
  on public.bookings for insert
  to anon, authenticated
  with check (date >= current_date);

drop policy if exists "Owners can read bookings" on public.bookings;
create policy "Owners can read bookings"
  on public.bookings for select
  to authenticated
  using ((select public.is_owner()));

drop policy if exists "Owners can delete bookings" on public.bookings;
create policy "Owners can delete bookings"
  on public.bookings for delete
  to authenticated
  using ((select public.is_owner()));

drop policy if exists "Owners can see their own owner row" on public.app_owners;
create policy "Owners can see their own owner row"
  on public.app_owners for select
  to authenticated
  using (user_id = (select auth.uid()));

-- Expose only the taken times for a date. No names, no emails.
create or replace function public.taken_times(p_date date)
returns setof text
language sql stable security definer set search_path = ''
as $$
  select b.time from public.bookings b where b.date = p_date order by b.time;
$$;

-- Explicit grants: say exactly what each role may do.
revoke all on public.bookings from anon, authenticated;
grant insert on public.bookings to anon, authenticated;
grant select, delete on public.bookings to authenticated;
revoke all on function public.taken_times(date) from public;
grant execute on function public.taken_times(date) to anon, authenticated;
revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to authenticated;
