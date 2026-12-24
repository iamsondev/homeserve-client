"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import type { PaginationMeta, Role } from "@/types";
import type { AuthUser } from "@/types/auth";
import type { BookingStatus } from "@/types/booking";

export interface AdminDashboardResponse {
  success: boolean;
  data: {
    totalUsers?: number;
    totalServices?: number;
    totalBookings?: number;
    totalRevenue?: number;
    byStatus?: Record<BookingStatus, number>;
  };
}

export interface AdminUsersResponse {
  success: boolean;
  data: AuthUser[];
  meta: PaginationMeta;
}

export interface PaymentRecord {
  id: string;
  bookingId: string;
  customerId: string;
  amount: number | string;
  currency?: string;
  status: string;
  tranId?: string;
  valId?: string | null;
  createdAt: string;
  customer?: { id: string; name: string; email?: string };
  booking?: { id: string; service?: { title: string } };
}

export interface AdminPaymentsResponse {
  success: boolean;
  data: PaymentRecord[];
  meta: PaginationMeta;
}

function buildQs(params: Record<string, string | number | boolean | undefined>): string {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== "") sp.set(k, String(v));
  });
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}

export function useAdminDashboard() {
  return useQuery({
    queryKey: ["dashboard", "admin"],
    queryFn: () => apiFetch<AdminDashboardResponse>("/dashboard/admin"),
  });
}

export function useAdminUsers(params: {
  page?: number;
  limit?: number;
  search?: string;
  role?: Role | "";
}) {
  return useQuery({
    queryKey: ["admin", "users", params],
    queryFn: () =>
      apiFetch<AdminUsersResponse>(`/users${buildQs(params)}`),
  });
}

export function useUpdateUserRole() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, role }: { id: string; role: Role }) =>
      apiFetch<{ success: boolean }>(`/users/${id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "users"] });
      toast.success("User role updated");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Failed to update role");
    },
  });
}

export function useUpdateUserBlockStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isBlocked }: { id: string; isBlocked: boolean }) =>
      apiFetch<{ success: boolean }>(`/users/${id}/block`, {
        method: "PATCH",
        body: JSON.stringify({ isBlocked }),
      }),
    onSuccess: (_, { isBlocked }) => {
      qc.invalidateQueries({ queryKey: ["admin", "users"] });
      toast.success(isBlocked ? "User blocked" : "User unblocked");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Failed to update user status");
    },
  });
}

export function useAdminPayments(params: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  return useQuery({
    queryKey: ["admin", "payments", params],
    queryFn: () =>
      apiFetch<AdminPaymentsResponse>(`/payments${buildQs(params)}`),
  });
}
