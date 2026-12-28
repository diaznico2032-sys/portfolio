"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PillLink } from "@/components/ui/Pill";
import { onRunning } from "@/lib/content";
import { Block, CaseBody, CaseHeader } from "./parts";

const slides = ["Cover", "Retail diagnosis", "Competitive positioning", "Repositioning strategy", "Campaign concepts", "Commercial targets"];
const arrow = "grid size-10 place-items-center rounded-full border border-hairline transition-colors hover:bg-well";

export default function OnRunningCase() {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);

  function move(step: number) {
    setIndex(i => (i + step + slides.length) % slides.length);
  }

  useEffect(() => {
    function navigate(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, []);

  return (
    <CaseBody>
      <CaseHeader eyebrow={onRunning.eyebrow} title={onRunning.title} intro={onRunning.summary} />
      <Block className="mt-6">
        <div
          className="relative aspect-video touch-pan-y touch-pinch-zoom select-none overflow-hidden rounded-xl bg-well ring-1 ring-hairline"
          onPointerDown={event => {
            event.currentTarget.setPointerCapture(event.pointerId);
            start.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerCancel={() => { start.current = null; }}
          onPointerUp={event => {
            if (!start.current) return;
            const dx = event.clientX - start.current.x;
            const dy = event.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > Math.max(35, Math.abs(dy))) move(dx > 0 ? -1 : 1);
            else if (Math.hypot(dx, dy) < 8) {
              const rect = event.currentTarget.getBoundingClientRect();
              move(event.clientX < rect.left + rect.width / 2 ? -1 : 1);
            }
          }}
        >
          {slides.map((label, i) => (
            <Image key={label} src={`/case-studies/on-running/slide-${i + 1}.webp`} alt={label}
              fill unoptimized draggable={false} loading="eager" aria-hidden={index !== i}
              className={`cursor-pointer object-contain motion-safe:transition-opacity ${index === i ? "opacity-100" : "opacity-0"}`} />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <button className={arrow} aria-label="Previous slide" onClick={() => move(-1)}><ChevronLeft size={18} /></button>
          <div className="flex items-center gap-2">
            <span aria-live="polite" className="font-mono text-xs tabular-nums">{index + 1} / {slides.length}</span>
            <div className="flex">
              {slides.map((label, i) => (
                <button key={label} aria-label={`Slide ${i + 1}: ${label}`} aria-current={index === i}
                  className="grid h-10 w-6 place-items-center" onClick={() => setIndex(i)}>
                  <span className={`size-1.5 rounded-full ${index === i ? "bg-ink" : "bg-ink/25"}`} />
                </button>
              ))}
            </div>
          </div>
          <button className={arrow} aria-label="Next slide" onClick={() => move(1)}><ChevronRight size={18} /></button>
        </div>
        <PillLink className="mt-5" variant="primary" href={onRunning.live.href}>
          {onRunning.live.label} <ArrowUpRight size={16} />
        </PillLink>
        <p className="mt-4 text-[13px] leading-relaxed text-slate">
          Directional hypothesis grounded in public filings, specialty retail trends, and firsthand footwear retail observations. Phase II plan: primary consumer perception survey (n = 100+).
        </p>
      </Block>
    </CaseBody>
  );
}
