"use client";

import { motion } from "framer-motion";
import { useId, useState } from "react";
import { stackPills } from "@/lib/content";
import { cn, springs } from "@/lib/utils";

const FILTERS = ["All", "Marketing", "Data", "Stats", "Product"] as const;
type Filter = (typeof FILTERS)[number];

export default function StackStrip() {
  const [filter, setFilter] = useState<Filter>("All");
  const uid = useId();
  const rowA = stackPills.slice(0, 7);
  const rowB = stackPills.slice(7);

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
      <div data-no-open role="radiogroup" aria-label="Filter tools by type" className="flex shrink-0 flex-wrap gap-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="radio"
            aria-checked={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "relative isolate rounded-full px-3 py-1 font-mono text-[11px] transition-colors",
              filter === f ? "text-obsidian" : "text-zinc-500 hover:text-zinc-200",
            )}
          >
            {filter === f && (
              <motion.span
                layoutId={`stack-filter-${uid}`}
                transition={springs.snappy}
                className="absolute inset-0 -z-10 rounded-full bg-zinc-100"
              />
            )}
            {f}
          </button>
        ))}
      </div>

      <div className="marquee-mask group/marquee relative min-w-0 flex-1 space-y-2 overflow-hidden">
        <MarqueeRow items={rowA} filter={filter} />
        <MarqueeRow items={rowB} filter={filter} reverse />
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  filter,
  reverse = false,
}: {
  items: typeof stackPills;
  filter: Filter;
  reverse?: boolean;
}) {
  const loop = [...items, ...items];
  return (
    <div
      className={cn(
        "flex w-max gap-2 group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none",
        reverse ? "animate-marquee-reverse" : "animate-marquee",
      )}
    >
      {loop.map((p, i) => {
        const on = filter === "All" || p.group === filter;
        return (
          <span
            key={`${p.name}-${i}`}
            aria-hidden={i >= items.length}
            className={cn(
              "flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-300",
              on
                ? filter === "All"
                  ? "border-hairline-strong bg-surface-2 text-zinc-200"
                  : "border-gold/40 bg-gold/10 text-gold shadow-[0_0_18px_-6px_rgba(251,191,22,0.6)]"
                : "border-hairline bg-transparent text-zinc-700",
            )}
          >
            <span className={cn("size-1 rounded-full", on ? "bg-gold" : "bg-zinc-700")} />
            {p.name}
          </span>
        );
      })}
    </div>
  );
}
