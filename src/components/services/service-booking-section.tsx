"use client";

import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { useCurrentUser } from "@/hooks/use-auth";
import { BookingForm } from "@/components/bookings/booking-form";

export function ServiceBookingSection({ serviceId }: { serviceId: string }) {
  const { data: user } = useCurrentUser();
  const loginRedirectUrl = `/login?redirect=${encodeURIComponent(`/services/${serviceId}`)}`;

  return (
    <div className="mt-8 border-t pt-6">
      {user?.role === "CUSTOMER" ? (
        <BookingForm serviceId={serviceId} />
      ) : user ? (
        <p className="text-sm text-muted-foreground">
          Only customer accounts can book services.
        </p>
      ) : (
        <>
          <Link
            href={loginRedirectUrl}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <CalendarCheck className="h-4 w-4" />
            Book This Service
          </Link>
          <p className="mt-2 text-xs text-muted-foreground">
            Sign in to schedule your booking and proceed to payment.
          </p>
        </>
      )}
    </div>
  );
}
