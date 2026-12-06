# Travago — Travel Creator Marketplace, Multi-Day Tours & Brand Campaigns

**Travago** is an India-first full-stack travel marketplace and tour booking platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **PostgreSQL + Prisma ORM**, and **Razorpay / Travago Pay**. It connects travellers, vetted travel creators, tour planners, and hospitality brands in one ecosystem.

**Live Deployment:** [https://travago-tau.vercel.app](https://travago-tau.vercel.app)

---

## Key Features

- **Editorial Discovery & India Map Explorer (`/`)**
  - Dynamic hero slider, curated top destinations, interactive SVG India state explorer (`@svg-maps/india`), and **EN / हिन्दी** bilingual language toggle.
- **Multi-Day Trips & Yatras (`/trips`, `/trips/[id]`, `/trip-checkout/[bookingId]`, `/bookings/ticket/[bookingId]`)**
  - Browse multi-day Himalayan, Spiti, Meghalaya, and heritage itineraries with day-by-day plans, coupon validation, checkout flow, and digital booking tickets.
- **Creator Marketplace (`/creators`, `/creators/[slug]`, `/marketplace/bookings`, `/marketplace/messages`)**
  - Discover photographers, 4K drone videographers, and reel creators across India; book creator packages with escrow checkout, message creators, and submit verified reviews.
- **Brand Campaigns (`/campaigns`, `/campaigns/[id]`)**
  - Brands and hotels publish paid collaborations; creators can browse briefs and apply directly.
- **Curated Travel Gear Shop (`/shop`)**
  - Browse travel backpacks, trekking shoes, power banks, headphones, and packing essentials with affiliate links.
- **Role-Based Dashboards & Partner Portals**
  - **Traveller:** `/dashboard` & `/profile` (profile management, mobile verification, bookings)
  - **Creator:** `/creator/register` & `/creator/dashboard`
  - **Business / Brand:** `/business/register` & `/business/dashboard`
  - **Trip Planner:** `/join/planner` & `/planner/dashboard`
  - **Identity Verification:** `/verify`
- **Serverless Media Uploads (`/api/upload`, `/api/uploads/[id]`)**
  - Supports **Vercel Blob** (`BLOB_READ_WRITE_TOKEN`) with automatic fallback to **PostgreSQL binary storage** (`UploadedAsset`, up to 4 MB per image).
- **Isolated Admin Operations Console (`/secure-portal/admin-login`, `/ops-central-9824`)**
  - Dedicated operations node to manage users, document verifications, creators, businesses, partner applications, trip packages, campaigns, hero slides, coupons, bookings, and platform settings (including **Public Maintenance Mode**).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework & Runtime** | Next.js `15.3.3` (App Router), React `19.1.0`, Node.js |
| **Language** | TypeScript `5.8.3` |
| **Styling & UI** | Tailwind CSS `3.4.17`, PostCSS `8.5.4`, Autoprefixer `10.4.21`, Lucide React `0.511.0` |
| **Typography & Maps** | `Plus Jakarta Sans` & `Outfit` (`next/font/google`), `@svg-maps/india` `2.0.0`, PWA (`manifest.json`) |
| **Database & ORM** | PostgreSQL (Neon Serverless) + Prisma ORM `6.19.0` (`@prisma/client`) |
| **Authentication & Security** | `jose` `6.0.11` (HTTP-only JWT session cookie `travago_session`), `bcryptjs` `3.0.2`, Optional Google OAuth, `crypto.timingSafeEqual` admin passkey check |
| **Payments** | Razorpay (`razorpay` `2.9.8`), Travago Pay escrow checkout (`stripe` `18.1.1` also available in dependencies) |
| **File Storage** | Vercel Blob (optional) + PostgreSQL `UploadedAsset` fallback |
| **Deployment** | Vercel Serverless (`vercel.json`) + GitHub (`Ritesh0712/travago`) |

---

## Login & Admin Credentials

> **Security Note:** Change the seeded default passwords immediately after your first production deployment, and keep a strong `ADMIN_PORTAL_KEY` in your Vercel Environment Variables.

### 1. Public User Login (`/login`)

Public login requires a **10-digit Mobile Number** and **Password**. Admin accounts are blocked from logging in through `/login`.

- **Seeded Public Accounts** (created by `npm run db:seed`, Password: `Password123!`):
  - **Traveller:** `traveller@travago.in` *(Rohan Verma)*
  - **Traveller 2:** `ananya@travago.in` *(Ananya Iyer)*
  - **Trip Planner:** `planner@travago.in` *(Rahul Bisht)*

> **Tip for seeded accounts without a pre-linked mobile number:** On `/login`, click **"Email account without linked mobile?"**, enter the seeded email (e.g. `traveller@travago.in`), enter any 10-digit mobile number you want to bind to that demo account, and enter `Password123!`. On first login, the mobile number is saved to that account.

*(Optional showcase script `node prisma/seed-demo.mjs` also adds demo accounts such as `karthik@travago.in`, `desertplanner@travago.in`, and seeded creators with password `Password123!`.)*

### 2. Admin Console Login (`/secure-portal/admin-login` or `/ops-central-9824`)

The Admin Console uses a separate 3-field authentication gate:

| Field | Seeded / Default Value |
| :--- | :--- |
| **Administrator Email** | `admin@travago.in` |
| **Master Security Password** | `Password123!` *(change from Admin → Security tab after first login)* |
| **Admin Portal Passkey** | Your `ADMIN_PORTAL_KEY` environment variable *(defaults to `TRAVAGO-IND-2025` only if unset)* |

---

## Local Setup

### Prerequisites
- Node.js `18+` (recommended `20+`)
- A **PostgreSQL** database URL (e.g. [Neon](https://neon.tech), Supabase, or local Postgres)

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/Ritesh0712/travago.git
cd travago

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env
# Edit .env and add your PostgreSQL DATABASE_URL, secrets, and Razorpay keys

# 4. Generate Prisma Client, push schema, and seed data
npx prisma generate
npx prisma db push
npm run db:seed

# 5. Start development server
npm run dev
```

Open `http://localhost:3000`.

---

## Environment Variables

See [`.env.example`](.env.example) for the complete template:

- **Required:** `DATABASE_URL`, `NEXT_PUBLIC_APP_URL`, `AUTH_SECRET`, `ADMIN_PORTAL_KEY`, `PAYMENT_GATEWAY_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`
- **Optional:** `BLOB_READ_WRITE_TOKEN` (Vercel Blob storage), `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (Google OAuth)

---

## Vercel Deployment

The repository includes [`vercel.json`](vercel.json) (`npx prisma generate && npm run build`) for zero-config Vercel builds:

1. Push the repository to GitHub.
2. Create a PostgreSQL database (such as Neon) and run `npx prisma db push` + `npm run db:seed` against its `DATABASE_URL`.
3. Import the repo into **Vercel**, configure the Environment Variables from `.env.example` (set `NEXT_PUBLIC_*` variables as **Config**, and secrets/keys as **Secret**).
4. Deploy and update `NEXT_PUBLIC_APP_URL` to your assigned Vercel domain, then redeploy.
