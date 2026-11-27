"use client";

import LiquidGlassCard from "@/components/glass/LiquidGlassCard";
import { useSite } from "@/components/SiteShell";
import { PillButton } from "@/components/ui/Pill";
import { lookingFor } from "@/lib/content";

export default function LookingForTile() {
  const { openContact } = useSite();
  return (
    <LiquidGlassCard as="section" id="availability" aria-labelledby="availability-title" className="scroll-mt-24 lg:col-span-5">
      <div className="flex h-full flex-col p-5 sm:p-8">
        <p className="text-[13px] font-medium text-slate">Availability</p>
        <h2 id="availability-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[40px]">
          Summer 2027
        </h2>
        <ul className="mt-6 space-y-3">
          {lookingFor.roles.map((r) => (
            <li key={r.title}>
              <p className="text-[15px] font-medium text-ink">{r.title}</p>
              <p className="text-[13px] leading-relaxed text-slate">{r.body}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-1.5">
          {lookingFor.details.map((d) => (
            <li key={d} className="rounded-full border border-white/80 bg-white/60 px-3 py-1.5 text-[12.5px] text-ink">
              {d}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <PillButton variant="primary" onClick={() => openContact()}>
            Get in Touch
          </PillButton>
        </div>
      </div>
    </LiquidGlassCard>
  );
}
