"use client";

import * as React from "react";
import { motion, type MotionProps, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/cn";

type RevealProps = MotionProps & {
  className?: string;
  children: React.ReactNode;
};

export function Reveal({ className, children, ...props }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
