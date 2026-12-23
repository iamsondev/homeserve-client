"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import type {
  ServiceDetailResponse,
  ServiceQueryParams,
  ServicesListResponse,
} from "@/types/service";

function buildQueryString(params: ServiceQueryParams): string {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));
  if (params.search) searchParams.set("search", params.search);
  if (params.category) searchParams.set("category", params.category);
  if (params.sortBy) searchParams.set("sortBy", params.sortBy);
  if (params.sortOrder) searchParams.set("sortOrder", params.sortOrder);
  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
}

export function useServices(params: ServiceQueryParams = {}) {
  return useQuery({
    queryKey: ["services", params],
    queryFn: () =>
      apiFetch<ServicesListResponse>(`/services${buildQueryString(params)}`),
  });
}

export function useService(id: string) {
  return useQuery({
    queryKey: ["service", id],
    queryFn: () => apiFetch<ServiceDetailResponse>(`/services/${id}`),
    enabled: Boolean(id),
  });
}
