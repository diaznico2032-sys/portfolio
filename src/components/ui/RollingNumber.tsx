"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { cn, springValue } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * A number that springs to its new value, so readouts roll instead of jumping.
 * `format` should be a stable (module-level) function.
 */
export default function RollingNumber({
  value,
  format,
  className,
  delay = 0,
  animate = true,
}: {
  value: number;
  format: (v: number) => string;
  className?: string;
  delay?: number;
  animate?: boolean;
}) {
  const reduce = useReducedMotion();
  const mv = useSpring(value, springValue);

  useEffect(() => {
    const update = () => {
      if (reduce || !animate) mv.jump(value);
      else mv.set(value);
    };
    if (reduce || delay === 0) { update(); return; }
    const timer = window.setTimeout(update, delay);
    return () => window.clearTimeout(timer);
  }, [value, reduce, mv, delay, animate]);

  const text = useTransform(mv, format);
  return <motion.span className={cn("tabular-nums", className)}>{text}</motion.span>;
}
