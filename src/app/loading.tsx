import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <Skeleton className="fixed inset-y-0 left-0 hidden w-56 rounded-none md:block" />
      <main className="min-h-screen md:pl-56">
        <div className="mesh-gradient min-h-screen">
          <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
            <section
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
              aria-busy
              aria-label="Loading dashboard"
            >
              <Skeleton className="min-h-[280px] md:col-span-2 md:row-span-2" />
              <Skeleton className="min-h-[200px] md:col-span-2" />
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="min-h-[160px]" />
              ))}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
