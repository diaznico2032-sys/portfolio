"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny hash router. Case studies live at `/#narrateiq`, `/#brand-impact`, ...
 * so a recruiter can be sent straight to one, and the browser back button closes them.
 */

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  window.addEventListener("popstate", cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("popstate", cb);
  };
};

export function useHash() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );
}

const notify = () => window.dispatchEvent(new HashChangeEvent("hashchange"));

/** Open a hash route without scrolling. Switching between routes replaces the entry instead of stacking. */
export function openHash(hash: string) {
  const url = `${window.location.pathname}${window.location.search}#${hash}`;
  if ((window.history.state as { nd?: boolean } | null)?.nd) window.history.replaceState({ nd: true }, "", url);
  else window.history.pushState({ nd: true }, "", url);
  notify();
}

/** Close the current hash route: step back if we pushed it, otherwise just clear the hash. */
export function closeHash() {
  if ((window.history.state as { nd?: boolean } | null)?.nd) {
    window.history.back();
    return;
  }
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  notify();
}
