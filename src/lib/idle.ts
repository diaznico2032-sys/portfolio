/**
 * Run `fn` once the page has really settled: after `delay` ms, and then only when the browser is idle.
 * (`requestIdleCallback` alone fires almost immediately after load, which defeats the point of "later".)
 * Returns a cancel function for use in effect cleanups.
 */
export function afterSettled(fn: () => void, delay = 6000) {
  let idle = 0;
  let usedIdle = false;
  const timer = window.setTimeout(() => {
    if (typeof window.requestIdleCallback === "function") {
      usedIdle = true;
      idle = window.requestIdleCallback(fn, { timeout: 3000 });
    } else {
      fn();
    }
  }, delay);
  return () => {
    window.clearTimeout(timer);
    if (usedIdle) window.cancelIdleCallback(idle);
  };
}
