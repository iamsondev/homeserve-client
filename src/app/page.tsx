import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Paintbrush,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { getPublicServices } from "@/lib/server-services";
import { HeroSearch } from "@/components/home/hero-search";
import { ServiceCard } from "@/components/services/service-card";

export const revalidate = 300;

const CATEGORIES = [
  { name: "Cleaning", icon: Sparkles },
  { name: "Plumbing", icon: Droplets },
  { name: "Electrical", icon: Zap },
  { name: "Appliance Repair", icon: Wrench },
  { name: "Painting", icon: Paintbrush },
];

export default async function HomePage() {
  const response = await getPublicServices(
    { limit: 6, sortBy: "createdAt", sortOrder: "desc" },
    300
  );
  const services = response?.data ?? [];

  return (
    <main>
      <section className="border-b bg-gradient-to-b from-primary/5 to-background py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Trusted Home Services, Booked in Minutes
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Find verified professionals for cleaning, plumbing, electrical work,
            and repairs—all with transparent pricing.
          </p>
          <HeroSearch />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
          Popular Categories
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {CATEGORIES.map(({ name, icon: Icon }) => (
            <Link
              key={name}
              href={`/services?category=${encodeURIComponent(name)}`}
              className="flex flex-col items-center justify-center gap-2 rounded-lg border bg-card p-5 text-center transition-all hover:border-primary/40 hover:shadow-sm"
            >
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-card-foreground">
                {name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
            Featured Services
          </h2>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {!response ? (
          <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
            Unable to load featured services right now. Please try again later.
          </div>
        ) : services.length === 0 ? (
          <div className="mt-6 rounded-lg border bg-card p-8 text-center text-sm text-muted-foreground">
            No services available yet. Check back soon!
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
