import Link from "next/link";
import Image from "next/image";
import { Clock, ImageIcon, User } from "lucide-react";
import { MotionCard } from "@/components/ui/motion-card";
import type { Service } from "@/types/service";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <MotionCard className="h-full">
      <Link
        href={`/services/${service.id}`}
        className="group flex h-full flex-col justify-between overflow-hidden rounded-lg border bg-card shadow-sm transition-shadow hover:border-primary/40 hover:shadow-md"
      >
      <div>
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
          {service.imageUrl ? (
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground/50">
              <ImageIcon className="h-8 w-8" />
            </div>
          )}
        </div>
        <div className="p-5 pb-0">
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
      </div>

      <div className="mt-4 flex items-center justify-between border-t px-5 py-3 text-xs text-muted-foreground">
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
    </MotionCard>
  );
}
