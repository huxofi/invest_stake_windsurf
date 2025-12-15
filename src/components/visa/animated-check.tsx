"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export function AnimatedCheck({ className }: { className?: string }) {
  const ref = React.useRef<SVGSVGElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();

  return (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M20 6L9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        animate={
          reduceMotion
            ? { pathLength: 1, opacity: 1 }
            : inView
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
        }
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
    </svg>
  );
}
