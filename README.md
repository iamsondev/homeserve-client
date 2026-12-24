# HomeServe Client

Frontend application for the **HomeServe** home-services booking platform. Built with Next.js App Router and TypeScript, it integrates with the HomeServe Express backend for authentication, role-based dashboards (`CUSTOMER`, `SERVICE_PROVIDER`, `ADMIN`), Cloudinary media uploads, and SSLCommerz payments.

## Technology Stack

- **Framework**: Next.js 15 (App Router) & React 19
- **Language**: TypeScript 5
- **Styling & Icons**: Tailwind CSS 3 & Lucide React
- **Data Fetching & Caching**: TanStack Query v5 + Next.js ISR (`fetch` cache tags)
- **Forms & Validation**: React Hook Form + Zod (`@hookform/resolvers`)

## Features

- **Authentication**: Email/password registration and login, Google Sign-In (Google Identity Services), and HttpOnly cookie session management via `/api/v1/auth/me` with `credentials: "include"`.
- **Public Marketplace**: Home page, service search, category filtering, sorting, pagination, and service details.
- **Role-Based Dashboards**:
  - **Customer** (`/dashboard/customer`): Overview, booking creation, booking history, cancellation, SSLCommerz payment initiation, and payment history.
  - **Service Provider** (`/dashboard/provider`): Overview, service CRUD, Cloudinary service image upload/replacement/deletion, and booking lifecycle transitions (`PAID` → `APPROVED` → `COMPLETED` / `CANCELLED`).
  - **Admin** (`/dashboard/admin`): Platform statistics, user management (role updates, block/unblock), services, bookings, and payment records.
- **User Avatar Management** (`/profile`): Upload, preview, replace, and delete profile avatars for `CUSTOMER` and `SERVICE_PROVIDER` accounts.
- **SSLCommerz Payments**: Server-initiated checkout redirect and authoritative verification on `/payment/{success,fail,cancel}` (and `/payments/{success,fail,cancel}`).

## Rendering & Caching (ISR)

Public service pages use Next.js Incremental Static Regeneration (ISR) with cache tags (`services`, `service-<id>`):

- **Home (`/`)**: Revalidates every **300 seconds** (5 minutes).
- **Services Listing (`/services`)**: Revalidates every **120 seconds** (2 minutes).
- **Service Details (`/services/[id]`)**: Revalidates every **120 seconds** (2 minutes) with `dynamicParams = true`.
- **On-Demand Invalidation**: Provider service mutations (`create`, `update`, `delete`, and image upload/removal) trigger `POST /api/revalidate/services`, which verifies `SERVICE_PROVIDER` or `ADMIN` session cookies via `/api/v1/auth/me` before calling `revalidateTag` and `revalidatePath`.
- **Dynamic Routes**: Dashboards, profile, booking, and payment pages are never placed in shared ISR caches.

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

- `NEXT_PUBLIC_API_URL`: Base URL of the `homeserve-server` API including `/api/v1`.
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID`: Google OAuth 2.0 Client ID for Google Sign-In.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Available scripts:
- `npm run dev` — Start development server
- `npm run typecheck` — Run TypeScript compiler check (`tsc --noEmit`)
- `npm run lint` — Run ESLint (`eslint .`)
- `npm run build` — Build for production
- `npm start` — Start production server

## Deployment (Vercel)

1. Import the `homeserve-client` repository in **Vercel** with the root directory set to `.`.
2. Configure environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_API_URL=https://<your-backend-domain>/api/v1`
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID=<your-google-client-id>`
3. In Google Cloud Console, add your Vercel origin (e.g. `https://<your-frontend-domain>`) to **Authorized JavaScript origins**.
4. Ensure `CLIENT_URL` on `homeserve-server` matches your deployed Vercel frontend URL for CORS, HttpOnly cookies, and SSLCommerz redirects.

## Project Structure

```text
src/
├── app/
│   ├── api/revalidate/services/   # Authenticated ISR revalidation route
│   ├── dashboard/                 # Customer, Provider, and Admin dashboards
│   ├── login/ & register/         # Authentication pages
│   ├── payment/ & payments/       # SSLCommerz result pages
│   ├── profile/                   # User avatar management
│   └── services/                  # Public services listing & details
├── components/                    # Reusable UI, layout, auth, and form components
├── hooks/                         # TanStack Query hooks (auth, services, bookings, provider, admin, payments)
├── lib/                           # API client, server-services fetcher, Zod schemas, utils
└── types/                         # TypeScript interfaces
```
