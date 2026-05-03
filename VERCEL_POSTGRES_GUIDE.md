# Vercel Postgres Setup Guide

## Step-by-Step Instructions

### Step 1: Create Vercel Account & Project

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "Add New..." → "Project"
3. Import your GitHub repository (or upload the zip contents to a new repo)

### Step 2: Create Vercel Postgres Database

1. In your Vercel project dashboard, go to **Storage** tab
2. Click **Create Database**
3. Select **Postgres**
4. Choose a database name (e.g., `irctc-catering`)
5. Select a region close to your users
6. Click **Create**

### Step 3: Get Connection String

1. After creation, go to your database dashboard
2. Click on **.env.local** tab
3. You'll see connection strings like:
   ```
   POSTGRES_URL="postgres://..."
   POSTGRES_PRISMA_URL="postgres://..."
   POSTGRES_URL_NON_POOLING="postgres://..."
   ```
4. Copy the `POSTGRES_PRISMA_URL` value (this is optimized for Prisma)

### Step 4: Set Environment Variables

In your Vercel project:

1. Go to **Settings** → **Environment Variables**
2. Add a new variable:
   - **Name**: `DATABASE_URL`
   - **Value**: Paste your `POSTGRES_PRISMA_URL` connection string
3. Click **Save**

The connection string looks like:
```
postgres://default:xxxxxxxx@ep-xxx-region.aws.neon.tech/verceldb?pgbouncer=true&connect_timeout=15
```

### Step 5: Update Prisma Schema for PostgreSQL

The `prisma/schema.prisma` file should have:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

**Important changes from SQLite to PostgreSQL:**
- Provider changed from `sqlite` to `postgresql`
- Added `onDelete: Cascade` to relations for proper foreign key handling

### Step 6: Deploy

1. Push your code to GitHub
2. Vercel will automatically deploy
3. Or click "Deploy" in Vercel dashboard

### Step 7: Run Migrations (IMPORTANT!)

After the first deployment, you need to run Prisma migrations:

**Option A: Using Vercel CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Link your project
vercel link

# Pull environment variables
vercel env pull .env.local

# Run migrations
npx prisma migrate deploy

# Seed the database
npx prisma db seed
```

**Option B: Using Vercel Dashboard**
1. Go to your project → **Settings** → **Functions**
2. Add a build command: `prisma migrate deploy && next build`
3. Redeploy

**Option C: Local Migration Push**
```bash
# Set DATABASE_URL in your local .env
npx prisma db push
npx prisma db seed
```

## Project Files for Vercel Postgres

### `prisma/schema.prisma` (Already Updated)
- Uses `postgresql` provider
- Includes `onDelete: Cascade` for relations
- All models ready for PostgreSQL

### `package.json` Scripts
```json
{
  "scripts": {
    "build:vercel": "prisma generate && prisma migrate deploy && next build",
    "db:migrate:deploy": "prisma migrate deploy",
    "db:seed": "bun prisma/seed.ts"
  }
}
```

### `vercel.json`
```json
{
  "buildCommand": "prisma generate && prisma migrate deploy && next build",
  "installCommand": "bun install"
}
```

## Troubleshooting

### Error: "Column does not exist"
- Run `prisma migrate deploy` or `prisma db push`
- Ensure DATABASE_URL is set correctly

### Error: "Connection refused"
- Check if your database is active in Vercel dashboard
- Verify the connection string is correct
- Ensure you're using the pooled connection URL (with `?pgbouncer=true`)

### Error: "P1001: Can't reach database server"
- Check your region settings
- Ensure the database isn't paused (free tier can auto-pause)

## Quick Reference

| Environment Variable | Value |
|---------------------|-------|
| `DATABASE_URL` | Use `POSTGRES_PRISMA_URL` from Vercel |

| Build Command | `prisma generate && prisma migrate deploy && next build` |
| Output Directory | `.next` |

## Cost (Vercel Postgres)

- **Hobby (Free)**: 256MB storage, 60 hours compute
- **Pro ($20/mo)**: 1GB storage, 100 hours compute
- **Enterprise**: Custom

For production, consider upgrading to Pro for better performance and no cold starts.
