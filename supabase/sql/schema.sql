
-- SCHEMA for TRiPYpro (Supabase / Postgres)
create table if not exists users_public (
  user_id uuid primary key default gen_random_uuid(),
  email text unique not null,
  city text,
  created_at timestamptz default now()
);

create table if not exists profiles (
  user_id uuid primary key references users_public(user_id) on delete cascade,
  display_name text,
  interests text[] default '{}',
  preferred_times text[] default '{}', -- ["morning","noon","evening"]
  budget_range text check (budget_range in ('اقتصادي','متوسط','مرتفع')) default 'متوسط',
  updated_at timestamptz default now()
);

create table if not exists venues (
  venue_id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  category text check (category in ('cafe','dining','entertainment','park','other')) not null,
  tags text[] default '{}',
  price_level int2 default 2, -- 1..3
  lat double precision,
  lng double precision,
  opening jsonb default '{}'::jsonb, -- {mon:[["08:00","23:00"]],...}
  created_at timestamptz default now()
);

create table if not exists itineraries (
  itin_id uuid primary key default gen_random_uuid(),
  user_id uuid references users_public(user_id) on delete cascade,
  city text,
  mood text,
  budget text,
  hours int,
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists guides (
  guide_id uuid primary key default gen_random_uuid(),
  city text not null,
  title text not null,
  description text,
  downloadable_url text, -- storage link
  is_premium boolean default true,
  created_at timestamptz default now()
);

create table if not exists entitlements (
  user_id uuid references users_public(user_id) on delete cascade,
  product_code text not null, -- e.g. TRIPY-PLUS-MONTH, TRIPY-GUIDE-RIYADH
  expires_at timestamptz,
  primary key (user_id, product_code)
);

create table if not exists providers (
  provider_id uuid primary key default gen_random_uuid(),
  type text check (type in ('individual','company')) not null,
  name text not null,
  contact jsonb default '{}'::jsonb,
  approved boolean default false,
  created_at timestamptz default now()
);

create table if not exists reviews (
  review_id uuid primary key default gen_random_uuid(),
  user_id uuid references users_public(user_id) on delete set null,
  venue_id uuid references venues(venue_id) on delete cascade,
  rating int2 check (rating between 1 and 5) not null,
  mood text, -- extracted mood tag
  text text,
  created_at timestamptz default now()
);
