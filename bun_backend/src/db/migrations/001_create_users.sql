-- 001_create_users.sql

create table if not exists public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  username text unique not null,
  email text unique not null,
  avatar_url text,
  role text[] not null default '{"registered"}' check (
    role <@ array['registered', 'admin', 'superadmin', 'moderator', 'blogger', 'community_owner', 'community_mod']
  ),
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.users enable row level security;

-- Anyone can view basic user profiles
create policy "Public profiles are viewable"
  on public.users for select
  using (true);

-- Users can update their own profile
create policy "Users can update own profile"
  on public.users for update
  using (auth.uid() = id);

-- Only superadmin can change roles
create policy "Superadmin can manage roles"
  on public.users for update
  using (
    exists (
      select 1 from public.users
      where id = auth.uid() 
      and 'superadmin' = any(role)
    )
  );