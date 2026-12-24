import type { Role } from "./index";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string | null;
  address?: string | null;
  avatarUrl?: string | null;
  isBlocked?: boolean;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data: {
    user: AuthUser;
  };
}

export interface LogoutResponse {
  success: boolean;
  message?: string;
}
