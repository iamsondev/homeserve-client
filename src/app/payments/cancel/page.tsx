"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { AlertCircle } from "lucide-react";

function PaymentCancelContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get("tran_id");
  const qc = useQueryClient();

  useEffect(() => {
    qc.invalidateQueries({ queryKey: ["payments", "my"] });
    qc.invalidateQueries({ queryKey: ["bookings", "my"] });
  }, [qc]);

  return (
    <main className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-lg border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 text-yellow-700">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-card-foreground">
          Payment Cancelled
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          You cancelled the payment. You can retry payment from your booking details.
          {tranId && (
            <>
              {" "}
              Reference: <span className="font-mono">{tranId}</span>.
            </>
          )}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/dashboard/customer/bookings"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Back to Bookings
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function PaymentCancelPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading...</div>}>
      <PaymentCancelContent />
    </Suspense>
  );
}
