import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * One spring for every interaction on the site (STYLE_GUIDE.md §6): stiffness 400, damping 40 (damping ratio 1.0,
 * critically damped). Snappy, and no overshoot, so a rolling number never shows a value past its true one.
 */
export const spring = { type: "spring", stiffness: 400, damping: 40 } as const;

/** The same physics, as options for useSpring (rolling numbers, slider thumbs). */
export const springValue = { stiffness: 400, damping: 40 } as const;

/** Shared-layout indicators (tab pills, active rings): quick, no bounce. */
export const indicator = { type: "spring", duration: 0.25, bounce: 0 } as const;

/** Popover / dropdown tween: 150ms in, 120ms out. */
export const popIn = { duration: 0.15, ease: [0.23, 1, 0.32, 1] } as const;
export const popOut = { duration: 0.12, ease: [0.23, 1, 0.32, 1] } as const;

/** --ease-out from globals.css, for Motion tweens. */
export const easeOut = [0.23, 1, 0.32, 1] as const;

/** Pointer-following values (the Work card sheen, the hero stack parallax). */
export const follow = { stiffness: 400, damping: 40 } as const;
