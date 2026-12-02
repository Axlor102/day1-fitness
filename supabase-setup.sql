-- Day 1 Fitness: database setup for Supabase.
-- Paste this whole file into Supabase > SQL Editor > New query, then click Run. Run it once.
-- Row-level security makes sure every person can only see and change their own rows.

-- Finished workouts (one row per "Finish & save workout")
create table if not exists public.workouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  done_at timestamptz not null default now(),
  gym_type text check (gym_type in ('commercial', 'home')),
  day_name text,
  days_per_week int check (days_per_week between 1 and 7),
  minutes int,
  exercises jsonb not null default '[]'::jsonb
);
create index if not exists workouts_user_date on public.workouts (user_id, done_at desc);

-- Each person's equipment lists, days per week and logged weights
create table if not exists public.user_settings (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  gym_type text,
  equipment jsonb,
  days_per_week int,
  weights jsonb,
  updated_at timestamptz not null default now()
);

alter table public.workouts enable row level security;
alter table public.user_settings enable row level security;

drop policy if exists "own workouts" on public.workouts;
create policy "own workouts" on public.workouts
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "own settings" on public.user_settings;
create policy "own settings" on public.user_settings
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Let signed-in people use the tables (row-level security above still limits them to their own rows).
-- Logged-out visitors get no access at all.
grant select, insert, update, delete on public.workouts to authenticated;
grant select, insert, update, delete on public.user_settings to authenticated;
revoke all on public.workouts from anon;
revoke all on public.user_settings from anon;
