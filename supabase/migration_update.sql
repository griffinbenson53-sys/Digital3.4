-- Migration Script - Update Existing Tables
-- Run this in Supabase SQL Editor if you already have the tables created

-- ============================================
-- 1. UPDATE ADMIN SETTINGS
-- ============================================
-- Update WhatsApp number if admin_settings exists
UPDATE public.admin_settings 
SET whatsapp_number = '+265994790967'
WHERE id = (SELECT id FROM public.admin_settings LIMIT 1);

-- ============================================
-- 2. ADD DELETE POLICY FOR ORDERS (if not exists)
-- ============================================
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'orders' 
    AND policyname = 'Users can delete their own pending orders'
  ) THEN
    CREATE POLICY "Users can delete their own pending orders"
      ON public.orders FOR DELETE
      USING (auth.uid() = user_id AND status = 'pending');
  END IF;
END $$;

-- ============================================
-- 3. ADD NOTES COLUMN TO ORDERS (if not exists)
-- ============================================
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' 
    AND table_name = 'orders' 
    AND column_name = 'notes'
  ) THEN
    ALTER TABLE public.orders ADD COLUMN notes text;
  END IF;
END $$;

-- ============================================
-- VERIFY SETUP
-- ============================================
-- Check admin settings
SELECT 'Admin Settings:' as info, whatsapp_number, business_name 
FROM public.admin_settings LIMIT 1;

-- Check services count
SELECT 'Services Count:' as info, COUNT(*) as total 
FROM public.services WHERE is_active = true;

-- Check policies
SELECT 'Order Policies:' as info, COUNT(*) as total 
FROM pg_policies 
WHERE tablename = 'orders';

SELECT '✅ Migration Complete!' as status;
