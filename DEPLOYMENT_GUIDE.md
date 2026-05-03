# Complete Vercel Postgres Deployment Guide

## Overview
This guide will walk you through deploying the IRCTC Catering Analytics Dashboard to Vercel with Vercel Postgres database.

---

## Step 1: Push Code to GitHub

### Option A: Create New Repository
1. Go to [github.com](https://github.com) and sign in
2. Click **"New Repository"**
3. Name it `irctc-catering-analytics`
4. Keep it **Public** or **Private** (your choice)
5. **Don't** initialize with README (we already have code)
6. Click **"Create Repository"**

### Option B: Push from Your Local Machine
```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - IRCTC Catering Analytics"

# Add your GitHub repo as remote
git remote add origin https://github.com/YOUR_USERNAME/irctc-catering-analytics.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Step 2: Create Vercel Account & Import Project

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** → Choose **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub
4. Once logged in, click **"Add New..."** → **"Project"**
5. Find your `irctc-catering-analytics` repository
6. Click **"Import"**

---

## Step 3: Create Vercel Postgres Database

### Before deploying, create the database:

1. In Vercel Dashboard, go to **"Storage"** tab (left sidebar)
2. Click **"Create Database"**
3. Select **"Postgres"**
4. Configure:
   - **Database Name**: `irctc-catering-db`
   - **Region**: Choose closest to your users (e.g., `Singapore (sin1)` for India)
5. Click **"Create"**
6. Wait ~30 seconds for database to be ready

### Connect Database to Your Project:

1. After database is created, click on it
2. Go to **"Projects"** tab within the database view
3. Click **"Connect to Project"**
4. Select your `irctc-catering-analytics` project
5. Click **"Connect"**

### Environment Variables Added Automatically:
Vercel will automatically add these to your project:
- `POSTGRES_URL` - Main connection string
- `POSTGRES_PRISMA_URL` - Optimized for Prisma
- `POSTGRES_URL_NON_POOLING` - For migrations
- `POSTGRES_USER`, `POSTGRES_HOST`, `POSTGRES_PASSWORD`, `POSTGRES_DATABASE`

---

## Step 4: Configure Environment Variables

1. In Vercel Dashboard, go to your project
2. Click **"Settings"** → **"Environment Variables"**
3. Add this variable (required for Prisma):

| Name | Value | Environment |
|------|-------|-------------|
| `DATABASE_URL` | `${POSTGRES_PRISMA_URL}` | Production, Preview, Development |

4. Click **"Save"**

---

## Step 5: Deploy

1. Go back to your project overview
2. Click **"Deploy"** button
3. Wait for build to complete (~2-3 minutes)

### Build Output:
You should see:
```
> prisma generate
> next build
✓ Compiled successfully
```

---

## Step 6: Seed the Database (One-Time Setup)

After successful deployment, you need to populate the database with seed data:

### Method 1: Using Vercel CLI (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Link to your project
vercel link

# Pull environment variables
vercel env pull .env.local

# Run database migration
npx prisma db push

# Run seed script
bun run db:seed
```

### Method 2: Using Vercel Dashboard

1. Go to your project → **"Deployments"**
2. Click on the latest successful deployment
3. Click **"Functions"** tab
4. Create a temporary API route to run seed (see below)

### Method 3: Create Seed API Route (Temporary)

Create `/api/seed/route.ts`:
```typescript
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  // Only allow in production with secret key
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.SEED_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  // Run seed logic here...
  // After seeding, delete this file!
}
```

Then call: `https://your-app.vercel.app/api/seed` with Authorization header.

---

## Step 7: Verify Deployment

1. Visit your deployment URL: `https://irctc-catering-analytics.vercel.app`
2. Check all tabs are working:
   - Dashboard (KPIs)
   - Forecasting
   - Menu Items
   - Routes
   - Inventory
   - Vendors
   - A/B Tests
   - Value Chain

---

## Important Notes

### Database Limits (Free Tier)
- **Storage**: 256 MB
- **Compute**: 60 hours/month
- **Data Transfer**: 1 GB/month

### After Deployment
1. Delete any temporary seed API routes
2. Set up proper authentication if needed
3. Configure custom domain (optional)

### Troubleshooting

**Build fails with Prisma error:**
- Ensure `DATABASE_URL` is set correctly
- Check if database is connected to project

**Database connection errors:**
- Verify region matches (database and project should be in same region)
- Check if `POSTGRES_PRISMA_URL` is being used

**Empty dashboard after seeding:**
- Re-run `prisma db push` then `bun run db:seed`
- Check Vercel function logs for errors

---

## Quick Reference Commands

```bash
# Local development
bun run dev

# Push schema changes
npx prisma db push

# Regenerate Prisma client
npx prisma generate

# Run seed
bun run db:seed

# View database in Prisma Studio
npx prisma studio
```

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        VERCEL                                │
│  ┌─────────────────┐    ┌─────────────────────────────────┐ │
│  │   Next.js App   │    │      Vercel Postgres            │ │
│  │   (Serverless)  │───▶│   (Managed PostgreSQL)          │ │
│  │                 │    │   - Automatic backups           │ │
│  │   /api/* routes │    │   - Connection pooling          │ │
│  │   Prisma ORM    │    │   - 256MB storage (free)        │ │
│  └─────────────────┘    └─────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## Next Steps After Deployment

1. **Set up monitoring** - Vercel Analytics & Speed Insights
2. **Custom domain** - Add your domain in Settings
3. **Authentication** - Implement proper auth if needed
4. **CI/CD** - Automatic deploys on every push to main

---

## Support

- Vercel Docs: https://vercel.com/docs
- Prisma with Vercel: https://www.prisma.io/docs/guides/deployment/deployment-guides/deploying-to-vercel
- Next.js Docs: https://nextjs.org/docs
