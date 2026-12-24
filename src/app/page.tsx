import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CreditCard,
  Search,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { getPublicServices } from "@/lib/server-services";
import { HeroSearch } from "@/components/home/hero-search";
import { ServiceCard } from "@/components/services/service-card";

export const revalidate = 300;

const HOW_IT_WORKS = [
  {
    step: "1. Browse Services",
    description:
      "Search and filter available home services by category, price, and duration.",
    icon: Search,
  },
  {
    step: "2. Schedule Booking",
    description:
      "Pick your preferred date, time, and service address in a few clicks.",
    icon: CalendarCheck,
  },
  {
    step: "3. Pay Securely",
    description:
      "Complete payment through SSLCommerz with server-verified confirmation.",
    icon: CreditCard,
  },
];

const WHY_CHOOSE = [
  {
    title: "Transparent Pricing",
    description:
      "Every service displays its exact price and duration upfront before booking.",
  },
  {
    title: "Conflict-Free Scheduling",
    description:
      "Backend availability checks prevent overlapping provider bookings.",
  },
  {
    title: "Server-Verified Payments",
    description:
      "All SSLCommerz transactions are verified server-side before confirmation.",
  },
];

export default async function HomePage() {
  const response = await getPublicServices(
    { limit: 12, sortBy: "createdAt", sortOrder: "desc" },
    300
  );
  const allServices = response?.data ?? [];
  const featuredServices = allServices.slice(0, 6);
  const categories = Array.from(
    new Set(allServices.map((s) => s.category).filter(Boolean))
  ).slice(0, 6);

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-primary/5 to-background py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Trusted Home Services, Booked in Minutes
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Browse verified home services, schedule at your convenience, and pay
            securely online with transparent pricing.
          </p>
          <HeroSearch />
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Browse all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Real Categories from Backend */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
            Browse by Category
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/services?category=${encodeURIComponent(category)}`}
                className="flex flex-col items-center justify-center gap-2 rounded-lg border bg-card p-4 text-center transition-all hover:border-primary/40 hover:shadow-sm"
              >
                <div className="rounded-full bg-primary/10 p-2.5 text-primary">
                  <Tag className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-card-foreground">
                  {category}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Services */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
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
            Unable to load services right now. Please try again later.
          </div>
        ) : featuredServices.length === 0 ? (
          <div className="mt-6 rounded-lg border bg-card p-10 text-center">
            <p className="text-base font-medium text-foreground">
              No services available yet
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              New services will appear here as soon as providers publish them.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </section>

      {/* How HomeServe Works */}
      <section className="border-t bg-secondary/20 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-xl font-semibold text-foreground sm:text-2xl">
            How HomeServe Works
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {HOW_IT_WORKS.map(({ step, description, icon: Icon }) => (
              <div
                key={step}
                className="rounded-lg border bg-card p-6 shadow-sm"
              >
                <div className="inline-flex rounded-lg bg-primary/10 p-2.5 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-card-foreground">
                  {step}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose HomeServe */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2 text-center">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
            Why Choose HomeServe
          </h2>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {WHY_CHOOSE.map((item) => (
            <div key={item.title} className="rounded-lg border bg-card p-6">
              <h3 className="text-base font-semibold text-card-foreground">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t bg-primary/5 py-14">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground">
            Ready to book a service?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Explore available services or create a customer account to get started.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/services"
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Browse Services
            </Link>
            <Link
              href="/register"
              className="rounded-md border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
