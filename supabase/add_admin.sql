-- Add Admin User
-- Run this AFTER geraldmsampha@gmail.com has signed up at /login

INSERT INTO public.admin_users (user_id, email)
SELECT id, email 
FROM auth.users 
WHERE email = 'geraldmsampha@gmail.com'
ON CONFLICT (user_id) DO NOTHING;

-- Verify admin was added
SELECT 
  'Admin User Added:' as status,
  email,
  created_at
FROM public.admin_users au
JOIN auth.users u ON au.user_id = u.id
WHERE email = 'geraldmsampha@gmail.com';
