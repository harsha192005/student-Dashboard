"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ProgressBarProps {
  value: number;
  className?: string;
}

const spring = { type: "spring" as const, stiffness: 300, damping: 20 };

export function ProgressBar({ value, className }: ProgressBarProps) {
  const reduceMotion = useReducedMotion();
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className={className}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${clamped}% complete`}
    >
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
        <motion.div
          className="h-full origin-left rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
          initial={{ scaleX: reduceMotion ? clamped / 100 : 0 }}
          animate={{ scaleX: clamped / 100 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { ...spring, delay: 0.35 }
          }
          style={{ transformOrigin: "left center" }}
        />
      </div>
    </div>
  );
}
