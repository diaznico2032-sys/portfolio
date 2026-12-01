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
}: {
  value: number;
  format: (v: number) => string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const mv = useSpring(value, springValue);

  useEffect(() => {
    if (reduce) mv.jump(value);
    else mv.set(value);
  }, [value, reduce, mv]);

  const text = useTransform(mv, format);
  return <motion.span className={cn("tabular-nums", className)}>{text}</motion.span>;
}
