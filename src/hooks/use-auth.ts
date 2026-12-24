"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiFetch, ApiError } from "@/lib/api";
import type { AuthResponse, LogoutResponse } from "@/types/auth";
import type { LoginFormValues, RegisterFormValues } from "@/lib/validations/auth";

export const AUTH_ME_KEY = ["auth", "me"] as const;

export function useCurrentUser() {
  return useQuery({
    queryKey: AUTH_ME_KEY,
    queryFn: async () => {
      try {
        const res = await apiFetch<AuthResponse>("/auth/me");
        return res.data.user;
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) {
          return null;
        }
        throw err;
      }
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: LoginFormValues) =>
      apiFetch<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(values),
      }),
    onSuccess: (res) => {
      queryClient.setQueryData(AUTH_ME_KEY, res.data.user);
      toast.success("Logged in successfully");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Login failed");
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: RegisterFormValues) => {
      const payload = {
        name: values.name,
        email: values.email,
        password: values.password,
        ...(values.phone ? { phone: values.phone } : {}),
        ...(values.address ? { address: values.address } : {}),
      };
      return apiFetch<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    onSuccess: (res) => {
      queryClient.setQueryData(AUTH_ME_KEY, res.data.user);
      toast.success("Account created successfully");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Registration failed");
    },
  });
}

export function useGoogleLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (idToken: string) =>
      apiFetch<AuthResponse>("/auth/google", {
        method: "POST",
        body: JSON.stringify({ idToken }),
      }),
    onSuccess: (res) => {
      queryClient.setQueryData(AUTH_ME_KEY, res.data.user);
      toast.success("Signed in with Google");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Google login failed");
    },
  });
}

export function useDemoLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (role: "CUSTOMER" | "SERVICE_PROVIDER" | "ADMIN") =>
      apiFetch<AuthResponse>("/auth/demo-login", {
        method: "POST",
        body: JSON.stringify({ role }),
      }),
    onSuccess: (res) => {
      queryClient.setQueryData(AUTH_ME_KEY, res.data.user);
      toast.success("Demo login successful");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Demo login failed");
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiFetch<LogoutResponse>("/auth/logout", {
        method: "POST",
      }),
    onSuccess: () => {
      queryClient.setQueryData(AUTH_ME_KEY, null);
      toast.success("Logged out");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Logout failed");
    },
  });
}

export function useUploadAvatar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append("image", file);
      return apiFetch<AuthResponse>("/users/me/avatar", {
        method: "PATCH",
        body: formData,
      });
    },
    onSuccess: (res) => {
      queryClient.setQueryData(AUTH_ME_KEY, res.data.user);
      toast.success("Profile avatar updated");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Avatar upload failed");
    },
  });
}

export function useRemoveAvatar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiFetch<AuthResponse>("/users/me/avatar", {
        method: "DELETE",
      }),
    onSuccess: (res) => {
      queryClient.setQueryData(AUTH_ME_KEY, res.data.user);
      toast.success("Profile avatar removed");
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Failed to remove avatar");
    },
  });
}
