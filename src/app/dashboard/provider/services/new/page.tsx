"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ServiceForm } from "@/components/services/service-form";
import { useCreateService } from "@/hooks/use-provider";
import type { ServiceFormValues } from "@/lib/validations/service";

export default function NewProviderServicePage() {
  const router = useRouter();
  const createService = useCreateService();

  const handleSubmit = (values: ServiceFormValues) => {
    createService.mutate(values, {
      onSuccess: () => {
        router.push("/dashboard/provider/services");
      },
    });
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/dashboard/provider/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to services
      </Link>

      <div className="mt-6 rounded-lg border bg-card p-6 shadow-sm sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-card-foreground">
          Create New Service
        </h1>
        <ServiceForm
          onSubmit={handleSubmit}
          isPending={createService.isPending}
          error={createService.error}
          submitLabel="Create Service"
        />
      </div>
    </main>
  );
}
