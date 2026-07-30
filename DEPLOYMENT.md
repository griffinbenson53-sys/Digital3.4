# Deployment Guide for Digital 3.4 on Vercel

## Prerequisites

1. GitHub account with the repository pushed
2. Vercel account (sign up at https://vercel.com)
3. Supabase project set up with all SQL scripts run

## Step-by-Step Deployment

### 1. Prepare Environment Variables

You'll need these from your Supabase project:
- `VITE_SUPABASE_URL` - Found in Project Settings → API
- `VITE_SUPABASE_ANON_KEY` - Found in Project Settings → API

### 2. Deploy to Vercel

#### Option A: Vercel Dashboard (Recommended)

1. **Go to Vercel:**
   - Visit https://vercel.com/new
   - Sign in with GitHub

2. **Import Repository:**
   - Click "Import Project"
   - Select "Import Git Repository"
   - Choose `Digital3.4` from your repositories
   - Click "Import"

3. **Configure Project:**
   - **Project Name:** `digital34` (or your preferred name)
   - **Framework Preset:** Vite (should auto-detect)
   - **Root Directory:** Leave as `.` (root)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

4. **Add Environment Variables:**
   Click "Environment Variables" and add:
   ```
   VITE_SUPABASE_URL = your_supabase_url
   VITE_SUPABASE_ANON_KEY = your_supabase_anon_key
   ```

5. **Deploy:**
   - Click "Deploy"
   - Wait for the build to complete (2-3 minutes)

#### Option B: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from digital34 folder
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your username
# - Link to existing project? No
# - Project name? digital34
# - Directory? ./
# - Override settings? No

# Add environment variables
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY

# Deploy to production
vercel --prod
```

### 3. Post-Deployment Setup

1. **Update Supabase URL Allowlist:**
   - Go to Supabase Dashboard
   - Navigate to Authentication → URL Configuration
   - Add your Vercel URL to "Site URL": `https://your-app.vercel.app`
   - Add to "Redirect URLs": `https://your-app.vercel.app/**`

2. **Test Your Deployment:**
   - Visit your Vercel URL
   - Test user registration/login
   - Test admin login at `/admin-login`
   - Verify all features work

3. **Run Database Scripts (if not done):**
   In Supabase SQL Editor, run in order:
   - `supabase/schema.sql`
   - `supabase/admin_setup.sql`
   - `supabase/site_settings.sql`
   - `supabase/update_products_table.sql`
   - `supabase/add_admin.sql` (update with your user ID first)

### 4. Custom Domain (Optional)

1. **In Vercel Dashboard:**
   - Go to Project Settings → Domains
   - Click "Add Domain"
   - Enter your domain (e.g., `digital34.com`)
   - Follow DNS configuration instructions

2. **Update Supabase:**
   - Add your custom domain to Supabase URL allowlist

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Verify Node.js version compatibility
- Check build logs for specific errors

### Environment Variables Not Working
- Ensure variables start with `VITE_`
- Redeploy after adding/changing variables
- Check variable names match exactly

### 404 on Refresh
- Vercel.json should handle this automatically
- Verify `vercel.json` is in the repository

### Supabase Connection Fails
- Verify environment variables are set correctly
- Check Supabase URL allowlist includes your Vercel domain
- Ensure Supabase project is not paused

## Continuous Deployment

Once set up, Vercel automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update features"
git push origin main

# Vercel will automatically deploy
```

## Monitoring

- **Vercel Dashboard:** Monitor deployments, logs, and analytics
- **Supabase Dashboard:** Monitor database usage and API calls

## Production Checklist

- [ ] All SQL scripts executed in Supabase
- [ ] Environment variables added to Vercel
- [ ] Supabase URL allowlist updated
- [ ] Admin user created in database
- [ ] Site settings populated
- [ ] Test all features on production URL
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active (automatic with Vercel)

## Support

For deployment issues:
- Vercel: https://vercel.com/support
- Supabase: https://supabase.com/docs
- Project Issues: GitHub repository

---

**Your Vercel URL will be:** `https://digital34.vercel.app` (or custom domain)

**Admin Panel:** `https://your-domain.com/admin-login`
