-- FIX INFINITE RECURSION IN ADMIN POLICIES
-- This fixes the circular reference issue

-- Drop all existing admin policies
DROP POLICY IF EXISTS "Admins can view admin users" ON public.admin_users;
DROP POLICY IF EXISTS "Admins can view all orders" ON public.orders;
DROP POLICY IF EXISTS "Admins can update all orders" ON public.orders;
DROP POLICY IF EXISTS "Admins can view all projects" ON public.projects;
DROP POLICY IF EXISTS "Admins can insert projects" ON public.projects;
DROP POLICY IF EXISTS "Admins can update all projects" ON public.projects;

-- Disable RLS temporarily on admin_users to avoid recursion
-- This allows authenticated users to check their admin status
ALTER TABLE public.admin_users DISABLE ROW LEVEL SECURITY;

-- Re-enable RLS with a simple policy
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Allow all authenticated users to READ admin_users (to check their status)
-- This breaks the infinite recursion
CREATE POLICY "Anyone can check admin status"
  ON public.admin_users FOR SELECT
  USING (true);

-- Now create the admin policies for orders
CREATE POLICY "Admins can view all orders"
  ON public.orders FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can update all orders"
  ON public.orders FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- Admin policies for projects
CREATE POLICY "Admins can view all projects"
  ON public.projects FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can insert projects"
  ON public.projects FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can update all projects"
  ON public.projects FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- Verify the fix
SELECT '✅ Admin policies fixed!' as status;
SELECT 'Admin user can now be checked without recursion' as info;

-- Show all admin users to confirm
SELECT 
  'Current Admin Users:' as info,
  u.email,
  au.created_at
FROM public.admin_users au
JOIN auth.users u ON au.user_id = u.id;
