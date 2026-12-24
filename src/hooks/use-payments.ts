"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import type { PaginationMeta } from "@/types";
import type { PaymentRecord } from "@/hooks/use-admin";

export interface InitiatePaymentResponse {
  success: boolean;
  message?: string;
  data: {
    gatewayUrl?: string;
    url?: string;
    tranId?: string;
  };
}

export interface MyPaymentsResponse {
  success: boolean;
  data: PaymentRecord[];
  meta: PaginationMeta;
}

export function useInitiatePayment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (bookingId: string) =>
      apiFetch<InitiatePaymentResponse>("/payments/initiate", {
        method: "POST",
        body: JSON.stringify({ bookingId }),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["payments", "my"] });
      qc.invalidateQueries({ queryKey: ["bookings", "my"] });
      qc.invalidateQueries({ queryKey: ["dashboard", "customer"] });
      toast.success("Redirecting to payment gateway...");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Payment initiation failed");
    },
  });
}

export function useMyPayments(params: { page?: number; limit?: number } = {}) {
  const sp = new URLSearchParams();
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  const qs = sp.toString();

  return useQuery({
    queryKey: ["payments", "my", params],
    queryFn: () =>
      apiFetch<MyPaymentsResponse>(`/payments/my${qs ? `?${qs}` : ""}`),
  });
}
