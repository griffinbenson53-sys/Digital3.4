-- Diagnostic Script - Find out what's wrong
-- Run this and share the results

-- 1. Does the user exist?
SELECT 
  '1. User in auth.users?' as check_name,
  CASE 
    WHEN COUNT(*) > 0 THEN '✅ YES' 
    ELSE '❌ NO - Sign up at /login first'
  END as result,
  COUNT(*) as count
FROM auth.users 
WHERE email = 'geraldmsampha@gmail.com';

-- 2. Show user details
SELECT 
  '2. User Details:' as check_name,
  id,
  email,
  created_at,
  email_confirmed_at,
  CASE WHEN email_confirmed_at IS NULL THEN '⚠️ Email not confirmed' ELSE '✅ Confirmed' END as confirmation_status
FROM auth.users 
WHERE email = 'geraldmsampha@gmail.com';

-- 3. Does admin_users table exist?
SELECT 
  '3. admin_users table exists?' as check_name,
  CASE 
    WHEN EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'admin_users'
    ) 
    THEN '✅ YES' 
    ELSE '❌ NO - Run quick_admin_setup.sql'
  END as result;

-- 4. Is user in admin_users?
SELECT 
  '4. User in admin_users?' as check_name,
  CASE 
    WHEN COUNT(*) > 0 THEN '✅ YES' 
    ELSE '❌ NO - Run quick_admin_setup.sql'
  END as result,
  COUNT(*) as count
FROM public.admin_users au
JOIN auth.users u ON au.user_id = u.id
WHERE u.email = 'geraldmsampha@gmail.com';

-- 5. Show all admin users
SELECT 
  '5. All Admin Users:' as info,
  u.email,
  au.created_at
FROM public.admin_users au
JOIN auth.users u ON au.user_id = u.id;

-- 6. Check RLS policies
SELECT 
  '6. RLS Policies:' as info,
  COUNT(*) as total_policies
FROM pg_policies
WHERE schemaname = 'public'
AND tablename = 'admin_users';
