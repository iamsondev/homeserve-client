# HomeServe Client

Frontend application for the **HomeServe** home-services booking platform, built with Next.js App Router, TypeScript, Tailwind CSS, TanStack Query, React Hook Form, and Zod.

## Features

- **Public Marketplace**: Home page, service search, category filtering, sorting, pagination, and service details.
- **Authentication**: Email/password registration and login, Google Sign-In (Google Identity Services), and HttpOnly cookie session management via `/api/v1/auth/me`.
- **Role-Based Dashboards**:
  - **Customer** (`/dashboard/customer`): Overview, booking creation, booking history, cancellation, payment initiation, and payment history.
  - **Service Provider** (`/dashboard/provider`): Overview, service CRUD, and booking lifecycle management (`PAID` → `APPROVED` → `COMPLETED` / `CANCELLED`).
  - **Admin** (`/dashboard/admin`): Platform statistics, user management (role updates, block/unblock), services, bookings, and payment records.
- **SSLCommerz Payments**: Server-initiated checkout redirect and authoritative verification on `/payment/{success,fail,cancel}`.

## Tech Stack

- Next.js 15 (App Router) & React 19
- TypeScript
- Tailwind CSS & Lucide React
- TanStack Query v5
- React Hook Form + Zod

## Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Set:
   - `NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1` (must match your running `homeserve-server` API base URL)
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID=<your-google-oauth-client-id>`
3. **Start the development server**:
   ```bash
   npm run dev
   ```

## Authentication & HttpOnly Cookies

- All API requests use `credentials: "include"` in `src/lib/api.ts` so the browser sends and receives HttpOnly JWT cookies issued by `homeserve-server`.
- JWTs are never stored in `localStorage` or `sessionStorage`.
- `AuthGuard` verifies the session via `GET /api/v1/auth/me` and redirects unauthenticated users to `/login?redirect=...` (validated to allow only safe internal relative paths).

## Google OAuth Setup

1. Create an OAuth 2.0 Client ID in Google Cloud Console.
2. Add your frontend origin (e.g., `http://localhost:3000` and your Vercel domain) to **Authorized JavaScript origins**.
3. Set `NEXT_PUBLIC_GOOGLE_CLIENT_ID` in `.env.local` (and in Vercel environment variables) to match the backend `GOOGLE_CLIENT_ID`.

## Deployment (Vercel)

1. Push `homeserve-client` to GitHub and import the repository in **Vercel**.
2. Set environment variables in Vercel:
   - `NEXT_PUBLIC_API_URL=https://<your-render-server>/api/v1`
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID=<your-google-client-id>`
3. Ensure `CLIENT_URL` on the backend (`homeserve-server`) is set to your deployed Vercel URL so CORS, cookies, and SSLCommerz redirects work properly.
