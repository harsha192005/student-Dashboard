"use client";

import type { Course } from "@/types/course";
import { BentoTile } from "@/components/bento/BentoTile";
import { DynamicIcon } from "@/components/icons/DynamicIcon";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface CourseTileProps {
  course: Course;
  staggerIndex: number;
}

export function CourseTile({ course, staggerIndex }: CourseTileProps) {
  return (
    <BentoTile className="min-h-[160px]" staggerIndex={staggerIndex}>
      <div className="flex h-full flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/[0.08]">
            <DynamicIcon
              name={course.icon_name}
              className="h-5 w-5 text-violet-300"
            />
          </div>
          <span className="text-xs font-medium tabular-nums text-white/45">
            {course.progress}%
          </span>
        </div>
        <h2 className="mt-4 line-clamp-2 text-base font-medium leading-snug text-white">
          {course.title}
        </h2>
        <div className="mt-auto pt-5">
          <ProgressBar value={course.progress} />
        </div>
      </div>
    </BentoTile>
  );
}
