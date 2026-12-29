import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * One spring for every interaction on the site: stiffness 300, damping 35 (damping ratio ≈ 1.01, critically damped).
 * No overshoot, so a rolling number never shows a value past its true one.
 */
export const spring = { type: "spring", stiffness: 300, damping: 35 } as const;

/** The same physics, as options for useSpring (rolling numbers, slider thumbs). */
export const springValue = { stiffness: 300, damping: 35 } as const;
