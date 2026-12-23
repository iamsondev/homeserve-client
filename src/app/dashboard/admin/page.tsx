"use client";

import Link from "next/link";
import { Briefcase, Calendar, CreditCard, Loader2, Users } from "lucide-react";
import { useAdminDashboard } from "@/hooks/use-admin";

export default function AdminDashboardPage() {
  const { data, isLoading, isError, error } = useAdminDashboard();
  const stats = data?.data;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Platform-wide statistics and management.
        </p>
      </div>

      {isLoading ? (
        <div className="mt-10 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : isError || !stats ? (
        <div className="mt-8 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {error instanceof Error ? error.message : "Failed to load admin dashboard."}
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/dashboard/admin/users"
            className="rounded-lg border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
          >
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Total Users</span>
              <Users className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold">{stats.totalUsers ?? 0}</p>
          </Link>

          <Link
            href="/dashboard/admin/services"
            className="rounded-lg border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
          >
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Total Services</span>
              <Briefcase className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold">{stats.totalServices ?? 0}</p>
          </Link>

          <Link
            href="/dashboard/admin/bookings"
            className="rounded-lg border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
          >
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Total Bookings</span>
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold">{stats.totalBookings ?? 0}</p>
          </Link>

          <Link
            href="/dashboard/admin/payments"
            className="rounded-lg border bg-card p-5 shadow-sm transition-colors hover:border-primary/40"
          >
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Total Revenue</span>
              <CreditCard className="h-4 w-4 text-green-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">
              ৳{Number(stats.totalRevenue ?? 0).toLocaleString()}
            </p>
          </Link>
        </div>
      )}
    </main>
  );
}
