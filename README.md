# Travhelp — India & Worldwide Travel Guide Booking Platform

Travhelp is a full-stack responsive travel guide booking and curated travel gear platform built from scratch with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma + SQLite**, **Travhelp Pay (INR Payment Gateway)**, **Google OAuth 2.0**, and **Jitsi Meet**.

## Implemented Features

1. **Custom Brand Logo & Editorial Home Page (`/`)**:
   - Bespoke SVG Travhelp logo ([`TravhelpLogo`](src/components/TravhelpLogo.tsx))
   - India utility header (`INR ₹`, `IST UTC+5:30`, `+91 22 4890 3100`, `support@travhelp.in`)
   - Editorial Hero (`Find Trusted Travel Guides Worldwide`) with quick State/City + Language search bar
   - Indian States & Union Territories directory, Featured Indian Guides, Regional Languages selector, India Travel Reference (`1363` Tourist Helpline, `112` Emergency), Traveller Reviews, and Curated Gear preview
   - Footer (`© 2025 Travhelp. All rights reserved.`) with Mumbai HQ address and zero public admin links
2. **Database Tables (`prisma/schema.prisma`)**: `User`, `GuideProfile` (with `state`, `languages`, INR `pricing`), `Booking`, `PaymentTransaction`, `Review`, and `AffiliateProduct`.
3. **Traveller & Guide Authentication (`/login`, `/api/auth/*`)**: Email/password signup & login and Google OAuth 2.0. Public login explicitly rejects administrator accounts.
4. **Separate Unlisted Admin Login (`/secure-portal/admin-login`)**: Isolated admin portal requiring Administrator Email, Password, and `ADMIN_PORTAL_KEY` (`TRAVHELP-IND-2025` in `.env`).
5. **Guide Registration (`/guides/register`)**: Select Indian State/UT, City, Languages spoken, Expertise, INR (`₹`) fee, IST slots, and photo upload (`POST /api/upload`).
6. **Explore Guides (`/guides`)**: Filter by Indian State, City, Spoken Language, Expertise, Max Price (`₹`), and keyword.
7. **Own Payment Gateway — Travhelp Pay (`/checkout/[bookingId]`, `/api/gateway/*`)**: Native INR (`₹`) payment gateway supporting **UPI (UPI ID & QR)**, **RuPay / Visa / Mastercard**, **NetBanking**, and **Indian Wallets** with HMAC-SHA256 signed transactions (`THP-...`) and automatic Jitsi Meet call link generation.
8. **User & Guide Dashboard (`/dashboard`)**, **Reviews (`/api/reviews`)**, **Affiliate Shop (`/shop`)**, and **Admin Panel (`/admin`)**.

## Quick Setup

```bash
cd travhelp
npm install
cp .env.example .env
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

## Demo Accounts (Password: `Password123!`)

- **Traveller:** `traveller@travhelp.in`
- **Guide (Jaipur, Rajasthan):** `guide@travhelp.in`
- **Admin (Separate Portal Only at `/secure-portal/admin-login`):** `admin@travhelp.in` + Passkey from `.env` (`ADMIN_PORTAL_KEY`)
