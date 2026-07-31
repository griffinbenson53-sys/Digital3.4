# Supabase Database Setup Instructions

Run these SQL scripts in order in your Supabase SQL Editor:

## Step 1: Create Site Settings Table
```sql
-- Run: supabase/site_settings.sql
-- This creates the site_settings table and inserts default contact info
```

## Step 2: Fix RLS Policy (Important!)
If the social icons aren't showing, run this to allow public access:

```sql
-- Drop the old policy
DROP POLICY IF EXISTS "Anyone can read site settings" ON site_settings;

-- Create new policy that allows anonymous access
CREATE POLICY "Anyone can read site settings"
  ON site_settings
  FOR SELECT
  USING (true);
```

## Step 3: Add Social Media Links
```sql
-- Run: supabase/add_social_media_links.sql
-- Replace the URLs with your actual social media pages
```

## Step 4: Update Products Table
```sql
-- Run: supabase/update_products_table.sql
-- Adds image_url and demo_url columns to products table
```

## Quick Check Query
To verify everything is set up correctly:

```sql
-- Check if site_settings exists and has data
SELECT * FROM site_settings;

-- Check RLS policies
SELECT * FROM pg_policies WHERE tablename = 'site_settings';
```

## Troubleshooting

### Social Icons Not Showing
1. Check if table exists: `SELECT * FROM site_settings;`
2. Verify RLS policy allows public access (USING clause should be `true` not requiring authentication)
3. Make sure at least one social media URL is filled in
4. Check browser console for errors

### Can't Update Settings in Admin Panel
1. Ensure you're logged in as an admin user
2. Verify your user ID is in the `admin_users` table
3. Check that update policy exists for admins

## Adding Your First Admin User

After creating your account, run this (replace with your actual user ID):

```sql
-- Get your user ID first
SELECT id, email FROM auth.users;

-- Add yourself as admin (replace YOUR_USER_ID)
INSERT INTO admin_users (user_id, email, role)
VALUES ('YOUR_USER_ID', 'your-email@example.com', 'super_admin')
ON CONFLICT (user_id) DO NOTHING;
```
