"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { cn, indicator } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * A slide viewer that gets out of the deck's way: the slide at full width under a soft spotlight, a recessed
 * thumbnail tray with a sliding active ring, arrow keys while the viewer has focus (not the whole window), and swipe
 * on touch. Slides change with a short directional crossfade (transform + opacity). Only the current slide and its
 * neighbours stay mounted, so six full-size decoded images never sit stacked at once.
 */
export default function DeckViewer({ slides, base }: { slides: string[]; base: string }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const start = useRef<{ x: number; y: number } | null>(null);
  const n = slides.length;

  const go = (i: number) => setIndex((i + n) % n);
  const near = (i: number) => {
    const d = Math.abs(i - index);
    return d <= 1 || d === n - 1;
  };

  return (
    <div>
      <div
        role="region"
        aria-roledescription="slide viewer"
        aria-label={`Slide ${index + 1} of ${n}: ${slides[index]}`}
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
        className="relative aspect-video touch-pan-y select-none overflow-hidden rounded-[16px] bg-[#f3eee6] shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_2px_6px_rgb(0_0_0/0.4),0_40px_100px_-30px_rgb(0_0_0/0.85)]"
      >
        {slides.map((label, i) =>
          near(i) ? (
            <Image
              key={label}
              src={`${base}/slide-${i + 1}.webp`}
              alt={`Slide ${i + 1}: ${label}`}
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              priority={i === 0}
              draggable={false}
              aria-hidden={index !== i}
              className="deck-slide object-contain"
              style={{
                opacity: index === i ? 1 : 0,
                transform: index === i ? "translateX(0)" : `translateX(${i < index ? -2 : 2}%)`,
              }}
            />
          ) : null,
        )}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => go(index - 1)}
          className="press grid size-11 shrink-0 place-items-center rounded-full bg-white/[0.06] text-fg shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),inset_0_1px_0_rgb(255_255_255/0.06)] hover:bg-white/[0.12]"
        >
          <ChevronLeft size={18} aria-hidden />
        </button>
        <p aria-live="polite" className="min-w-0 flex-1 truncate text-[15px] text-fg-2">
          <span className="font-mono text-[13px] text-fg-3">
            {index + 1} / {n}
          </span>
          {/* The slide's own headline says this; keep it for screen readers only. */}
          <span className="sr-only">{slides[index]}</span>
        </p>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => go(index + 1)}
          className="press grid size-11 shrink-0 place-items-center rounded-full bg-white/[0.06] text-fg shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),inset_0_1px_0_rgb(255_255_255/0.06)] hover:bg-white/[0.12]"
        >
          <ChevronRight size={18} aria-hidden />
        </button>
      </div>

      {/* Recessed tray: 20px radius, 8px padding, so the 12px thumbnails nest exactly. */}
      <ol className="well mt-5 grid grid-cols-3 gap-2 rounded-[20px] p-2 sm:grid-cols-6">
        {slides.map((label, i) => (
          <li key={label} className="relative">
            {index === i && (
              <motion.span
                layoutId="deck-active"
                aria-hidden
                transition={reduce ? { duration: 0 } : indicator}
                className="absolute -inset-[3px] rounded-[14px] ring-2 ring-accent"
              />
            )}
            <button
              type="button"
              aria-label={`Go to slide ${i + 1}: ${label}`}
              aria-current={index === i || undefined}
              onClick={() => go(i)}
              className={cn(
                "press relative block aspect-video w-full overflow-hidden rounded-[12px]",
                index === i ? "opacity-100" : "opacity-55 hover:opacity-90",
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
