"use client";

import { useInView } from "framer-motion";
import { useMemo, useRef } from "react";
import RollingNumber from "@/components/ui/RollingNumber";
import type { Stat } from "@/lib/content";

export function formatStat({ decimals = 0, prefix = "", suffix = "" }: Pick<Stat, "decimals" | "prefix" | "suffix">) {
  return (v: number) =>
    `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
}

/** Rolls from 0 to the stat's value the first time it scrolls into view. */
export default function CountUp({ stat, className }: { stat: Stat; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-40px 0px" });
  // RollingNumber needs a stable formatter; the stat's shape never changes for a given tile.
  const format = useMemo(
    () => formatStat({ decimals: stat.decimals, prefix: stat.prefix, suffix: stat.suffix }),
    [stat.decimals, stat.prefix, stat.suffix],
  );
  return (
    <span ref={ref}>
      <span className="sr-only">{format(stat.to)}</span>
      <span aria-hidden>
        <RollingNumber value={seen ? stat.to : 0} format={format} className={className} />
      </span>
    </span>
  );
}
