-- Run this in your Supabase SQL Editor
-- Dashboard > SQL Editor > New Query

create table if not exists public.products (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text,
  tagline text,
  description text,
  price text,
  badge text,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.products enable row level security;

-- Anyone can read products (public listing)
create policy "Products are publicly readable"
  on public.products for select
  using (true);

-- Only service role (admin) can insert/update/delete
-- Manage products directly from the Supabase dashboard
