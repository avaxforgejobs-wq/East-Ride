# Contributing to East Ride

Thank you for contributing to **East Ride**! Here is everything you need to set up the project locally, follow our conventions, and submit changes.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, React Hook Form + Zod
- **Maps & Routing:** Mapbox GL JS + Mapbox Geocoding & Directions APIs
- **Backend:** Supabase (PostgreSQL, Row Level Security, Auth, Edge Functions)
- **Email OTP:** EmailJS (called server-side from the `send-otp` Edge Function)

## Prerequisites

- Node.js 18+ and `pnpm`
- A Supabase project (URL + anon key)
- A Mapbox public access token

## Local Setup

1. **Clone and install dependencies**
   ```bash
   git clone <repo-url>
   cd East-Ride
   pnpm install
   ```

2. **Configure environment variables**
   Create a `.env` file in the project root with:
   ```env
   VITE_MAPBOX_TOKEN=your_mapbox_public_token
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Run database migrations**
   Apply the SQL files in `backend/migrations/` in order inside your Supabase SQL Editor:
   - `backend/migrations/001_initial_schema.sql`
   - `backend/migrations/002_driver_ride_rls.sql`

4. **Start the development server**
   ```bash
   pnpm dev
   ```

## Useful Scripts

- `pnpm dev` — Start Vite dev server
- `pnpm build` — Type-check (`tsc -b`) and build for production
- `pnpm lint` — Run ESLint across the repository
- `pnpm preview` — Preview the production build locally

## Project Structure

```text
src/
  components/       Shared UI components (e.g. Mapbox Map)
  lib/              Supabase client, auth helpers, geolocation, DB types
  pages/
    signup/         Customer & driver signup + email OTP verification
    driver/         Driver onboarding (documents, verification) & incoming request
    ...             Customer home, plan ride, ride options, fare offer, finding driver
backend/
  migrations/       PostgreSQL schema & RLS policies
  functions/        Edge Function source copies
supabase/
  functions/        Deployed Supabase Edge Functions (send-otp, verify-otp)
```

## Pull Request Guidelines

> **Important:** **Never push directly to `main`.** All changes must go through a Pull Request. Contributors who push directly to `main` will be removed from the repository.

### How to Create a Pull Request

1. **Create a new branch from `main`**
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-feature-name
   ```
   Use a descriptive prefix such as `feat/`, `fix/`, or `docs/`.

2. **Verify your changes locally**
   ```bash
   pnpm build
   pnpm lint
   ```

3. **Commit and push your branch** (never commit secrets, `.env` files, or private API keys)
   ```bash
   git add .
   git commit -m "feat: short description of your change"
   git push -u origin feat/your-feature-name
   ```

4. **Open a Pull Request on GitHub**
   - Go to the repository on GitHub and click **Compare & pull request**.
   - Set the base branch to `main` and the compare branch to your feature branch.
   - Add a clear summary of what changed and how to test it, then submit the PR for review.
