-- Complete Database Schema
-- Run this in Supabase SQL Editor

-- ============================================
-- 1. ADMIN SETTINGS (for WhatsApp number, etc.)
-- ============================================
create table if not exists public.admin_settings (
  id uuid default gen_random_uuid() primary key,
  whatsapp_number text not null,
  business_name text default 'Digital 3.4 Technologies',
  updated_at timestamptz default now()
);

-- Insert default admin settings (update with your WhatsApp number)
insert into public.admin_settings (whatsapp_number)
values ('+265994790967') -- Replace with your actual WhatsApp number
on conflict (id) do nothing;

alter table public.admin_settings enable row level security;

create policy "Admin settings are publicly readable"
  on public.admin_settings for select
  using (true);

-- ============================================
-- 2. SERVICES TABLE
-- ============================================
create table if not exists public.services (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  category text not null,
  tagline text,
  description text,
  price numeric(10,2),
  features text[],
  is_active boolean default true,
  created_at timestamptz default now()
);

-- Insert all services from the existing Services component
insert into public.services (name, category, tagline, description, price, features) values
('UI/UX Design', 'Foundation', 'Interfaces people actually enjoy using.', 'We design clean, intuitive interfaces grounded in user research and brand strategy.', 2500.00, ARRAY['User research & personas', 'Wireframing & prototyping', 'Design systems', 'Figma handoff', 'Usability testing']),
('Performance Websites & Web Apps', 'Foundation', 'Turn visitors into paying customers.', 'High-converting, lightning-fast websites and custom web applications built to look stunning on every device.', 5000.00, ARRAY['Mobile-first design', 'SEO optimized', 'CMS integration', 'Custom animations', 'Analytics setup']),
('Email Automation Engine', 'Foundation', 'Nurture leads while you sleep.', 'Intelligent email flows that welcome new subscribers, recover abandoned leads, and build relationships.', 1500.00, ARRAY['Welcome sequences', 'Abandoned cart recovery', 'Behavioral triggers', 'A/B testing', 'Analytics dashboard']),
('AI Customer Service Bot', 'Foundation', '24/7 support trained on your business.', 'A custom AI chatbot that answers complex questions, qualifies leads, books appointments.', 3000.00, ARRAY['Custom knowledge base', 'Lead qualification', 'Appointment booking', 'Handoff to human', 'Multi-platform deploy']),
('Custom CRM', 'Operating System', 'Your sales process, fully digitized.', 'A CRM built around your exact workflow — track deals, automate follow-ups, manage contacts.', 8000.00, ARRAY['Custom pipeline stages', 'Automated follow-ups', 'Deal tracking', 'Team permissions', 'Reporting dashboard']),
('Custom LMS', 'Operating System', 'Turn your expertise into scalable revenue.', 'A branded learning platform where you can sell courses, train employees, and track progress.', 10000.00, ARRAY['Video hosting', 'Quizzes & assessments', 'Progress tracking', 'Auto certificates', 'Stripe payments']),
('Custom DMS', 'Operating System', 'End the chaos of shared drives.', 'A secure, cloud-based document system with version control, role-based permissions, and smart search.', 7000.00, ARRAY['Version control', 'Role permissions', 'Smart search', 'Expiry reminders', 'Audit trail']),
('Workflow & Process Automation', 'Autopilot', 'Connect your tools. Kill the busywork.', 'We map your existing processes and automate the repetitive parts.', 4000.00, ARRAY['Multi-app connections', 'Error handling', 'Custom logic', 'Monitoring dashboard', 'Documentation']),
('Custom AI Agent', 'Autopilot', 'A digital employee that never stops.', 'A purpose-built AI agent that handles a specific, complex job end to end.', 6000.00, ARRAY['Multi-step reasoning', 'Tool use & function calling', 'Scheduled runs', 'Human approval gates', 'Audit logs']),
('Intelligent Reporting & Insights', 'Autopilot', 'Stop guessing. Start knowing.', 'Automated dashboards that pull live data from every corner of your business.', 3500.00, ARRAY['Live data pulls', 'AI-written summaries', 'Custom KPIs', 'Scheduled reports', 'Multi-source aggregation']);

alter table public.services enable row level security;

create policy "Services are publicly readable"
  on public.services for select
  using (true);

-- ============================================
-- 3. ORDERS TABLE
-- ============================================
create table if not exists public.orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  client_email text not null,
  client_name text,
  services jsonb not null, -- Array of {service_id, service_name, price}
  total_amount numeric(10,2) not null,
  status text default 'pending', -- pending, accepted, in_progress, completed, cancelled
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.orders enable row level security;

create policy "Users can insert their own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

create policy "Users can view their own orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users can update their own pending orders"
  on public.orders for update
  using (auth.uid() = user_id and status = 'pending');

create policy "Users can delete their own pending orders"
  on public.orders for delete
  using (auth.uid() = user_id and status = 'pending');

-- ============================================
-- 4. PROJECTS TABLE (for accepted orders)
-- ============================================
create table if not exists public.projects (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references public.orders(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  description text,
  status text default 'planning', -- planning, in_progress, review, completed
  progress numeric(3,0) default 0, -- 0-100
  deliverables jsonb, -- Array of deliverable objects
  milestones jsonb, -- Array of milestone objects
  start_date timestamptz,
  deadline timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.projects enable row level security;

create policy "Users can view their own projects"
  on public.projects for select
  using (auth.uid() = user_id);

-- ============================================
-- 5. PROJECT UPDATES TABLE
-- ============================================
create table if not exists public.project_updates (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.projects(id) on delete cascade not null,
  message text not null,
  attachment_url text,
  created_by uuid references auth.users(id),
  created_at timestamptz default now()
);

alter table public.project_updates enable row level security;

create policy "Users can view updates for their own projects"
  on public.project_updates for select
  using (
    exists (
      select 1 from public.projects
      where projects.id = project_updates.project_id
      and projects.user_id = auth.uid()
    )
  );

-- ============================================
-- 6. FUNCTIONS
-- ============================================

-- Function to update updated_at timestamp
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Triggers for updated_at
create trigger update_orders_updated_at
  before update on public.orders
  for each row execute function update_updated_at();

create trigger update_projects_updated_at
  before update on public.projects
  for each row execute function update_updated_at();
