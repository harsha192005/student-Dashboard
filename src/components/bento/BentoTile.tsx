"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

const spring = { type: "spring" as const, stiffness: 300, damping: 20 };

interface BentoTileProps {
  children: ReactNode;
  className?: string;
  staggerIndex?: number;
  as?: "article" | "section";
}

export function BentoTile({
  children,
  className,
  staggerIndex = 0,
  as = "article",
}: BentoTileProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = as === "section" ? motion.section : motion.article;

  return (
    <MotionTag
      className={cn(
        "group relative isolate overflow-hidden rounded-2xl border border-white/[0.06] bg-surface-elevated",
        className,
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        ...spring,
        delay: reduceMotion ? 0 : staggerIndex * 0.09,
      }}
      whileHover={
        reduceMotion ? undefined : { scale: 1.015, transition: spring }
      }
      style={{ willChange: "transform, opacity" }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
      >
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-400/10" />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-violet-400/25" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 mesh-gradient opacity-60"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 grain-texture opacity-40"
        aria-hidden
      />
      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  );
}
