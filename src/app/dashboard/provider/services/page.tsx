"use client";

import Link from "next/link";
import { Edit, Loader2, Plus, Power, Trash2 } from "lucide-react";
import {
  useDeleteService,
  useMyServices,
  useUpdateService,
} from "@/hooks/use-provider";

export default function ProviderServicesPage() {
  const { data, isLoading, isError, error } = useMyServices({ limit: 50 });
  const updateService = useUpdateService();
  const deleteService = useDeleteService();

  const services = data?.data ?? [];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            My Services
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create, edit, or deactivate your service offerings.
          </p>
        </div>
        <Link
          href="/dashboard/provider/services/new"
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" /> New Service
        </Link>
      </div>

      {isLoading ? (
        <div className="mt-10 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : isError ? (
        <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {error instanceof Error ? error.message : "Failed to load services."}
        </div>
      ) : services.length === 0 ? (
        <div className="mt-6 rounded-lg border bg-card p-10 text-center">
          <p className="text-base font-medium text-foreground">
            No services created yet
          </p>
          <Link
            href="/dashboard/provider/services/new"
            className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Create Your First Service
          </Link>
        </div>
      ) : (
        <div className="mt-6 divide-y rounded-lg border bg-card">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-wrap items-center justify-between gap-4 p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-foreground">{service.title}</h2>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      service.isActive
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {service.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {service.category} • ৳{Number(service.price).toLocaleString()} •{" "}
                  {service.durationMinutes} mins
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={updateService.isPending}
                  onClick={() =>
                    updateService.mutate({
                      id: service.id,
                      values: { isActive: !service.isActive },
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs font-medium hover:bg-secondary disabled:opacity-50"
                >
                  <Power className="h-3.5 w-3.5" />
                  {service.isActive ? "Deactivate" : "Activate"}
                </button>
                <Link
                  href={`/dashboard/provider/services/${service.id}/edit`}
                  className="inline-flex items-center gap-1 rounded-md border px-3 py-1.5 text-xs font-medium hover:bg-secondary"
                >
                  <Edit className="h-3.5 w-3.5" /> Edit
                </Link>
                <button
                  type="button"
                  disabled={deleteService.isPending}
                  onClick={() => deleteService.mutate(service.id)}
                  className="inline-flex items-center gap-1 rounded-md border border-destructive/40 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
