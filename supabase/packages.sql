-- Create packages table
CREATE TABLE IF NOT EXISTS packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  tag TEXT NOT NULL,
  description TEXT NOT NULL,
  features JSONB NOT NULL DEFAULT '[]',
  price DECIMAL(10, 2) NOT NULL DEFAULT 0,
  promotional_price DECIMAL(10, 2),
  is_highlighted BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;

-- Public can view active packages
CREATE POLICY "Anyone can view active packages"
  ON packages FOR SELECT
  USING (is_active = true);

-- Admins can manage packages
CREATE POLICY "Admins can manage packages"
  ON packages FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- Insert default packages with realistic Malawi Kwacha pricing
INSERT INTO packages (name, tag, description, features, price, promotional_price, is_highlighted, display_order) VALUES
(
  'Basic Package',
  'Attract & Nurture',
  'For startups and service businesses wanting to build a professional brand and capture leads automatically.',
  '["Performance Website", "AI Customer Service Bot (Lead Qualifier)", "3 Email Welcome & Nurture Automation Sequence", "1 Month Support", "SSL Certificate & Hosting Setup"]',
  850000.00,
  NULL,
  false,
  1
),
(
  'Standard Package',
  'Systemize & Scale',
  'For established businesses with 5 to 20 employees drowning in operational chaos and spreadsheets.',
  '["Custom CRM or DMS (your choice)", "Core Workflow Automation (Contract to Invoice)", "Internal AI Assistant trained on your SOPs", "3 Months Support", "Staff Training Sessions"]',
  2500000.00,
  2200000.00,
  true,
  2
),
(
  'Enterprise Package',
  'Your Entire Business Brain',
  'For funded startups or companies launching a completely new, tech-enabled service line.',
  '["Custom Web Application (client portal)", "Full Suite of AI Agents (Customer Service + Ops)", "Custom LMS or DMS", "End to End Email & Process Automation", "6 Months Premium Support", "Dedicated Account Manager"]',
  6500000.00,
  NULL,
  false,
  3
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_packages_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger
DROP TRIGGER IF EXISTS update_packages_updated_at_trigger ON packages;
CREATE TRIGGER update_packages_updated_at_trigger
  BEFORE UPDATE ON packages
  FOR EACH ROW
  EXECUTE FUNCTION update_packages_updated_at();

