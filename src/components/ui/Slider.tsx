"use client";

import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useId, useState } from "react";
import { cn, spring, springValue } from "@/lib/utils";
import RollingNumber from "./RollingNumber";

/**
 * A native range input stretched over a custom track. The input handles pointer, keyboard and screen readers;
 * the visible fill and thumb follow it on a spring.
 */
export default function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  valueText,
  tone = "blue",
  className,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
  /** Spoken value, e.g. "54 percent". Defaults to the formatted value. */
  valueText?: string;
  tone?: "blue" | "ink";
  className?: string;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  const [pressed, setPressed] = useState(false);
  const pct = (value - min) / (max - min);
  const p = useSpring(pct, springValue);

  useEffect(() => {
    if (reduce) p.jump(pct);
    else p.set(pct);
  }, [pct, reduce, p]);

  // The native thumb's centre runs from 12px to (width - 12px); mirror that so the visual thumb sits under it.
  const pos = useTransform(p, (v) => `calc(12px + ${v} * (100% - 24px))`);

  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[13px] text-slate">
          {label}
        </label>
        <RollingNumber value={value} format={format} className="text-[13px] font-medium text-ink" />
      </div>
      <div className="relative mt-2.5 h-7">
        <div className="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 rounded-full bg-black/[0.08]" />
        <motion.div
          className={cn(
            "absolute left-0 top-1/2 h-[5px] -translate-y-1/2 rounded-full",
            tone === "blue" ? "bg-blue" : "bg-ink",
          )}
          style={{ width: pos }}
        />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={valueText ?? format(value)}
          onChange={(e) => onChange(Number(e.target.value))}
          onPointerDown={() => setPressed(true)}
          onPointerUp={() => setPressed(false)}
          onPointerCancel={() => setPressed(false)}
          onBlur={() => setPressed(false)}
          className="range-input peer absolute inset-0 h-full w-full touch-none"
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-1/2 -ml-3 -mt-3 size-6 rounded-full bg-white shadow-[var(--shadow-thumb)] ring-blue/40 peer-focus-visible:ring-4"
          style={{ left: pos }}
          animate={{ scale: pressed ? 1.14 : 1 }}
          transition={spring}
        />
      </div>
    </div>
  );
}
