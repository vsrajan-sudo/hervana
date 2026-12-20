-- Hervana database: run this once in Supabase > SQL Editor > New query.
-- It creates the tables the website writes to, with row-level security so
-- each woman can see only her own bookings and sign-ups.
-- Hervana staff see everything in the Supabase dashboard (Table Editor).

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  care text not null,
  mode text,
  preferred_date date,
  preferred_time text,
  doctor text,
  name text not null,
  phone text not null,
  email text,
  age int,
  symptoms text[],
  notes text,
  fee int,
  status text not null default 'requested'
    check (status in ('requested', 'confirmed', 'paid', 'completed', 'cancel_requested', 'cancelled'))
);

create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  event_slug text not null,
  event_title text,
  event_start text,
  name text not null,
  phone text not null,
  email text,
  seats int not null default 1 check (seats between 1 and 5),
  question text,
  status text not null default 'registered'
    check (status in ('registered', 'cancelled', 'attended'))
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  topic text,
  question text not null,
  anonymous boolean not null default false,
  name text,
  contact text,
  reply_by text,
  status text not null default 'new' check (status in ('new', 'answered', 'closed'))
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  kind text not null,          -- partner type, story, waitlist...
  name text,
  organisation text,
  phone text,
  email text,
  message text
);

alter table public.bookings enable row level security;
alter table public.event_registrations enable row level security;
alter table public.questions enable row level security;
alter table public.enquiries enable row level security;

-- Anyone (signed in or guest) can create a record. A guest's record has no user_id.
-- A signed-in user can only attach her own user_id.
create policy "insert bookings" on public.bookings for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());
create policy "insert registrations" on public.event_registrations for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());
create policy "insert questions" on public.questions for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());
create policy "insert enquiries" on public.enquiries for insert to anon, authenticated
  with check (user_id is null or user_id = auth.uid());

-- Signed-in users can read their own records.
create policy "read own bookings" on public.bookings for select to authenticated using (user_id = auth.uid());
create policy "read own registrations" on public.event_registrations for select to authenticated using (user_id = auth.uid());
create policy "read own questions" on public.questions for select to authenticated using (user_id = auth.uid());

-- Signed-in users can ask to cancel their own booking or sign-up (status change only).
create policy "cancel own bookings" on public.bookings for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid() and status = 'cancel_requested');
create policy "cancel own registrations" on public.event_registrations for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid() and status = 'cancelled');

-- Only the status column may be changed by users.
revoke update on public.bookings from anon, authenticated;
revoke update on public.event_registrations from anon, authenticated;
grant update (status) on public.bookings to authenticated;
grant update (status) on public.event_registrations to authenticated;

-- Public seat counts for events (numbers only, no personal data).
create or replace view public.event_seat_counts with (security_invoker = false) as
  select event_slug, coalesce(sum(seats), 0)::int as taken
  from public.event_registrations where status = 'registered' group by event_slug;
grant select on public.event_seat_counts to anon, authenticated;
