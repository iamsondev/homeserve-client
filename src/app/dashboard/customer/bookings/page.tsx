"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useMyBookings } from "@/hooks/use-bookings";
import type { BookingStatus } from "@/types/booking";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";

const STATUS_OPTIONS: Array<{ label: string; value: BookingStatus | "" }> = [
  { label: "All Statuses", value: "" },
  { label: "Pending", value: "PENDING" },
  { label: "Paid", value: "PAID" },
  { label: "Approved", value: "APPROVED" },
  { label: "Completed", value: "COMPLETED" },
  { label: "Cancelled", value: "CANCELLED" },
];

export default function CustomerBookingsPage() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<BookingStatus | "">("");

  const { data, isLoading, isError, error } = useMyBookings({
    page,
    limit: 10,
    status: status || undefined,
  });

  const bookings = data?.data ?? [];
  const meta = data?.meta;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            My Bookings
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track your service bookings and payment status.
          </p>
        </div>

        <select
          aria-label="Filter bookings by status"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value as BookingStatus | "");
            setPage(1);
          }}
          className="h-10 rounded-md border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <div className="mt-10 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : isError ? (
        <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {error instanceof Error ? error.message : "Failed to load bookings."}
        </div>
      ) : bookings.length === 0 ? (
        <div className="mt-6 rounded-lg border bg-card p-10 text-center">
          <p className="text-base font-medium text-foreground">No bookings found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore services to schedule your first booking.
          </p>
          <Link
            href="/services"
            className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Browse Services
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 divide-y rounded-lg border bg-card">
            {bookings.map((booking) => (
              <Link
                key={booking.id}
                href={`/dashboard/customer/bookings/${booking.id}`}
                className="flex flex-wrap items-center justify-between gap-4 p-4 transition-colors hover:bg-secondary/40"
              >
                <div>
                  <p className="font-medium text-foreground">
                    {booking.service?.title ?? "Service"}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {new Date(booking.startAt).toLocaleString()} •{" "}
                    {booking.provider?.name ?? "Provider"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">
                    ৳{Number(booking.totalAmount).toLocaleString()}
                  </span>
                  <BookingStatusBadge status={booking.status} />
                </div>
              </Link>
            ))}
          </div>

          {meta && meta.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                disabled={meta.page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-sm font-medium disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <span className="text-sm text-muted-foreground">
                Page {meta.page} of {meta.totalPages}
              </span>
              <button
                type="button"
                disabled={meta.page >= meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-sm font-medium disabled:opacity-50"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
