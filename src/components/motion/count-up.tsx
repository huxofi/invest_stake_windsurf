"use client";

import * as React from "react";
import { animate, useInView, useMotionValue } from "framer-motion";

export function CountUp({
  value,
  duration = 1.5,
  format,
}: {
  value: number;
  duration?: number;
  format?: (n: number) => string;
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const mv = useMotionValue(0);
  const [display, setDisplay] = React.useState(() => (format ? format(0) : "0"));

  React.useEffect(() => {
    if (!inView) return;

    const controls = animate(mv, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setDisplay(format ? format(rounded) : rounded.toString());
      },
    });

    return () => controls.stop();
  }, [duration, format, inView, mv, value]);

  return <span ref={ref}>{display}</span>;
}
