"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import type {
  Booking,
  BookingDetailResponse,
  BookingQueryParams,
  BookingsListResponse,
  BookingStatus,
} from "@/types/booking";
import type {
  ServiceDetailResponse,
  ServiceQueryParams,
  ServicesListResponse,
} from "@/types/service";
import type { ServiceFormValues } from "@/lib/validations/service";

export interface ProviderDashboardResponse {
  success: boolean;
  data: {
    stats: {
      servicesCount: number;
      bookingCountsByStatus: Record<BookingStatus, number>;
      totalVerifiedEarnings: number;
    };
    recentBookings: Booking[];
  };
}

function buildQs(params: Record<string, string | number | undefined>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== "") sp.set(k, String(v));
  });
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}

export function useProviderDashboard() {
  return useQuery({
    queryKey: ["dashboard", "provider"],
    queryFn: () =>
      apiFetch<ProviderDashboardResponse>("/dashboard/provider"),
  });
}

export function useMyServices(params: ServiceQueryParams = {}) {
  return useQuery({
    queryKey: ["services", "my", params],
    queryFn: () =>
      apiFetch<ServicesListResponse>(
        `/services/my${buildQs(params as Record<string, string | number | undefined>)}`
      ),
  });
}

function triggerServiceRevalidation(serviceId?: string) {
  fetch("/api/revalidate/services", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ serviceId }),
  }).catch(() => {
    // Non-blocking ISR revalidation
  });
}

export function useCreateService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: ServiceFormValues) =>
      apiFetch<ServiceDetailResponse>("/services", {
        method: "POST",
        body: JSON.stringify(values),
      }),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ["services", "my"] });
      qc.invalidateQueries({ queryKey: ["dashboard", "provider"] });
      triggerServiceRevalidation(res?.data?.service?.id);
      toast.success("Service created successfully");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Failed to create service");
    },
  });
}

export function useUpdateService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      values,
    }: {
      id: string;
      values: Partial<ServiceFormValues> & { isActive?: boolean };
    }) =>
      apiFetch<ServiceDetailResponse>(`/services/${id}`, {
        method: "PATCH",
        body: JSON.stringify(values),
      }),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["service", id] });
      qc.invalidateQueries({ queryKey: ["services", "my"] });
      qc.invalidateQueries({ queryKey: ["dashboard", "provider"] });
      triggerServiceRevalidation(id);
      toast.success("Service updated");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Failed to update service");
    },
  });
}

export function useDeleteService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<{ success: boolean; message?: string }>(`/services/${id}`, {
        method: "DELETE",
      }),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ["services", "my"] });
      qc.invalidateQueries({ queryKey: ["dashboard", "provider"] });
      triggerServiceRevalidation(id);
      toast.success("Service deleted");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Failed to delete service");
    },
  });
}

export function useProviderBookings(params: BookingQueryParams = {}) {
  return useQuery({
    queryKey: ["bookings", "provider", params],
    queryFn: () =>
      apiFetch<BookingsListResponse>(
        `/bookings/provider${buildQs(params as Record<string, string | number | undefined>)}`
      ),
  });
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: "APPROVED" | "COMPLETED" | "CANCELLED";
    }) =>
      apiFetch<BookingDetailResponse>(`/bookings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bookings", "provider"] });
      qc.invalidateQueries({ queryKey: ["dashboard", "provider"] });
    },
  });
}

export function useUploadServiceImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, file }: { id: string; file: File }) => {
      const formData = new FormData();
      formData.append("image", file);
      return apiFetch<ServiceDetailResponse>(`/services/${id}/image`, {
        method: "POST",
        body: formData,
      });
    },
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["service", id] });
      qc.invalidateQueries({ queryKey: ["services", "my"] });
      qc.invalidateQueries({ queryKey: ["services"] });
      triggerServiceRevalidation(id);
    },
  });
}

export function useRemoveServiceImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<ServiceDetailResponse>(`/services/${id}/image`, {
        method: "DELETE",
      }),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ["service", id] });
      qc.invalidateQueries({ queryKey: ["services", "my"] });
      qc.invalidateQueries({ queryKey: ["services"] });
      triggerServiceRevalidation(id);
    },
  });
}
