"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarCheck, Loader2 } from "lucide-react";
import {
  createBookingSchema,
  type CreateBookingFormValues,
} from "@/lib/validations/booking";
import { useCreateBooking } from "@/hooks/use-bookings";

export function BookingForm({ serviceId }: { serviceId: string }) {
  const router = useRouter();
  const createBooking = useCreateBooking();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateBookingFormValues>({
    resolver: zodResolver(createBookingSchema),
  });

  const onSubmit = (values: CreateBookingFormValues) => {
    if (createBooking.isPending) return;
    const isoStartAt = new Date(values.startAt).toISOString();

    createBooking.mutate(
      {
        serviceId,
        startAt: isoStartAt,
        address: values.address,
        ...(values.notes ? { notes: values.notes } : {}),
      },
      {
        onSuccess: (res) => {
          router.push(`/dashboard/customer/bookings/${res.data.booking.id}`);
        },
      }
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">
        Schedule This Service
      </h3>

      {createBooking.error && (
        <div className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {createBooking.error instanceof Error
            ? createBooking.error.message
            : "Could not create booking. Please try again."}
        </div>
      )}

      <div>
        <label htmlFor="startAt" className="block text-sm font-medium text-foreground">
          Preferred Date & Time
        </label>
        <input
          id="startAt"
          type="datetime-local"
          {...register("startAt")}
          className="mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        {errors.startAt && (
          <p className="mt-1 text-xs text-destructive">{errors.startAt.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="address" className="block text-sm font-medium text-foreground">
          Service Address
        </label>
        <input
          id="address"
          type="text"
          {...register("address")}
          placeholder="House, Road, Area, City"
          className="mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        {errors.address && (
          <p className="mt-1 text-xs text-destructive">{errors.address.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-foreground">
          Notes <span className="text-xs text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="notes"
          rows={3}
          {...register("notes")}
          placeholder="Any special instructions for the provider..."
          className="mt-1 w-full rounded-md border bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
        {errors.notes && (
          <p className="mt-1 text-xs text-destructive">{errors.notes.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={createBooking.isPending}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
      >
        {createBooking.isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <CalendarCheck className="h-4 w-4" />
        )}
        Confirm Booking
      </button>
    </form>
  );
}
