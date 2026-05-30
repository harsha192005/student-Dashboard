import { Skeleton } from "@/components/ui/Skeleton";

const PLACEHOLDER_COUNT = 4;

export function CourseTilesSkeleton() {
  return (
    <>
      {Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
        <div
          key={i}
          className="min-h-[160px] overflow-hidden rounded-2xl border border-white/[0.06] bg-surface-elevated p-5"
          aria-hidden
        >
          <div className="flex items-start justify-between">
            <Skeleton className="h-10 w-10 rounded-xl" />
            <Skeleton className="h-4 w-10" />
          </div>
          <Skeleton className="mt-4 h-5 w-3/4" />
          <Skeleton className="mt-2 h-4 w-1/2" />
          <Skeleton className="mt-8 h-1.5 w-full rounded-full" />
        </div>
      ))}
    </>
  );
}
