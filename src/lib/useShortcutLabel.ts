"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** "⌘K" on Apple devices, "Ctrl K" elsewhere. */
export function useShortcutLabel() {
  const mac = useSyncExternalStore(
    noop,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => true,
  );
  return mac ? "⌘K" : "Ctrl K";
}
