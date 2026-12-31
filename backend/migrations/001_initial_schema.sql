-- East Ride — Initial Schema
-- Run this in your Supabase SQL editor: https://supabase.com/dashboard/project/nppmmjwqzbpkzxudldwj/sql

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────
-- PROFILES
-- ─────────────────────────────────────────
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text        not null,
  phone       text        not null,
  email       text        not null,
  role        text        not null check (role in ('customer', 'driver')),
  avatar_url  text,
  city        text,
  state       text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Auto-update updated_at on change
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- RLS: users can only read/write their own profile
alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);


-- ─────────────────────────────────────────
-- OTP CODES  (used with EmailJS)
-- ─────────────────────────────────────────
create table if not exists public.otp_codes (
  id          uuid primary key default uuid_generate_v4(),
  email       text        not null,
  code        text        not null,         -- 6-digit code
  expires_at  timestamptz not null default (now() + interval '10 minutes'),
  used        boolean     not null default false,
  created_at  timestamptz not null default now()
);

-- Index for fast lookup by email
create index on public.otp_codes (email, used, expires_at);

-- RLS: only service role can read/write otp_codes (called from Edge Functions)
alter table public.otp_codes enable row level security;

create policy "Service role only"
  on public.otp_codes for all
  using (auth.role() = 'service_role');


-- ─────────────────────────────────────────
-- RIDES
-- ─────────────────────────────────────────
create table if not exists public.rides (
  id                   uuid primary key default uuid_generate_v4(),
  customer_id          uuid not null references public.profiles(id),
  driver_id            uuid references public.profiles(id),
  pickup_address       text        not null,
  pickup_lat           numeric     not null,
  pickup_lng           numeric     not null,
  destination_address  text        not null,
  destination_lat      numeric     not null,
  destination_lng      numeric     not null,
  distance_km          numeric     not null,
  duration_min         integer     not null,
  vehicle_type         text        not null check (vehicle_type in ('car', 'keke')),
  customer_offer       integer     not null,  -- amount in Naira
  final_fare           integer,
  status               text        not null default 'searching'
                         check (status in ('searching','accepted','in_progress','completed','cancelled')),
  created_at           timestamptz not null default now(),
  accepted_at          timestamptz,
  completed_at         timestamptz
);

alter table public.rides enable row level security;

create policy "Customers see own rides"
  on public.rides for select
  using (auth.uid() = customer_id);

create policy "Drivers see available rides"
  on public.rides for select
  using (status = 'searching' or auth.uid() = driver_id);

create policy "Customers can create rides"
  on public.rides for insert
  with check (auth.uid() = customer_id);

create policy "Customers and drivers can update rides"
  on public.rides for update
  using (auth.uid() = customer_id or auth.uid() = driver_id);


-- ─────────────────────────────────────────
-- FARE OFFERS  (negotiation log)
-- ─────────────────────────────────────────
create table if not exists public.fare_offers (
  id         uuid primary key default uuid_generate_v4(),
  ride_id    uuid not null references public.rides(id) on delete cascade,
  from_role  text not null check (from_role in ('customer', 'driver')),
  amount     integer not null,
  status     text not null default 'pending'
               check (status in ('pending','accepted','countered','rejected','expired')),
  created_at timestamptz not null default now()
);

alter table public.fare_offers enable row level security;

create policy "Ride participants see offers"
  on public.fare_offers for select
  using (
    exists (
      select 1 from public.rides r
      where r.id = ride_id
        and (r.customer_id = auth.uid() or r.driver_id = auth.uid())
    )
  );

create policy "Ride participants create offers"
  on public.fare_offers for insert
  with check (
    exists (
      select 1 from public.rides r
      where r.id = ride_id
        and (r.customer_id = auth.uid() or r.driver_id = auth.uid())
    )
  );


-- ─────────────────────────────────────────
-- DRIVER LOCATIONS  (real-time positions)
-- ─────────────────────────────────────────
create table if not exists public.driver_locations (
  driver_id    uuid primary key references public.profiles(id) on delete cascade,
  lat          numeric     not null,
  lng          numeric     not null,
  is_available boolean     not null default true,
  updated_at   timestamptz not null default now()
);

alter table public.driver_locations enable row level security;

create policy "Anyone can read available driver locations"
  on public.driver_locations for select
  using (is_available = true);

create policy "Drivers update own location"
  on public.driver_locations for all
  using (auth.uid() = driver_id);
