"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A slide viewer that gets out of the deck's way: the slide at full width, a thumbnail rail, arrow keys while the
 * viewer has focus (not the whole window), and swipe on touch.
 */
export default function DeckViewer({ slides, base }: { slides: string[]; base: string }) {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const go = (i: number) => setIndex((i + slides.length) % slides.length);

  return (
    <div>
      <div
        role="region"
        aria-roledescription="slide viewer"
        aria-label={`Slide ${index + 1} of ${slides.length}: ${slides[index]}`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
          if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
        }}
        onPointerDown={(e) => { start.current = { x: e.clientX, y: e.clientY }; }}
        onPointerUp={(e) => {
          if (!start.current) return;
          const dx = e.clientX - start.current.x;
          const dy = e.clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > Math.max(40, Math.abs(dy))) go(index + (dx < 0 ? 1 : -1));
        }}
        className="relative aspect-video touch-pan-y select-none overflow-hidden rounded-[14px] bg-[#f3eee6] shadow-[0_30px_80px_-24px_rgb(0_0_0/0.7)] ring-1 ring-white/10"
      >
        {slides.map((label, i) => (
          <Image
            key={label}
            src={`${base}/slide-${i + 1}.webp`}
            alt={`Slide ${i + 1}: ${label}`}
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            priority={i === 0}
            draggable={false}
            aria-hidden={index !== i}
            className={cn("object-contain transition-opacity duration-300 motion-reduce:transition-none", index === i ? "opacity-100" : "opacity-0")}
          />
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)} className="grid size-11 shrink-0 place-items-center rounded-full bg-white/[0.06] text-fg ring-1 ring-line transition-colors hover:bg-white/[0.12]">
          <ChevronLeft size={18} aria-hidden />
        </button>
        <p aria-live="polite" className="min-w-0 flex-1 truncate text-[15px] text-fg-2">
          <span className="font-mono text-[13px] text-fg-3">
            {index + 1} / {slides.length}
          </span>
          {/* The slide's own headline says this; keep it for screen readers only. */}
          <span className="sr-only">{slides[index]}</span>
        </p>
        <button type="button" aria-label="Next slide" onClick={() => go(index + 1)} className="grid size-11 shrink-0 place-items-center rounded-full bg-white/[0.06] text-fg ring-1 ring-line transition-colors hover:bg-white/[0.12]">
          <ChevronRight size={18} aria-hidden />
        </button>
      </div>

      <ol className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {slides.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              aria-label={`Go to slide ${i + 1}: ${label}`}
              aria-current={index === i || undefined}
              onClick={() => setIndex(i)}
              className={cn(
                "relative block aspect-video w-full overflow-hidden rounded-[8px] ring-1 transition-[opacity,box-shadow] duration-200",
                index === i ? "opacity-100 ring-2 ring-accent" : "opacity-55 ring-line hover:opacity-90",
              )}
            >
              <Image src={`${base}/slide-${i + 1}.webp`} alt="" fill sizes="200px" className="object-cover" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
