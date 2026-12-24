import Link from "next/link";
import { Home } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-base font-bold text-foreground"
            >
              <Home className="h-5 w-5 text-primary" />
              <span>HomeServe</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Book trusted home services with transparent pricing, verified
              service workflows, and secure online payments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary">
                  Browse Services
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-primary">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-primary">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">Customers</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/dashboard/customer" className="hover:text-primary">
                  Customer Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/customer/bookings"
                  className="hover:text-primary"
                >
                  My Bookings
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/customer/payments"
                  className="hover:text-primary"
                >
                  My Payments
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-primary">
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Provider Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Service Providers
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/dashboard/provider" className="hover:text-primary">
                  Provider Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/provider/services"
                  className="hover:text-primary"
                >
                  Manage Services
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/provider/bookings"
                  className="hover:text-primary"
                >
                  Booking Management
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} HomeServe. All rights reserved.</p>
          <p>Home Services Booking Platform</p>
        </div>
      </div>
    </footer>
  );
}
