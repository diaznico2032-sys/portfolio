import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** One spring for every interaction on the site: stiffness 380, damping 32. Settles fast with a trace of overshoot. */
export const spring = { type: "spring", stiffness: 380, damping: 32 } as const;

/** The same physics, as options for useSpring (rolling numbers, slider thumbs, nav tint). */
export const springValue = { stiffness: 380, damping: 32 } as const;

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
