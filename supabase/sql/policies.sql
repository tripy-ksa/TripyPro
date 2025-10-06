
-- Enable Row Level Security
alter table users_public enable row level security;
alter table profiles enable row level security;
alter table itineraries enable row level security;
alter table guides enable row level security;
alter table entitlements enable row level security;
alter table reviews enable row level security;
alter table venues enable row level security; -- public read policy below
alter table providers enable row level security;

-- Users: user can read/update own record
create policy "users_self_read" on users_public
for select using (auth.uid()::uuid = user_id);
create policy "users_self_upd" on users_public
for update using (auth.uid()::uuid = user_id);

-- Profiles: owner can read/write
create policy "profiles_self" on profiles
for all using (auth.uid()::uuid = user_id) with check (auth.uid()::uuid = user_id);

-- Itineraries: owner read/write
create policy "itins_self" on itineraries
for all using (auth.uid()::uuid = user_id) with check (auth.uid()::uuid = user_id);

-- Entitlements: owner read; write via server only (use service key)
create policy "ent_read_self" on entitlements
for select using (auth.uid()::uuid = user_id);

-- Guides: public read (only metadata)
create policy "guides_read" on guides for select using (true);

-- Venues: public read
create policy "venues_read" on venues for select using (true);

-- Reviews: public read, owner write
create policy "reviews_read" on reviews for select using (true);
create policy "reviews_write" on reviews
for insert with check (auth.uid()::uuid = user_id);
