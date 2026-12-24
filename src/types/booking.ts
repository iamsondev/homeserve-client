import type { PaginationMeta } from "./index";

export type BookingStatus =
  | "PENDING"
  | "PAID"
  | "APPROVED"
  | "COMPLETED"
  | "CANCELLED";

export interface Booking {
  id: string;
  serviceId: string;
  customerId: string;
  providerId: string;
  startAt: string;
  endAt: string;
  address: string;
  notes?: string | null;
  totalAmount: number | string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  service?: {
    id: string;
    title: string;
    category?: string;
    durationMinutes?: number;
  };
  provider?: {
    id: string;
    name: string;
  };
  customer?: {
    id: string;
    name: string;
    email?: string;
  };
}

export interface BookingsListResponse {
  success: boolean;
  data: Booking[];
  meta: PaginationMeta;
}

export interface BookingDetailResponse {
  success: boolean;
  data: {
    booking: Booking;
  };
}

export interface CustomerDashboardResponse {
  success: boolean;
  data: {
    stats: {
      totalBookings: number;
      pendingBookings: number;
      completedBookings: number;
      totalPaidAmount: number;
    };
    recentBookings: Booking[];
  };
}

export interface BookingQueryParams {
  page?: number;
  limit?: number;
  status?: BookingStatus;
}
