"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import type {
  BookingDetailResponse,
  BookingQueryParams,
  BookingsListResponse,
  CustomerDashboardResponse,
} from "@/types/booking";

function buildQuery(params: BookingQueryParams): string {
  const sp = new URLSearchParams();
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  if (params.status) sp.set("status", params.status);
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}

export function useCustomerDashboard() {
  return useQuery({
    queryKey: ["dashboard", "customer"],
    queryFn: () =>
      apiFetch<CustomerDashboardResponse>("/dashboard/customer"),
  });
}

export function useMyBookings(params: BookingQueryParams = {}) {
  return useQuery({
    queryKey: ["bookings", "my", params],
    queryFn: () =>
      apiFetch<BookingsListResponse>(`/bookings/my${buildQuery(params)}`),
  });
}

export function useBooking(id: string) {
  return useQuery({
    queryKey: ["booking", id],
    queryFn: () => apiFetch<BookingDetailResponse>(`/bookings/${id}`),
    enabled: Boolean(id),
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      serviceId: string;
      startAt: string;
      address: string;
      notes?: string;
    }) =>
      apiFetch<BookingDetailResponse>("/bookings", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings", "my"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "customer"] });
      toast.success("Booking created successfully");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Failed to create booking");
    },
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<BookingDetailResponse>(`/bookings/${id}/cancel`, {
        method: "PATCH",
      }),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["booking", id] });
      queryClient.invalidateQueries({ queryKey: ["bookings", "my"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard", "customer"] });
      toast.success("Booking cancelled");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Failed to cancel booking");
    },
  });
}
