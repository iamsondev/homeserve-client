"use client";

import { Loader2 } from "lucide-react";
import { useAdminDashboard } from "@/hooks/use-admin";

export default function AdminBookingsPage() {
  const { data, isLoading, isError, error } = useAdminDashboard();
  const byStatus = data?.data?.byStatus;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        Platform Bookings
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Booking status breakdown across the platform.
      </p>

      {isLoading ? (
        <div className="mt-10 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : isError ? (
        <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {error instanceof Error ? error.message : "Failed to load booking stats."}
        </div>
      ) : !byStatus ? (
        <div className="mt-6 rounded-lg border bg-card p-10 text-center text-sm text-muted-foreground">
          No booking data available.
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(byStatus).map(([status, count]) => (
            <div key={status} className="rounded-lg border bg-card p-5 shadow-sm">
              <p className="text-xs font-medium uppercase text-muted-foreground">
                {status}
              </p>
              <p className="mt-2 text-2xl font-bold">{count}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
