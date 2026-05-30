import { Suspense, type ReactNode } from "react";

interface BentoGridProps {
  hero: ReactNode;
  activity: ReactNode;
  courses: ReactNode;
  coursesFallback: ReactNode;
}

export function BentoGrid({
  hero,
  activity,
  courses,
  coursesFallback,
}: BentoGridProps) {
  return (
    <section
      className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-4 lg:gap-5"
      aria-label="Dashboard overview"
    >
      {hero}
      {activity}
      <Suspense fallback={coursesFallback}>{courses}</Suspense>
    </section>
  );
}
