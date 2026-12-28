"use client";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { useSite } from "@/components/SiteShell";
import { formatStat } from "@/lib/formatStat";
import CollapsingCards, { type CollapsingCard } from "@/components/ui/cue-collapsing-cards-accordion";
import RollingNumber from "@/components/ui/RollingNumber";
import { workCards, type ProjectId } from "@/lib/content";

// RollingNumber needs stable formatters, so they are made once here
const FORMATS = Object.fromEntries(workCards.filter((c) => c.stat).map((c) => [c.id, formatStat(c.stat!)])) as Partial<Record<ProjectId, (v: number) => string>>;

/**
 * The Work section's cards: each project in its colour with what it is, what it does, one number (rolling up each
 * time the card opens), and a button that opens its drawer, where the live widget sits above the write-up. On a
 * wide row the text keeps to the left column and the project's picture (work/art) fills the right.
 */
export default function WorkCards({ art, className }: { art: Record<ProjectId, ReactNode>; className?: string }) {
  const { openCase } = useSite();

  const cards: CollapsingCard[] = workCards.map((c) => ({
    id: c.id,
    wordmark: c.title,
    onOpen: c.id === "onrunning" ? () => openCase(c.id) : undefined,
    color: c.color,
    art: art[c.id],
    content: (open) => (
      <>
        {/* Pinned to the card's top edge, opposite the index (the content box is inset 26px, 20px on phones) */}
        <p className="absolute -top-1 right-0 font-mono text-[10.5px] uppercase leading-none tracking-[0.12em] max-md:left-0 max-md:right-auto max-md:top-2.5">
          {c.caption}
        </p>
        <div className="@min-[1100px]:max-w-[46%]">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em]">{c.type}</p>
          <h3 className="mt-2.5 font-display text-[clamp(36px,3.8cqw,56px)] font-black uppercase leading-[0.92] tracking-[-0.015em]">{c.title}</h3>
          <p className="mt-3 max-w-[42ch] text-[15px] font-medium leading-[1.45]">{c.line}</p>
          <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-4">
            {c.stat && <p className="flex min-w-0 items-baseline gap-2.5">
              <span className="whitespace-nowrap font-display text-[30px] font-black leading-none" style={c.accent ? { color: c.accent } : undefined}>
                <span className="sr-only">{FORMATS[c.id]!(c.stat.to)}</span>
                <span aria-hidden className="relative inline-block">
                  <span className="invisible">{FORMATS[c.id]!(c.stat.to)}</span>
                  <span className="absolute inset-0 [contain:strict]">
                    <RollingNumber value={open ? c.stat.to : 0} format={FORMATS[c.id]!} delay={open ? 580 : 240} animate={open} />
                  </span>
                </span>
              </span>
              <span className="text-[13px] font-medium leading-snug">{c.stat.label}</span>
            </p>}
            <button
              type="button"
              onClick={c.id === "onrunning" ? undefined : () => openCase(c.id)}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-[13.5px] font-semibold text-[var(--cc-color)] transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:bg-white/90 active:scale-[0.97] focus-visible:outline-white"
            >
              {c.id === "onrunning" ? "View audit" : c.id === "reelforge" ? "About the project" : "Try it · Details"} <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden />
            </button>
          </div>
        </div>
      </>
    ),
  }));

  // Tall enough for the pictures, short enough that the headline and every card fit on the first screen
  return <CollapsingCards cards={cards} label="Projects" height="clamp(420px, 100svh - 372px, 600px)" className={className} />;
}
