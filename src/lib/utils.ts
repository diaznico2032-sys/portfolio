import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** One spring for every interaction on the site. Damping 30: settles in about 300ms with a hint of overshoot. */
export const spring = { type: "spring", stiffness: 380, damping: 30, mass: 0.8 } as const;

/** The same physics, as options for useSpring (rolling numbers, scroll smoothing, slider thumbs). */
export const springValue = { stiffness: 380, damping: 30, mass: 0.8 } as const;

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
