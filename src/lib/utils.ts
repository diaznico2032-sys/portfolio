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

/** Shared-layout indicators (tab pills, active rings): quick, no bounce. */
export const indicator = { type: "spring", duration: 0.35, bounce: 0 } as const;

/** --ease-out from globals.css, for Motion tweens. */
export const easeOut = [0.23, 1, 0.32, 1] as const;

/** Pointer-following values (the Work card sheen, the hero stack parallax). */
export const follow = { stiffness: 400, damping: 40 } as const;
