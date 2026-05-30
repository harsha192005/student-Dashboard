"use client";

import { BentoTile } from "@/components/bento/BentoTile";

const WEEKS = 12;
const DAYS = 7;

/** Mock contribution intensity 0–3 for heatmap cells */
const MOCK_ACTIVITY: number[][] = Array.from({ length: WEEKS }, (_, w) =>
  Array.from({ length: DAYS }, (_, d) => {
    const seed = (w * 7 + d) * 17;
    return (seed % 4) as 0 | 1 | 2 | 3;
  }),
);

const INTENSITY_CLASS: Record<number, string> = {
  0: "bg-white/[0.04]",
  1: "bg-violet-500/25",
  2: "bg-violet-500/45",
  3: "bg-cyan-400/55",
};

interface ActivityTileProps {
  staggerIndex?: number;
}

export function ActivityTile({ staggerIndex = 0 }: ActivityTileProps) {
  return (
    <BentoTile
      className="col-span-1 min-h-[200px] md:col-span-2"
      staggerIndex={staggerIndex}
      as="section"
    >
      <div className="flex h-full flex-col p-5 md:p-6">
        <header>
          <h2 className="text-base font-medium text-white">
            Learning activity
          </h2>
          <p className="mt-1 text-xs text-white/45">
            Mock contribution graph — last 12 weeks
          </p>
        </header>
        <div
          className="mt-5 flex flex-1 items-end gap-[3px] overflow-x-auto pb-1"
          role="img"
          aria-label="Weekly learning activity heatmap"
        >
          {MOCK_ACTIVITY.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((level, di) => (
                <div
                  key={`${wi}-${di}`}
                  className={`h-3 w-3 shrink-0 rounded-sm ${INTENSITY_CLASS[level]}`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-end gap-2 text-[10px] text-white/40">
          <span>Less</span>
          {[0, 1, 2, 3].map((level) => (
            <div
              key={level}
              className={`h-2.5 w-2.5 rounded-sm ${INTENSITY_CLASS[level]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </BentoTile>
  );
}
