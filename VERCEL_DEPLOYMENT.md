# IRCTC Catering Analytics Dashboard

A comprehensive analytics dashboard for IRCTC catering operations with admin panel for managing routes, trains, vendors, menu items, and stations.

## Features

- **Dashboard Overview**: Key performance indicators, revenue charts, and alerts
- **Value Chain Flow**: Process visualization for catering operations
- **Demand Forecasting**: AI-powered sales predictions
- **Vendor Scorecards**: Performance tracking for vendors
- **A/B Testing**: Experiment management for menu and pricing
- **Route Analytics**: Station and route performance
- **Admin Panel**: Full CRUD operations for all entities

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Database**: Prisma ORM (SQLite for dev, PostgreSQL for production)
- **Charts**: Recharts
- **Animations**: Framer Motion

## Prerequisites

- Node.js 18+ or Bun
- PostgreSQL database (for production)

## Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd irctc-catering-analytics
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database URL:
   ```
   DATABASE_URL="file:./dev.db"
   ```

4. **Initialize the database**
   ```bash
   bun run db:push
   bun run db:seed
   ```

5. **Start the development server**
   ```bash
   bun run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Vercel Deployment

### Step 1: Prepare Your Database

SQLite won't work on Vercel's serverless platform. Choose one of these options:

#### Option A: Vercel Postgres (Recommended)
1. Go to your Vercel project dashboard
2. Navigate to Storage → Create Database → Postgres
3. Copy the connection string

#### Option B: Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Go to Project Settings → Database
3. Copy the connection string

#### Option C: PlanetScale
1. Create a database at [planetscale.com](https://planetscale.com)
2. Get connection details from dashboard

#### Option D: Turso (SQLite-compatible)
1. Create a database at [turso.tech](https://turso.tech)
2. Get connection string and auth token

### Step 2: Update Prisma Schema for PostgreSQL

1. Replace `prisma/schema.prisma` with `prisma/schema.sqlite.prisma` for local development
2. For Vercel, use `prisma/schema.vercel.prisma` content:
   - Change provider to `"postgresql"`
   - The schema is already prepared

3. Or simply rename:
   ```bash
   # For Vercel deployment with PostgreSQL
   cp prisma/schema.sqlite.prisma prisma/schema.prisma
   # Then edit the provider to "postgresql"
   ```

### Step 3: Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Configure Environment Variables**
   Add these environment variables in Vercel dashboard:
   ```
   DATABASE_URL=your_postgres_connection_string
   ```

4. **Deploy**
   - Vercel will automatically detect Next.js
   - Build command: `bun run build:vercel`
   - Output directory: `.next`

### Step 4: Run Migrations (Post-deploy)

After deployment, run migrations:
```bash
vercel env pull .env
npx prisma migrate deploy
```

Or use Vercel's build command with migrations:
```json
{
  "buildCommand": "prisma migrate deploy && next build"
}
```

## Project Structure

```
├── prisma/
│   ├── schema.prisma          # Current schema (SQLite)
│   ├── schema.sqlite.prisma   # SQLite schema backup
│   ├── schema.vercel.prisma   # PostgreSQL schema for Vercel
│   └── seed.ts                # Database seed data
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   └── admin/         # Admin CRUD endpoints
│   │   ├── page.tsx           # Main dashboard
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── admin/             # Admin panel components
│   │   ├── dashboard/         # Dashboard components
│   │   └── ui/                # shadcn/ui components
│   └── lib/
│       ├── db.ts              # Prisma client
│       └── utils.ts           # Utility functions
├── public/                    # Static assets
├── next.config.ts             # Next.js configuration
├── vercel.json                # Vercel configuration
└── package.json               # Dependencies
```

## Admin Panel

Access the Admin Panel from the main dashboard navigation. Features:

- **Routes**: Add, edit, delete train routes
- **Trains**: Manage train information
- **Vendors**: Vendor management with ratings
- **Menu Items**: Food menu with pricing and availability
- **Stations**: Railway station information

### Form Validation

All forms include:
- Required field validation
- Type checking (numbers, emails)
- Error messages for invalid input
- Loading states during submission

## API Endpoints

### Admin Routes
| Endpoint | Methods | Description |
|----------|---------|-------------|
| `/api/admin/routes` | GET, POST, PUT | Route management |
| `/api/admin/trains` | GET, POST, PUT | Train management |
| `/api/admin/vendors` | GET, POST, PUT | Vendor management |
| `/api/admin/menu-items` | GET, POST, PUT | Menu item management |
| `/api/admin/stations` | GET, POST, PUT | Station management |

### Data Routes
| Endpoint | Description |
|----------|-------------|
| `/api/dashboard` | Main dashboard data |
| `/api/forecast` | Sales forecasts |
| `/api/analytics` | Analytics data |
| `/api/routes` | Route statistics |
| `/api/vendors` | Vendor scores |
| `/api/process-chain` | Value chain steps |

## Troubleshooting

### Database Connection Issues
- Verify DATABASE_URL is correct
- For PostgreSQL, ensure SSL is enabled
- Check firewall rules for database access

### Build Failures
- Ensure all dependencies are installed
- Check TypeScript errors: `bun run lint`
- Verify Prisma schema is valid

### Runtime Errors
- Check Vercel function logs
- Verify environment variables are set
- Ensure database migrations have run

## License

MIT License - feel free to use for your projects.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request
