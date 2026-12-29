"use client";

import { motion } from "framer-motion";
import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn, indicator } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type SegmentOption<T extends string> = { value: T; label: ReactNode; ariaLabel?: string };

/**
 * Segmented control with a shared-layout pill that slides to the active option (selection only, never hover).
 * Arrow keys move the selection (roving tabindex), like a native segmented control.
 */
export default function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  kind = "radio",
  size = "md",
  stretch = false,
  className,
}: {
  options: SegmentOption<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  /** "tab" for view switchers that control a panel, "radio" for value pickers. */
  kind?: "tab" | "radio";
  size?: "sm" | "md";
  stretch?: boolean;
  className?: string;
}) {
  const layoutId = useId();
  const reduce = useReducedMotion();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const idx = options.findIndex((o) => o.value === value);

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (Math.max(idx, 0) + step + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div
      role={kind === "tab" ? "tablist" : "radiogroup"}
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        "well relative isolate inline-flex max-w-full rounded-full p-1",
        stretch && "flex w-full",
        className,
      )}
    >
      {options.map((o, i) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role={kind === "tab" ? "tab" : "radio"}
            aria-selected={kind === "tab" ? active : undefined}
            aria-checked={kind === "radio" ? active : undefined}
            aria-label={o.ariaLabel}
            tabIndex={active || (idx < 0 && i === 0) ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              "press relative shrink-0 whitespace-nowrap rounded-full font-medium",
              size === "sm" ? "px-2.5 py-1.5 text-[12px] sm:px-3" : "px-4 py-2 text-[13px]",
              stretch && "flex-1",
              active ? "text-fg" : "text-fg-2 hover:text-fg",
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={reduce ? { duration: 0 } : indicator}
                className="absolute inset-0 -z-10 rounded-full bg-[var(--pill)] shadow-[var(--elev-pill)]"
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
