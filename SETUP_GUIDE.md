# Setup Guide - Client & Admin Dashboard

## 🚀 Database Setup

You have **two options** depending on your situation:

### Option 1: Update Existing Tables (Recommended)
If you already ran schema.sql before, use this to update:

1. Go to Supabase Dashboard → SQL Editor
2. Open `supabase/migration_update.sql`
3. Run the migration script
4. Verify the WhatsApp number was updated to +265994790967

### Option 2: Fresh Install
If you're starting from scratch or want to reset everything:

1. Go to Supabase Dashboard → SQL Editor
2. Open `supabase/fresh_install.sql`
3. **WARNING:** This will delete all existing data!
4. Run the script

## 🎯 How It Works

### Admin Setup (Important!)

To access the admin dashboard at `/admin`, you need to set up admin access:

1. **First, run the admin setup script:**
   - Go to Supabase Dashboard → SQL Editor
   - Run `supabase/admin_setup.sql`
   - This creates the admin_users table and policies

2. **Create your admin account:**
   - Go to `/login` on your website
   - Sign up with: **geraldmsampha@gmail.com**
   - Password: **373737**

3. **Grant admin privileges:**
   - Go back to Supabase SQL Editor
   - Run `supabase/add_admin.sql`
   - This adds your user to the admin_users table

4. **Access admin dashboard:**
   - Log in with geraldmsampha@gmail.com
   - Navigate to `/admin`
   - You now have full admin access!

**Note:** Without admin setup, trying to access `/admin` will redirect to `/dashboard`

### For Clients
1. **Browse Services** - View all available services organized by category
2. **Build Custom Package** - Add multiple services to cart, adjust quantities
3. **Checkout** - Press checkout to send order directly to admin's WhatsApp
4. **Track Orders** - View all submitted orders and their status
5. **View Projects** - See project details once admin accepts the order

### For Admins

At `/admin`, admins can:
1. **Review Orders** - See all pending orders with client details
2. **Accept/Reject** - Accept orders to automatically create projects
3. **Manage Projects** - Update project status, progress, and details
4. **Track Everything** - Monitor all orders and active projects

### 3. WhatsApp Integration

When a client clicks "Checkout":
- Order is saved to database
- WhatsApp opens automatically with pre-filled message containing:
  - Client email
  - Service list with prices
  - Total amount
  - Order ID
- Admin receives instant notification via WhatsApp

### 4. Access the Dashboards

- **Client Dashboard**: Navigate to `/dashboard` after login with any account
- **Admin Dashboard**: Navigate to `/admin` after login with admin account (geraldmsampha@gmail.com)

### 5. Testing Flow

1. Sign up as a client at `/login`
2. Go to `/dashboard`
3. Click "Services" in sidebar
4. Add services to cart
5. Click "Checkout"
6. WhatsApp will open with order details
7. Go to `/admin` to accept the order
8. Return to client `/dashboard` to see the project

### 6. Database Tables

- **services** - All available services with pricing
- **orders** - Client orders (pending, accepted, cancelled)
- **projects** - Active projects (created when order is accepted)
- **admin_settings** - WhatsApp number and business settings
- **project_updates** - Future: updates and communication (schema ready)

### 7. Next Steps (Optional Enhancements)

- ✅ Admin role checking implemented with admin_users table
- Add email notifications
- Add file uploads for project deliverables
- Add project updates/comments section
- Add payment integration
- Add real-time notifications using Supabase Realtime

### 8. Security & Access Control

The admin system is now properly secured:
- Only users in the `admin_users` table can access `/admin`
- Admins have separate RLS policies to view/manage all orders and projects
- Regular clients can only see their own data
- Non-admin users are automatically redirected to `/dashboard`

## 🎨 Features

✅ Custom package builder with cart functionality  
✅ Instant WhatsApp order notifications  
✅ Order management system  
✅ Project tracking with progress updates  
✅ Real-time status updates  
✅ Clean, professional UI  
✅ Mobile responsive  

## 📱 WhatsApp Message Format

```
🎯 NEW ORDER from Digital 3.4

📧 Client: client@example.com
💰 Total: $12500.00

📦 Services:
• Performance Websites & Web Apps (Foundation) x1 - $5000.00
• Custom CRM (Operating System) x1 - $8000.00

Order ID: abc123...
```

## 🔐 Security Notes

- All tables use Row Level Security (RLS)
- Clients can only see their own orders and projects
- Admin access needs to be properly restricted (see step 8)
- WhatsApp number is publicly readable (needed for checkout)

## 🐛 Troubleshooting

**WhatsApp not opening?**
- Check if WhatsApp number is properly formatted: `+1234567890` (no spaces or dashes)
- Make sure WhatsApp is installed or WhatsApp Web is accessible

**Services not showing?**
- Verify services table has data (schema.sql includes sample data)
- Check if `is_active` is set to `true`

**Orders not appearing in admin panel?**
- Check database connection
- Verify RLS policies are properly set up
- Check browser console for errors
