import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Shared spring presets so every surface moves with the same physics. */
export const springs = {
  snappy: { type: "spring", stiffness: 420, damping: 32, mass: 0.8 },
  soft: { type: "spring", stiffness: 220, damping: 26, mass: 0.9 },
  modal: { type: "spring", stiffness: 340, damping: 30, mass: 0.9 },
} as const;
