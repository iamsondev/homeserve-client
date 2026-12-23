export function ServiceCardSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-lg border bg-card p-5 shadow-sm">
      <div>
        <div className="flex items-center justify-between">
          <div className="h-5 w-20 animate-pulse rounded-full bg-muted" />
          <div className="h-5 w-14 animate-pulse rounded bg-muted" />
        </div>
        <div className="mt-3 h-6 w-3/4 animate-pulse rounded bg-muted" />
        <div className="mt-2 h-4 w-full animate-pulse rounded bg-muted" />
        <div className="mt-1 h-4 w-2/3 animate-pulse rounded bg-muted" />
      </div>
      <div className="mt-4 flex items-center justify-between border-t pt-3">
        <div className="h-4 w-16 animate-pulse rounded bg-muted" />
        <div className="h-4 w-24 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
