import type { PaginationMeta } from "./index";

export interface ServiceProvider {
  id: string;
  name: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number | string;
  durationMinutes: number;
  isActive: boolean;
  imageUrl?: string | null;
  imagePublicId?: string | null;
  providerId: string;
  createdAt: string;
  updatedAt: string;
  provider?: ServiceProvider;
}

export interface ServicesListResponse {
  success: boolean;
  data: Service[];
  meta: PaginationMeta;
}

export interface ServiceDetailResponse {
  success: boolean;
  data: {
    service: Service;
  };
}

export interface ServiceQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sortBy?: "createdAt" | "price" | "title";
  sortOrder?: "asc" | "desc";
}
