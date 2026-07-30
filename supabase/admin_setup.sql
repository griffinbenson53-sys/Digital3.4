-- Admin User Setup
-- Run this in Supabase SQL Editor

-- ============================================
-- 1. CREATE ADMIN USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.admin_users (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  email text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Admins can view admin_users table
CREATE POLICY "Admins can view admin users"
  ON public.admin_users FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- ============================================
-- 2. ADMIN RLS POLICIES FOR ORDERS
-- ============================================
-- Allow admins to view all orders
CREATE POLICY "Admins can view all orders"
  ON public.orders FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- Allow admins to update all orders
CREATE POLICY "Admins can update all orders"
  ON public.orders FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- ============================================
-- 3. ADMIN RLS POLICIES FOR PROJECTS
-- ============================================
-- Allow admins to view all projects
CREATE POLICY "Admins can view all projects"
  ON public.projects FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- Allow admins to insert projects
CREATE POLICY "Admins can insert projects"
  ON public.projects FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- Allow admins to update all projects
CREATE POLICY "Admins can update all projects"
  ON public.projects FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE admin_users.user_id = auth.uid()
    )
  );

-- ============================================
-- 4. HELPER FUNCTION TO CHECK ADMIN STATUS
-- ============================================
CREATE OR REPLACE FUNCTION is_admin(user_email text)
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_users au
    JOIN auth.users u ON au.user_id = u.id
    WHERE u.email = user_email
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- 5. ADD ADMIN USER (RUN AFTER USER SIGNS UP)
-- ============================================
-- NOTE: First sign up with geraldmsampha@gmail.com at /login
-- Then run this query to make that user an admin:

-- IMPORTANT: Run this AFTER creating the user account
-- INSERT INTO public.admin_users (user_id, email)
-- SELECT id, email FROM auth.users WHERE email = 'geraldmsampha@gmail.com';

-- ============================================
-- VERIFICATION
-- ============================================
SELECT '✅ Admin setup complete!' as status;
SELECT 'Next step: Sign up with geraldmsampha@gmail.com, then run the INSERT query above' as instruction;
