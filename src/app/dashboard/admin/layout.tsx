import type { ReactNode } from "react";
import Link from "next/link";
import { AuthGuard } from "@/components/auth/auth-guard";

export default function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthGuard allowedRoles={["ADMIN"]}>
      <div className="border-b bg-secondary/30">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-3 text-sm font-medium sm:px-6 lg:px-8">
          <Link href="/dashboard/admin" className="text-foreground hover:text-primary">
            Overview
          </Link>
          <Link href="/dashboard/admin/users" className="text-muted-foreground hover:text-primary">
            Users
          </Link>
          <Link href="/dashboard/admin/services" className="text-muted-foreground hover:text-primary">
            Services
          </Link>
          <Link href="/dashboard/admin/bookings" className="text-muted-foreground hover:text-primary">
            Bookings
          </Link>
          <Link href="/dashboard/admin/payments" className="text-muted-foreground hover:text-primary">
            Payments
          </Link>
        </div>
      </div>
      {children}
    </AuthGuard>
  );
}
