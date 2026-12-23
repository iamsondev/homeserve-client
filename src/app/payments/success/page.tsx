"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useMyPayments } from "@/hooks/use-payments";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get("tran_id");
  const qc = useQueryClient();

  useEffect(() => {
    qc.invalidateQueries({ queryKey: ["payments", "my"] });
    qc.invalidateQueries({ queryKey: ["bookings", "my"] });
    qc.invalidateQueries({ queryKey: ["dashboard", "customer"] });
  }, [qc]);

  const { data, isLoading } = useMyPayments({ page: 1, limit: 20 });
  const matched = tranId
    ? data?.data?.find((p) => p.tranId === tranId)
    : undefined;

  return (
    <main className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-lg border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-card-foreground">
          Payment Processed
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isLoading ? (
            <span className="inline-flex items-center gap-1.5">
              <Loader2 className="h-4 w-4 animate-spin" /> Verifying status with server...
            </span>
          ) : matched ? (
            <>
              Transaction <span className="font-mono font-medium">{matched.tranId}</span>{" "}
              is currently <strong>{matched.status}</strong> (
              {matched.currency ?? "BDT"} {Number(matched.amount).toLocaleString()}).
            </>
          ) : (
            "Thank you! Check your booking or payment history for the confirmed status."
          )}
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/dashboard/customer/bookings"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            My Bookings
          </Link>
          <Link
            href="/dashboard/customer/payments"
            className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-secondary"
          >
            Payment History
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
