"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/cn";

export function Marquee({
  items,
  className,
}: {
  items: Array<{ label: string }>;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className={cn("flex flex-wrap items-center justify-center gap-4", className)}>
        {items.map((i) => (
          <div key={i.label} className="text-sm font-medium text-slate-500">
            {i.label}
          </div>
        ))}
      </div>
    );
  }

  const doubled = [...items, ...items];

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="flex w-max gap-10 py-2"
        animate={{ x: [0, -50 * items.length] }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
      >
        {doubled.map((i, idx) => (
          <div
            key={`${i.label}-${idx}`}
            className="whitespace-nowrap text-sm font-medium text-slate-500"
          >
            {i.label}
          </div>
        ))}
      </motion.div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
}
