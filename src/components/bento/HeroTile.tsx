"use client";

import { Flame } from "lucide-react";
import { BentoTile } from "@/components/bento/BentoTile";

interface HeroTileProps {
  name?: string;
  streak?: number;
  staggerIndex?: number;
}

export function HeroTile({
  name = "Learner",
  streak = 12,
  staggerIndex = 0,
}: HeroTileProps) {
  return (
    <BentoTile
      className="col-span-1 min-h-[200px] md:col-span-2 md:row-span-2 md:min-h-0"
      staggerIndex={staggerIndex}
    >
      <div className="flex h-full flex-col justify-between p-6 md:p-8">
        <div>
          <p className="text-sm font-medium tracking-wide text-white/50">
            Student Dashboard
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Welcome back, {name}
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55">
            Pick up where you left off. Your learning momentum is building —
            keep the streak alive.
          </p>
        </div>
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 backdrop-blur-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500/30 to-rose-500/20">
            <Flame className="h-5 w-5 text-orange-400" aria-hidden />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-white/45">
              Daily streak
            </p>
            <p className="text-lg font-semibold text-white">
              {streak} days
            </p>
          </div>
        </div>
      </div>
    </BentoTile>
  );
}
