"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CalendarCheck, Clock, Tag, User } from "lucide-react";
import { useService } from "@/hooks/use-services";
import { useCurrentUser } from "@/hooks/use-auth";
import { BookingForm } from "@/components/bookings/booking-form";

export default function ServiceDetailPage() {
  const params = useParams<{ id: string }>();
  const serviceId = params?.id ?? "";
  const { data, isLoading, isError, error } = useService(serviceId);
  const { data: user } = useCurrentUser();

  const service = data?.data?.service;

  if (isLoading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-5 w-32 animate-pulse rounded bg-muted" />
        <div className="mt-6 rounded-lg border bg-card p-6 sm:p-8">
          <div className="h-6 w-24 animate-pulse rounded-full bg-muted" />
          <div className="mt-4 h-8 w-2/3 animate-pulse rounded bg-muted" />
          <div className="mt-6 h-24 w-full animate-pulse rounded bg-muted" />
          <div className="mt-8 h-11 w-48 animate-pulse rounded-md bg-muted" />
        </div>
      </main>
    );
  }

  if (isError || !service) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to services
        </Link>
        <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-8 text-center">
          <h1 className="text-lg font-semibold text-destructive">
            Service not found
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : "The requested service could not be loaded."}
          </p>
        </div>
      </main>
    );
  }

  const loginRedirectUrl = `/login?redirect=${encodeURIComponent(`/services/${service.id}`)}`;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to services
      </Link>

      <div className="mt-6 rounded-lg border bg-card p-6 shadow-sm sm:p-8">
        {service.imageUrl && (
          <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-lg bg-muted">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Tag className="h-3.5 w-3.5" />
            {service.category}
          </span>
          <span className="text-2xl font-bold text-foreground">
            ৳{Number(service.price).toLocaleString()}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-card-foreground sm:text-3xl">
          {service.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            Duration: {service.durationMinutes} minutes
          </span>
          {service.provider?.name && (
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              Provider: {service.provider.name}
            </span>
          )}
        </div>

        <div className="mt-6 border-t pt-6">
          <h2 className="text-base font-semibold text-foreground">
            Service Description
          </h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground sm:text-base">
            {service.description}
          </p>
        </div>

        <div className="mt-8 border-t pt-6">
          {user?.role === "CUSTOMER" ? (
            <BookingForm serviceId={service.id} />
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
      </div>
    </main>
  );
}
