import { Suspense } from "react";
import { getPublicServices } from "@/lib/server-services";
import { ServicesClient } from "@/components/services/services-client";
import { ServiceCardSkeleton } from "@/components/services/service-card-skeleton";

export const revalidate = 120;

interface ServicesPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    category?: string;
    sortBy?: "createdAt" | "price" | "title";
    sortOrder?: "asc" | "desc";
  }>;
}

export default async function ServicesPage({ searchParams }: ServicesPageProps) {
  const sp = await searchParams;
  const initialData = await getPublicServices(
    {
      page: Number(sp.page) || 1,
      limit: 9,
      search: sp.search || undefined,
      category: sp.category || undefined,
      sortBy: sp.sortBy || "createdAt",
      sortOrder: sp.sortOrder || "desc",
    },
    120
  );

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <ServiceCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      }
    >
      <ServicesClient initialData={initialData} />
    </Suspense>
  );
}
