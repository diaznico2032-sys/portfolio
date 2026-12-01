"use client";

import { useEffect } from "react";

/** Keep a reload from restoring a scroll position underneath the locked introduction. */
export default function IntroScrollReset() {
  useEffect(() => {
    // Reloads are handled before hydration by the root layout, including bookmarked hashes.
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type === "reload") return;
    if (window.location.hash) return;
    const clock = document.documentElement.getAnimations().find(animation =>
      animation instanceof CSSAnimation && animation.animationName === "intro-viewport-lock",
    );
    if (!clock) return;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const top = () => window.scrollTo({ top: 0, behavior: "instant" });
    top();
    window.addEventListener("pageshow", top);
    let restored = false;
    const restore = () => {
      if (restored) return;
      restored = true;
      window.history.scrollRestoration = previous;
      window.removeEventListener("pageshow", top);
    };
    clock.finished.then(restore, restore);
    return restore;
  }, []);
  return null;
}
