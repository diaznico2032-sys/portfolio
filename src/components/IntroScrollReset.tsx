"use client";

import { useEffect } from "react";

/** Keep a reload from restoring a scroll position underneath the locked introduction. */
export default function IntroScrollReset() {
  useEffect(() => {
    // Keep the completed visuals, then retire the filled CSS animation effects.
    const retire = (name: string, target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return;
      if (name === "type-in") target.dataset.typed = "";
      else if (["cc-arrive", "after-intro-enter", "nav-in"].includes(name)
        || (name === "intro-nav-visible" && target.classList.contains("work-entrance"))) target.dataset.arrived = "";
    };
    const ended = (event: AnimationEvent) => retire(event.animationName, event.target);
    document.addEventListener("animationend", ended);
    document.getAnimations().forEach(animation => {
      if (animation instanceof CSSAnimation && animation.playState === "finished") {
        retire(animation.animationName, (animation.effect as KeyframeEffect | null)?.target ?? null);
      }
    });
    return () => document.removeEventListener("animationend", ended);
  }, []);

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
