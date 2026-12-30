"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useId, useState } from "react";
import { cn, spring, springValue } from "@/lib/utils";
import RollingNumber from "./RollingNumber";
import { useReducedMotion } from "@/lib/useReducedMotion";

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
        <label htmlFor={id} className="text-[13px] text-fg-2">
          {label}
        </label>
        <RollingNumber value={value} format={format} className="text-[13px] font-medium text-fg" />
      </div>
      {/* The thumb layer is track-wide and translated, so its box runs past the track's right edge: clip it horizontally
          (with room for the thumb's ring) or it widens the page on phones. */}
      <div className="relative mt-2.5 h-7 [overflow-clip-margin:8px] [overflow-x:clip]">
        <div className="absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 rounded-full bg-track" />
        <div
          className={cn(
            "absolute left-0 top-1/2 h-[5px] w-3 -translate-y-1/2 rounded-l-full",
            tone === "blue" ? "bg-accent" : "bg-fg",
          )}
        />
        <div className="pointer-events-none absolute inset-x-3 top-1/2 h-[5px] -translate-y-1/2">
          <motion.div className={cn("h-full w-full origin-left rounded-r-full", tone === "blue" ? "bg-accent" : "bg-fg")} style={{ scaleX: p }} />
        </div>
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
        <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 peer-focus-visible:[&>span]:ring-4" style={{ x: pos }}>
          <motion.span className="absolute left-0 -ml-3 -mt-3 size-6 rounded-full bg-[#fcfcfd] shadow-[var(--shadow-thumb)] ring-accent/40" animate={{ scale: pressed ? 1.14 : 1 }} transition={spring} />
        </motion.div>
      </div>
    </div>
  );
}
