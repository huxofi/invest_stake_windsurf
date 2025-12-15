"use client";

import * as React from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/cn";

export function SegmentedToggle<T extends string>({
  value,
  onChange,
  options,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: string }>;
  className?: string;
}) {
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );

  return (
    <div
      className={cn(
        "relative inline-grid grid-cols-2 rounded-full border border-black/10 bg-white p-1 shadow-sm",
        className,
      )}
      role="tablist"
      aria-label="Toggle"
    >
      <motion.div
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[color:var(--color-surface-subtle)]"
        animate={{ x: `${activeIndex * 100}%` }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={o.value === value}
          className={cn(
            "relative z-10 h-9 rounded-full px-4 text-sm font-medium transition",
            o.value === value ? "text-slate-900" : "text-slate-500 hover:text-slate-700",
          )}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
