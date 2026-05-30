export function MenuCardSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-muted" />
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="h-5 bg-muted rounded w-2/3" />
          <div className="h-5 bg-muted rounded w-16 ml-3" />
        </div>
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-3/4" />
        </div>
        <div className="h-10 bg-muted rounded" />
      </div>
    </div>
  );
}
