# East Ride

A ride-hailing web app built for South East Nigeria. Passengers name their price, drivers accept or counter, and the market finds the right fare. Built with React, TypeScript, Vite, Mapbox GL, and Supabase.

---

## Table of contents

1. [Project overview](#project-overview)
2. [Tech stack](#tech-stack)
3. [Getting started](#getting-started)
4. [Project structure](#project-structure)
5. [User flow](#user-flow)
6. [Fare calculation algorithm](#fare-calculation-algorithm)
7. [City pricing profiles](#city-pricing-profiles)
8. [Environment variables](#environment-variables)
9. [Deployment](#deployment)

---

## Project overview

East Ride connects passengers with car and keke drivers across the five South East Nigerian states: Anambra, Enugu, Imo, Abia, and Ebonyi.

The core mechanic is **fare negotiation**: the app calculates a recommended fare from real road distance and trip duration, the passenger can adjust their offer within allowed bounds, and drivers can accept or counter.

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript 6 |
| Build tool | Vite 8 (Oxc-based) |
| Styling | Tailwind CSS 4 + inline styles |
| Routing | React Router DOM 7 |
| Maps | Mapbox GL JS 3 |
| Directions | Mapbox Directions API v5 |
| Geocoding | Mapbox Geocoding API v5 |
| Backend / Auth | Supabase (planned) |
| Forms | react-hook-form + zod |
| Package manager | pnpm |
| Deployment | Vercel |
| Fonts | Nunito (display/headings) + Inter (body/labels) via Google Fonts |

---

## Getting started

### Prerequisites

- Node.js 18+
- pnpm (`npm install -g pnpm`)
- A [Mapbox account](https://account.mapbox.com) (free tier works)
- A [Supabase project](https://supabase.com) (for auth — optional during development)

### Installation

```bash
git clone https://github.com/your-username/East-Ride.git
cd East-Ride
pnpm install
```

### Environment variables

Create a `.env` file in the project root:

```env
VITE_MAPBOX_TOKEN=pk.your_mapbox_public_token_here
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### Development

```bash
pnpm dev
```

This starts the dev server with `--host` enabled, so you can preview on a second device on the same Wi-Fi using the `Network:` URL printed in the terminal.

### Build

```bash
pnpm build
```

---

## Project structure

```
src/
├── assets/                   Static images
├── components/
│   ├── Map.tsx               Mapbox GL map with location permission modal
│   └── onboarding/
│       ├── OnboardSlide1.tsx Splash / hero slide
│       ├── OnboardSlide2.tsx Book a ride slide (map preview)
│       ├── OnboardSlide3.tsx Offer your fare slide
│       └── OnboardSlide4.tsx Match your ride slide
├── pages/
│   ├── Splash.tsx            Onboarding flow controller (swipe + animation)
│   ├── RoleSelect.tsx        Customer vs Driver selection
│   ├── CustomerHome.tsx      Main home screen with map
│   ├── PlanRide.tsx          Route entry — pickup + destination
│   ├── RideOptions.tsx       Vehicle selection (Car / Keke) with real fares
│   ├── FareOffer.tsx         Fare negotiation with algorithm-driven bounds
│   ├── FindingDriver.tsx     Animated radar + request sent screen
│   └── signup/
│       ├── CustomerSignup.tsx Step 1 — name / email / phone
│       └── VerifyEmail.tsx   Step 2 — OTP code entry
├── utils/
│   └── fare.ts               Fare calculation algorithm
├── index.css                 Global styles, CSS variables, typography
└── main.tsx                  Router and route definitions
```

---

## User flow

```
/ (Splash — onboarding slides)
  → /home (Role selection: Customer / Driver)
    → /signup/customer (Create account — step 1)
      → /signup/customer/verify (Email OTP — step 2)
        → /signup/customer/profile → /dashboard (Home map)
          → /plan-ride (Enter pickup + destination)
            → /ride-options (Choose Car or Keke, see real fares)
              → /fare-offer (Adjust your offer)
                → /finding-driver (Animated radar, cancel option)
```

Onboarding is skipped on repeat visits — completion is stored in `localStorage` under `er_onboarding_done`.

The email from step 1 is persisted to `sessionStorage` under `er_verify_email` so the OTP page survives a page refresh.

---

## Fare calculation algorithm

The algorithm lives in `src/utils/fare.ts`. It runs entirely on the client using real distance and duration from the Mapbox Directions API.

### Formula

```
Recommended fare = baseFare + (distanceKm × ratePerKm) + (durationMin × ratePerMin) + serviceCharge
```

All amounts are in Nigerian Naira (₦), rounded up to the nearest ₦50.

### Default rates

| Component | Amount |
|---|---|
| Base fare | ₦300 |
| Rate per km | ₦150 (varies by city) |
| Rate per minute | ₦10 |
| Service charge | ₦100 |
| Rounding | Nearest ₦50 |

### Minimum fare

The minimum fare a passenger is allowed to offer is the higher of two values:

```
minimumFare = max(operatingFloor, recommendedFare × 0.8)
```

Where:

```
operatingFloor = baseFare + (distanceKm × ₦100)
```

This protects drivers on longer trips where 80% of the recommended fare might not cover fuel and operating costs.

### Vehicle multipliers

| Vehicle | Multiplier |
|---|---|
| Car | 1.0× (full rate) |
| Keke | 0.65× (65% of car rate) |

### Example calculation

For a 10 km, 38-minute car trip in Awka (Anambra):

```
baseFare     = ₦300 × 1.0 × 1.0 = ₦300
distanceCost = 10 × ₦150 × 1.0  = ₦1,500
durationCost = 38 × ₦10 × 1.0   = ₦380
serviceCharge                    = ₦100
─────────────────────────────────────────
raw total                        = ₦2,280
recommendedFare (rounded to ₦50) = ₦2,300

operatingFloor = ₦300 + (10 × ₦100) = ₦1,300
minimumFare    = max(₦1,300, ₦2,300 × 0.8)
               = max(₦1,300, ₦1,840)
               = ₦1,850
```

The passenger can offer anywhere from ₦1,850 upwards. The app rejects offers below the minimum.

---

## City pricing profiles

Each city uses a different rate per km to reflect local transport economics.

| State | Cities | Rate per km | Base multiplier |
|---|---|---|---|
| Anambra | Awka, Onitsha | ₦150 | 1.0× |
| Enugu | Enugu, Nsukka | ₦140 | 1.0× |
| Imo | Owerri | ₦145 | 1.0× |
| Abia | Umuahia, Aba | ₦140 | 0.95× |
| Ebonyi | Abakaliki | ₦135 | 0.9× |

The city is detected automatically from the pickup location text using `detectCityKey()` in `src/utils/fare.ts`. Rates are configurable — update `CITY_PROFILES` to adjust for real-world driver cost data.

---

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `VITE_MAPBOX_TOKEN` | Yes | Mapbox public token (`pk.…`) for map tiles, geocoding, and directions |
| `VITE_SUPABASE_URL` | Planned | Supabase project URL for auth and database |
| `VITE_SUPABASE_ANON_KEY` | Planned | Supabase anon key |

Never commit your `.env` file. It is listed in `.gitignore`.

---

## Deployment

The project deploys to Vercel. The `vercel.json` at the root configures SPA fallback routing:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

Add your environment variables in the Vercel project settings under **Settings → Environment Variables** before deploying.
