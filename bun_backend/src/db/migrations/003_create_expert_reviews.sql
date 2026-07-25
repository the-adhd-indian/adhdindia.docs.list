-- 003_create_expert_reviews.sql

create table public.expert_reviews (
  id uuid primary key default gen_random_uuid(),
  expert_id uuid not null references public.experts(id) on delete cascade,
  user_id uuid references public.users(id) on delete set null,
  username text not null,
  rating int not null check (rating between 1 and 5),
  review text not null,
  city text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- Index for fetching reviews by expert
create index on public.expert_reviews(expert_id);
create index on public.expert_reviews(status);

-- RLS
alter table public.expert_reviews enable row level security;

create policy "Anyone can view approved reviews"
  on public.expert_reviews for select
  using (status = 'approved');

create policy "Logged in users can submit reviews"
  on public.expert_reviews for insert
  with check (auth.uid() is not null);

create policy "Admins and mods can update reviews"
  on public.expert_reviews for update
  using (
    exists (
      select 1 from public.users
      where id = auth.uid()
      and role && array['admin', 'moderator']
    )
  );