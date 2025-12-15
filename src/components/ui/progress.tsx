import * as React from "react";

import { cn } from "@/lib/cn";

export function Progress({ value, className }: { value: number; className?: string }) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("h-2 w-full rounded-full bg-black/10", className)}>
      <div
        className="h-2 rounded-full bg-[color:var(--color-brand-teal)]"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
