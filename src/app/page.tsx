import { BentoGrid } from "@/components/bento/BentoGrid";
import { CourseTiles } from "@/components/bento/CourseTiles";
import { CourseTilesSkeleton } from "@/components/bento/CourseTilesSkeleton";
import { ActivityTile } from "@/components/bento/ActivityTile";
import { HeroTile } from "@/components/bento/HeroTile";
import { DashboardShell } from "@/components/layout/DashboardShell";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  return (
    <DashboardShell>
      <BentoGrid
        hero={<HeroTile name="Alex" streak={12} staggerIndex={0} />}
        activity={<ActivityTile staggerIndex={1} />}
        courses={<CourseTiles startIndex={2} />}
        coursesFallback={<CourseTilesSkeleton />}
      />
    </DashboardShell>
  );
}
