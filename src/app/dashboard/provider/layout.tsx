import type { ReactNode } from "react";
import Link from "next/link";
import { AuthGuard } from "@/components/auth/auth-guard";

export default function ProviderDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthGuard allowedRoles={["SERVICE_PROVIDER"]}>
      <div className="border-b bg-secondary/30">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-3 text-sm font-medium sm:px-6 lg:px-8">
          <Link href="/dashboard/provider" className="text-foreground hover:text-primary">
            Overview
          </Link>
          <Link href="/dashboard/provider/services" className="text-muted-foreground hover:text-primary">
            My Services
          </Link>
          <Link href="/dashboard/provider/bookings" className="text-muted-foreground hover:text-primary">
            Bookings
          </Link>
        </div>
      </div>
      {children}
    </AuthGuard>
  );
}
