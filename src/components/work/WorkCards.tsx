"use client";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { useSite } from "@/components/SiteShell";
import { formatStat } from "@/components/ui/CountUp";
import CollapsingCards, { type CollapsingCard } from "@/components/ui/cue-collapsing-cards-accordion";
import RollingNumber from "@/components/ui/RollingNumber";
import { workCards, type ProjectId } from "@/lib/content";

// RollingNumber needs stable formatters, so they are made once here
const FORMATS = Object.fromEntries(workCards.map((c) => [c.id, formatStat(c.stat)])) as Record<ProjectId, (v: number) => string>;

/**
 * The Work section's cards: each project in its colour, its name, one line, one number (rolling up each time the
 * card opens), and a button that opens its drawer, where the live widget sits above the case study.
 */
export default function WorkCards({ art, className }: { art: Record<ProjectId, ReactNode>; className?: string }) {
  const { openCase } = useSite();

  const cards: CollapsingCard[] = workCards.map((c) => ({
    id: c.id,
    wordmark: c.title,
    color: c.color,
    art: art[c.id],
    content: (open) => (
      <>
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em]">{c.kicker}</p>
        <h3 className="mt-2.5 font-display text-[clamp(40px,5.6cqw,84px)] font-black uppercase leading-[0.8] tracking-[0.02em]">{c.title}</h3>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <p className="flex min-w-0 items-baseline gap-2.5">
            <span className="whitespace-nowrap font-display text-[30px] font-black leading-none sm:text-[34px]" style={c.accent ? { color: c.accent } : undefined}>
              <span className="sr-only">{FORMATS[c.id](c.stat.to)}</span>
              <span aria-hidden>
                <RollingNumber value={open ? c.stat.to : 0} format={FORMATS[c.id]} />
              </span>
            </span>
            <span className="text-[13px] font-medium leading-snug">{c.stat.label}</span>
          </p>
          <button
            type="button"
            onClick={() => openCase(c.id)}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-[13.5px] font-semibold text-[var(--cc-color)] transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:bg-white/90 active:scale-[0.97] focus-visible:outline-white"
          >
            Try it · Case study <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden />
          </button>
        </div>
      </>
    ),
  }));

  // Tall enough for the art, short enough that the headline and every card fit on the first screen
  return <CollapsingCards cards={cards} label="Projects" height="clamp(420px, 100svh - 372px, 600px)" className={className} />;
}
