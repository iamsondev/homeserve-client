"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Calendar, CheckCircle2, Loader2, Plus } from "lucide-react";
import { useProviderDashboard } from "@/hooks/use-provider";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";

export default function ProviderDashboardPage() {
  const { data, isLoading, isError, error } = useProviderDashboard();
  const dashboard = data?.data;
  const stats = dashboard?.stats;
  const counts = stats?.bookingCountsByStatus;
  const recentBookings = dashboard?.recentBookings ?? [];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Provider Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your services and incoming customer bookings.
          </p>
        </div>
        <Link
          href="/dashboard/provider/services/new"
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" /> Add Service
        </Link>
      </div>

      {isLoading ? (
        <div className="mt-10 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : isError || !stats ? (
        <div className="mt-8 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {error instanceof Error ? error.message : "Failed to load dashboard."}
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Total Services</span>
                <Briefcase className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-bold">{stats.servicesCount ?? 0}</p>
            </div>
            <div className="rounded-lg border bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Paid / Approved</span>
                <Calendar className="h-4 w-4 text-blue-600" />
              </div>
              <p className="mt-2 text-2xl font-bold">
                {(counts?.PAID ?? 0) + (counts?.APPROVED ?? 0)}
              </p>
            </div>
            <div className="rounded-lg border bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Completed</span>
                <CheckCircle2 className="h-4 w-4 text-green-600" />
              </div>
              <p className="mt-2 text-2xl font-bold">{counts?.COMPLETED ?? 0}</p>
            </div>
            <div className="rounded-lg border bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Verified Earnings</span>
                <Calendar className="h-4 w-4 text-primary" />
              </div>
              <p className="mt-2 text-2xl font-bold">
                ৳{Number(stats.totalVerifiedEarnings ?? 0).toLocaleString()}
              </p>
            </div>
          </div>

          <section className="mt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                Recent Bookings
              </h2>
              <Link
                href="/dashboard/provider/bookings"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {recentBookings.length === 0 ? (
              <div className="mt-4 rounded-lg border bg-card p-8 text-center text-sm text-muted-foreground">
                No bookings received yet.
              </div>
            ) : (
              <div className="mt-4 divide-y rounded-lg border bg-card">
                {recentBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex flex-wrap items-center justify-between gap-4 p-4"
                  >
                    <div>
                      <p className="font-medium text-foreground">
                        {booking.service?.title ?? "Service"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(booking.startAt).toLocaleString()} •{" "}
                        {booking.customer?.name ?? "Customer"}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold">
                        ৳{Number(booking.totalAmount).toLocaleString()}
                      </span>
                      <BookingStatusBadge status={booking.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
