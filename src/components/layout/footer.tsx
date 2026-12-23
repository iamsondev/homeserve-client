import Link from "next/link";
import { Home } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-secondary/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Home className="h-4 w-4 text-primary" />
          <span>HomeServe</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <Link href="/services" className="hover:text-foreground">
            Services
          </Link>
          <Link href="/login" className="hover:text-foreground">
            Sign In
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} HomeServe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
