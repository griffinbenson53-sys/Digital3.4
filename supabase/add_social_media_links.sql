-- Add social media links to existing site_settings
-- Run this AFTER you've created the site_settings table

UPDATE site_settings
SET 
  facebook_url = 'https://facebook.com/digital34tech',
  twitter_url = 'https://twitter.com/digital34tech',
  linkedin_url = 'https://linkedin.com/company/digital34tech',
  instagram_url = 'https://instagram.com/digital34tech',
  youtube_url = 'https://youtube.com/@digital34tech'
WHERE id = (SELECT id FROM site_settings LIMIT 1);

-- If you don't have any site_settings row yet, insert one:
INSERT INTO site_settings (
  contact_email,
  contact_phone,
  contact_address,
  facebook_url,
  twitter_url,
  linkedin_url,
  instagram_url,
  youtube_url
)
SELECT 
  'info@digital34.com',
  '+1 (555) 123-4567',
  '123 Digital Street, Tech City, TC 12345',
  'https://facebook.com/digital34tech',
  'https://twitter.com/digital34tech',
  'https://linkedin.com/company/digital34tech',
  'https://instagram.com/digital34tech',
  'https://youtube.com/@digital34tech'
WHERE NOT EXISTS (SELECT 1 FROM site_settings);
