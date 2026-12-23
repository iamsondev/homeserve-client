"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, CreditCard, Loader2, MapPin, User, XCircle } from "lucide-react";
import { useBooking, useCancelBooking } from "@/hooks/use-bookings";
import { useInitiatePayment } from "@/hooks/use-payments";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";

export default function CustomerBookingDetailPage() {
  const params = useParams<{ id: string }>();
  const bookingId = params?.id ?? "";
  const { data, isLoading, isError, error } = useBooking(bookingId);
  const cancelMutation = useCancelBooking();
  const payMutation = useInitiatePayment();

  const booking = data?.data?.booking;

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !booking) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/dashboard/customer/bookings"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to bookings
        </Link>
        <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {error instanceof Error ? error.message : "Booking not found."}
        </div>
      </main>
    );
  }

  const canCancel = booking.status === "PENDING" || booking.status === "PAID";
  const canPay = booking.status === "PENDING";

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/dashboard/customer/bookings"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to bookings
      </Link>

      <div className="mt-6 rounded-lg border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-card-foreground sm:text-2xl">
            {booking.service?.title ?? "Booking Details"}
          </h1>
          <BookingStatusBadge status={booking.status} />
        </div>

        <div className="mt-6 space-y-3 border-t pt-6 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <User className="h-4 w-4" />
            <span>Provider: {booking.provider?.name ?? "N/A"}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              Scheduled: {new Date(booking.startAt).toLocaleString()} –{" "}
              {new Date(booking.endAt).toLocaleTimeString()}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>Address: {booking.address}</span>
          </div>
          {booking.notes && (
            <p className="rounded-md bg-secondary/50 p-3 text-muted-foreground">
              Notes: {booking.notes}
            </p>
          )}
          <div className="pt-2 text-base font-semibold text-foreground">
            Total Amount: ৳{Number(booking.totalAmount).toLocaleString()}
          </div>
        </div>

        {(cancelMutation.error || payMutation.error) && (
          <div className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
            {(cancelMutation.error || payMutation.error) instanceof Error
              ? ((cancelMutation.error || payMutation.error) as Error).message
              : "Action failed."}
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3 border-t pt-6">
          {canPay && (
            <button
              type="button"
              disabled={payMutation.isPending}
              onClick={() => {
                if (payMutation.isPending) return;
                payMutation.mutate(booking.id, {
                  onSuccess: (res) => {
                    const url = res.data.gatewayUrl || res.data.url;
                    if (url) window.location.href = url;
                  },
                });
              }}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {payMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <CreditCard className="h-4 w-4" />
              )}
              Proceed to Payment
            </button>
          )}
          {canCancel && (
            <button
              type="button"
              disabled={cancelMutation.isPending}
              onClick={() => cancelMutation.mutate(booking.id)}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-destructive/40 px-4 text-sm font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50"
            >
              {cancelMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <XCircle className="h-4 w-4" />
              )}
              Cancel Booking
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
