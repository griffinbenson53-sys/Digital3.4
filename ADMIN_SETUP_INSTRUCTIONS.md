# Admin Setup Instructions

Follow these steps **in order** to set up admin access for geraldmsampha@gmail.com

## Step 1: Database Setup ✅

Run one of these scripts first (if you haven't already):
- `supabase/migration_update.sql` (if tables exist)
- OR `supabase/fresh_install.sql` (clean install)

## Step 2: Admin Table & Policies

Run this script in Supabase SQL Editor:
```
supabase/admin_setup.sql
```

This creates:
- `admin_users` table
- RLS policies for admin access to all orders/projects
- Helper function to check admin status

## Step 3: Create Admin Account

1. Go to your website at `/login`
2. Click "Sign Up"
3. Enter:
   - **Email:** geraldmsampha@gmail.com
   - **Password:** 373737
4. Complete the signup process

## Step 4: Grant Admin Privileges

After signing up, run this script in Supabase SQL Editor:
```
supabase/add_admin.sql
```

This adds geraldmsampha@gmail.com to the admin_users table.

## Step 5: Verify Admin Access

1. Log in with geraldmsampha@gmail.com
2. Navigate to `/admin`
3. You should see the Admin Dashboard with:
   - Pending orders section
   - Active projects section
   - Full access to all client data

## Verification Queries

Run these in Supabase SQL Editor to verify everything is set up:

```sql
-- Check if admin user exists
SELECT 
  au.email,
  au.created_at,
  u.email as auth_email
FROM admin_users au
JOIN auth.users u ON au.user_id = u.id
WHERE au.email = 'geraldmsampha@gmail.com';

-- Check admin policies
SELECT 
  tablename,
  policyname,
  cmd
FROM pg_policies
WHERE schemaname = 'public'
AND policyname LIKE '%Admin%';
```

## Troubleshooting

**"Access denied" message when visiting /admin:**
- Verify user signed up successfully (check Supabase → Authentication → Users)
- Verify admin_users table has an entry for your user
- Run the add_admin.sql script again

**Can't see orders/projects in admin dashboard:**
- Check RLS policies are created (run verification query above)
- Verify you're logged in with the correct admin account
- Check browser console for any errors

**User doesn't exist in auth.users:**
- Go to `/login` and sign up first
- Check email confirmation if required
- Then run add_admin.sql

## Adding More Admins

To add another admin user:

1. Have them sign up at `/login`
2. Get their user ID from Supabase → Authentication → Users
3. Run this query:

```sql
INSERT INTO public.admin_users (user_id, email)
SELECT id, email 
FROM auth.users 
WHERE email = 'new-admin@example.com'
ON CONFLICT (user_id) DO NOTHING;
```

## Security Notes

- Admins have full access to all orders and projects
- Regular users are automatically redirected from `/admin`
- The admin check happens on every page load
- Admin status is stored in the database, not in user metadata
- All admin operations use RLS policies for security
