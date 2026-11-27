"use client";

import { ArrowDownRight } from "lucide-react";
import CountUp from "@/components/glass/CountUp";
import LiquidGlassCard from "@/components/glass/LiquidGlassCard";
import { telemetry } from "@/lib/content";

/** Row 1, right: four mini tiles. Each rolls its number in and jumps to its project. */
export default function TelemetryTiles() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-5">
      {telemetry.map((t) => (
        <LiquidGlassCard key={t.id} className="min-h-[170px]">
          <a href={`#${t.id}`} className="group/tile flex h-full min-h-[170px] flex-col rounded-[28px] p-4 outline-none focus-visible:ring-2 focus-visible:ring-blue sm:p-5">
            <span className="flex items-center justify-between gap-2">
              <span className="truncate text-[13px] font-medium text-slate">{t.name}</span>
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/70 text-ink shadow-[inset_0_1px_1px_white] transition-transform duration-300 group-hover/tile:translate-y-0.5 group-hover/tile:rotate-[-45deg]">
                <ArrowDownRight size={14} aria-hidden />
              </span>
            </span>
            <span className="mt-auto pt-6">
              <CountUp stat={t.stat} className="block text-[28px] font-medium leading-none tracking-tight text-ink sm:text-[32px]" />
              <span className="mt-1.5 block text-[13px] text-ink">{t.stat.label}</span>
              <span className="mt-0.5 block truncate text-[12px] text-mute">{t.caption}</span>
            </span>
          </a>
        </LiquidGlassCard>
      ))}
    </div>
  );
}
