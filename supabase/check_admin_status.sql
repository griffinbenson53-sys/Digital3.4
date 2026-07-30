-- Check Admin Setup Status
-- Run this to see what's happening

-- 1. Check if admin_users table exists
SELECT 
  'Admin Users Table:' as info,
  CASE 
    WHEN EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'admin_users'
    ) 
    THEN '✅ Exists' 
    ELSE '❌ Not Found - Run admin_setup.sql first'
  END as status;

-- 2. Check if user exists in auth.users
SELECT 
  '--- Auth Users ---' as section,
  id,
  email,
  created_at,
  email_confirmed_at
FROM auth.users 
WHERE email = 'geraldmsampha@gmail.com';

-- 3. Check if user is in admin_users table
SELECT 
  '--- Admin Users ---' as section,
  au.id,
  au.email,
  au.created_at,
  u.email as auth_email
FROM public.admin_users au
JOIN auth.users u ON au.user_id = u.id
WHERE au.email = 'geraldmsampha@gmail.com';

-- 4. Count total admins
SELECT 
  'Total Admins:' as info,
  COUNT(*) as count
FROM public.admin_users;

-- 5. Check RLS policies
SELECT 
  'RLS Policies:' as info,
  tablename,
  policyname
FROM pg_policies
WHERE schemaname = 'public'
AND tablename IN ('admin_users', 'orders', 'projects')
ORDER BY tablename, policyname;
