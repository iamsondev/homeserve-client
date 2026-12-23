import Link from "next/link";
import { Clock, User } from "lucide-react";
import type { Service } from "@/types/service";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.id}`}
      className="group flex flex-col justify-between rounded-lg border bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
            {service.category}
          </span>
          <span className="text-base font-bold text-foreground">
            ৳{Number(service.price).toLocaleString()}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-1 text-lg font-semibold text-card-foreground group-hover:text-primary">
          {service.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
          {service.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {service.durationMinutes} mins
        </span>
        {service.provider?.name && (
          <span className="flex items-center gap-1 truncate">
            <User className="h-3.5 w-3.5" />
            {service.provider.name}
          </span>
        )}
      </div>
    </Link>
  );
}
