"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useSite } from "@/components/SiteShell";

/** Opens the same drawer used by the project cards. */
export default function BackgroundCompartment({ labelledBy, className }: { labelledBy: string; className?: string }) {
  const { openCase } = useSite();
  return (
    <div className={className}>
      <button
        type="button"
        aria-labelledby={labelledBy}
        aria-label="About me: experience and life outside class"
        aria-haspopup="dialog"
        onClick={() => openCase("background")}
        className="group relative flex w-full items-center justify-between gap-6 rounded-[24px] border border-black/[0.08] px-6 py-6 text-left shadow-[0_8px_30px_-16px_rgba(0,0,0,0.18)] transition-shadow hover:shadow-[0_12px_34px_-16px_rgba(0,0,0,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:px-8"
      >
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] bg-linear-to-br from-white/80 to-[#e1edfb]/60 shadow-[inset_0_1px_2px_white]" />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/70 bg-linear-to-br from-white/35 via-transparent to-white/10" />
        <span className="relative flex items-center gap-5 sm:gap-7">
          <span className="relative hidden h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#e9edf2] sm:block">
            <Image src="/images/nick-portrait.png" alt="" fill sizes="80px" className="object-cover object-top" />
          </span>
          <span>
          <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-fg-2">JMU ’28 · Marketing &amp; Economics</span>
          <span id={labelledBy} className="block font-display text-xl font-black uppercase tracking-tight sm:text-2xl">About me</span>
          <span className="mt-2 block text-sm text-fg-2">Experience, a few interests, and the person behind the projects.</span>
          </span>
        </span>
        <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/50 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none">
          <ArrowUpRight size={20} aria-hidden />
        </span>
      </button>
    </div>
  );
}
