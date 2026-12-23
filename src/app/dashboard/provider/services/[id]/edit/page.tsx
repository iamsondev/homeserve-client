"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ServiceForm } from "@/components/services/service-form";
import { useService } from "@/hooks/use-services";
import { useUpdateService } from "@/hooks/use-provider";
import type { ServiceFormValues } from "@/lib/validations/service";

export default function EditProviderServicePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const serviceId = params?.id ?? "";

  const { data, isLoading, isError, error } = useService(serviceId);
  const updateService = useUpdateService();

  const service = data?.data?.service;

  const handleSubmit = (values: ServiceFormValues) => {
    updateService.mutate(
      { id: serviceId, values },
      {
        onSuccess: () => {
          router.push("/dashboard/provider/services");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !service) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/dashboard/provider/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to services
        </Link>
        <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {error instanceof Error ? error.message : "Service not found."}
        </div>
      </main>
    );
  }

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
          Edit Service
        </h1>
        <ServiceForm
          defaultValues={{
            title: service.title,
            description: service.description,
            category: service.category,
            price: Number(service.price),
            durationMinutes: service.durationMinutes,
          }}
          onSubmit={handleSubmit}
          isPending={updateService.isPending}
          error={updateService.error}
          submitLabel="Save Changes"
        />
      </div>
    </main>
  );
}
