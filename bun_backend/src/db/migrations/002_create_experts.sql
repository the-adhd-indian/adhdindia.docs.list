-- 002_create_experts.sql
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create table public.experts (
  -- Core fields (normal columns)
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  profession text not null check (profession in ('psychiatrist', 'therapist', 'psychologist', 'counselor')),
  city text not null,
  state text not null,
  mode text not null check (mode in ('online', 'offline', 'both')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  review_count int not null default 0,
  avatar_color text default '#4d4af0',
  added_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Detail page fields (JSONB)
  contact jsonb not null default '{}',
  consultation jsonb not null default '{}',
  adhd_info jsonb not null default '{}',
  professional_info jsonb not null default '{}',
  seo jsonb not null default '{}'
);

-- Indexes on filtered columns only
create index on public.experts(city);
create index on public.experts(profession);
create index on public.experts(mode);
create index on public.experts(status);

-- Auto update updated_at
create trigger experts_updated_at
  before update on public.experts
  for each row execute function update_updated_at();

-- RLS
alter table public.experts enable row level security;

create policy "Anyone can view approved experts"
  on public.experts for select
  using (status = 'approved');

create policy "Logged in users can submit experts"
  on public.experts for insert
  with check (auth.uid() is not null);

create policy "Admins and mods can update experts"
  on public.experts for update
  using (
    exists (
      select 1 from public.users
      where id = auth.uid()
      and role && array['admin', 'moderator']
    )
  );