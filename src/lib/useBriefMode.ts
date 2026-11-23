"use client";

import { useCallback, useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/** Jump to the 60-second brief from anywhere (event handlers, the ⌘K palette). */
export function showBrief() {
  window.location.hash = "brief";
}

/**
 * Brief mode lives in the URL (`/#brief`), so a recruiter can be sent straight to the
 * 60-second version and the browser back button just works.
 *
 * The snapshot is a boolean on purpose. Subscribing to the whole hash would re-render the page on every
 * `#work` / `#narrateiq` change, and re-rendering a not-yet-hydrated lazy section makes React discard its
 * server HTML (see lib/lazyHydrate.ts).
 */
export function useBriefMode() {
  const brief = useSyncExternalStore(
    subscribe,
    () => window.location.hash === "#brief",
    () => false,
  );

  const setBrief = useCallback((on: boolean) => {
    window.location.hash = on ? "brief" : "top";
  }, []);

  return [brief, setBrief] as const;
}
