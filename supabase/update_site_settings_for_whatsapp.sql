-- Add WhatsApp column if it doesn't exist
ALTER TABLE site_settings 
ADD COLUMN IF NOT EXISTS whatsapp_url TEXT;

-- Drop old policies if they exist
DROP POLICY IF EXISTS "Anyone can read site settings" ON site_settings;
DROP POLICY IF EXISTS "Only admins can update site settings" ON site_settings;

-- Create new policies
CREATE POLICY "Anyone can read site settings"
  ON site_settings
  FOR SELECT
  USING (true);

CREATE POLICY "Only admins can update site settings"
  ON site_settings
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- Optional: Add sample WhatsApp URL
-- UPDATE site_settings
-- SET whatsapp_url = 'https://wa.me/1234567890'
-- WHERE id = (SELECT id FROM site_settings LIMIT 1);
