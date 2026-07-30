-- FRESH INSTALL SCRIPT
-- Use this ONLY if you're starting from scratch (no existing tables)
-- WARNING: This will drop existing tables!

-- ============================================
-- DROP EXISTING TABLES (BE CAREFUL!)
-- ============================================
DROP TABLE IF EXISTS public.project_updates CASCADE;
DROP TABLE IF EXISTS public.projects CASCADE;
DROP TABLE IF EXISTS public.orders CASCADE;
DROP TABLE IF EXISTS public.services CASCADE;
DROP TABLE IF EXISTS public.admin_settings CASCADE;

-- Drop the function if it exists
DROP FUNCTION IF EXISTS update_updated_at() CASCADE;

-- ============================================
-- 1. ADMIN SETTINGS TABLE
-- ============================================
CREATE TABLE public.admin_settings (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  whatsapp_number text NOT NULL,
  business_name text DEFAULT 'Digital 3.4 Technologies',
  updated_at timestamptz DEFAULT now()
);

-- Insert default admin settings
INSERT INTO public.admin_settings (whatsapp_number)
VALUES ('+265994790967');

ALTER TABLE public.admin_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin settings are publicly readable"
  ON public.admin_settings FOR SELECT
  USING (true);

-- ============================================
-- 2. SERVICES TABLE
-- ============================================
CREATE TABLE public.services (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  category text NOT NULL,
  tagline text,
  description text,
  price numeric(10,2),
  features text[],
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Insert all services
INSERT INTO public.services (name, category, tagline, description, price, features) VALUES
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

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Services are publicly readable"
  ON public.services FOR SELECT
  USING (true);

-- ============================================
-- 3. ORDERS TABLE
-- ============================================
CREATE TABLE public.orders (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  client_email text NOT NULL,
  client_name text,
  services jsonb NOT NULL,
  total_amount numeric(10,2) NOT NULL,
  status text DEFAULT 'pending',
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert their own orders"
  ON public.orders FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own pending orders"
  ON public.orders FOR UPDATE
  USING (auth.uid() = user_id AND status = 'pending');

CREATE POLICY "Users can delete their own pending orders"
  ON public.orders FOR DELETE
  USING (auth.uid() = user_id AND status = 'pending');

-- ============================================
-- 4. PROJECTS TABLE
-- ============================================
CREATE TABLE public.projects (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text,
  status text DEFAULT 'planning',
  progress numeric(3,0) DEFAULT 0,
  deliverables jsonb,
  milestones jsonb,
  start_date timestamptz,
  deadline timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own projects"
  ON public.projects FOR SELECT
  USING (auth.uid() = user_id);

-- ============================================
-- 5. PROJECT UPDATES TABLE
-- ============================================
CREATE TABLE public.project_updates (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id uuid REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  message text NOT NULL,
  attachment_url text,
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.project_updates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view updates for their own projects"
  ON public.project_updates FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE projects.id = project_updates.project_id
      AND projects.user_id = auth.uid()
    )
  );

-- ============================================
-- 6. FUNCTIONS & TRIGGERS
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- VERIFICATION
-- ============================================
SELECT '✅ Fresh Install Complete!' as status;
SELECT 'Services Loaded:' as info, COUNT(*) as total FROM public.services;
SELECT 'WhatsApp Number:' as info, whatsapp_number FROM public.admin_settings LIMIT 1;
