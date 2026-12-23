import type { ReactNode } from "react";
import { AuthGuard } from "@/components/auth/auth-guard";

export default function CustomerDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <AuthGuard allowedRoles={["CUSTOMER"]}>{children}</AuthGuard>;
}
