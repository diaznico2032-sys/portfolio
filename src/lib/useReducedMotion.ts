"use client";

import { useSyncExternalStore } from "react";

let media: MediaQueryList | undefined;
const query = () => media ??= window.matchMedia("(prefers-reduced-motion: reduce)");
const subscribe = (notify: () => void) => {
  const media = query();
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => query().matches, () => false);
}
