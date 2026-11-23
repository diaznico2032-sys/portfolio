"use client";

import { lazy, type ComponentType } from "react";

/**
 * Lazy hydration for below-the-fold sections.
 *
 * The server still renders the full HTML (so the content is there for crawlers and for the first paint),
 * but React defers *hydrating* these sections until the visitor can plausibly use them: the first scroll,
 * tap, keypress or focus, a deep link, or eight seconds of idle time. That keeps the heavy tile grid and the
 * animation library out of the main thread while the hero is loading.
 *
 * Mechanism: on the server the importer resolves immediately (full SSR). In the browser it waits for the gate.
 * React keeps a not-yet-resolved lazy boundary as dehydrated server HTML and replays any click that lands on it
 * once it has hydrated.
 */

let openGate: () => void = () => {};
const gate: Promise<void> | null =
  typeof window === "undefined"
    ? null
    : new Promise<void>((resolve) => {
        openGate = resolve;
      });

let armed = false;

/** Starts listening for the moment to hydrate. Idempotent; call it from a mount effect. */
export function armHydrationGate() {
  if (armed || typeof window === "undefined") return;
  armed = true;

  const targets: [EventTarget, string][] = [
    [window, "pointerdown"],
    [window, "keydown"],
    [window, "touchstart"],
    [window, "scroll"],
    [window, "hashchange"],
    [window, "focusin"],
  ];
  let timer = 0;
  const open = () => {
    for (const [t, e] of targets) t.removeEventListener(e, open);
    window.clearTimeout(timer);
    openGate();
  };

  for (const [t, e] of targets) t.addEventListener(e, open, { passive: true });
  // A deep link (#narrateiq, #work, ...) needs its section right away.
  if (window.location.hash && window.location.hash !== "#top") open();
  // Otherwise hydrate once things have been quiet for a while. Late on purpose: anyone who is going to use the
  // sections scrolls or taps first (which opens the gate immediately), so this only pre-warms for slow readers.
  timer = window.setTimeout(() => {
    const ric = window.requestIdleCallback as ((cb: () => void, o?: { timeout: number }) => number) | undefined;
    if (ric) ric(open, { timeout: 2000 });
    else open();
  }, 8000);
}

export function lazyHydrate<P extends object>(importer: () => Promise<{ default: ComponentType<P> }>) {
  return lazy(() => (gate ? gate.then(importer) : importer()));
}
