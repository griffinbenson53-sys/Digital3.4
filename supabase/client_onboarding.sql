-- Run this in your Supabase SQL Editor
-- Dashboard > SQL Editor > New Query

create table if not exists public.client_onboarding (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  email text,
  full_name text,
  business_name text,
  industry text,
  team_size text,
  business_stage text,
  challenges text[],
  services_interest text[],
  budget_range text,
  timeline text,
  referral_source text,
  referral_detail text,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.client_onboarding enable row level security;

-- Users can only read/write their own row
create policy "Users can insert their own onboarding"
  on public.client_onboarding for insert
  with check (auth.uid() = user_id);

create policy "Users can view their own onboarding"
  on public.client_onboarding for select
  using (auth.uid() = user_id);

-- Admins (service role) can read all rows
-- This is handled automatically by the service role key
