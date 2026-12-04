"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useSite } from "@/components/SiteShell";

/** Opens the same drawer used by the project cards. */
export default function BackgroundCompartment({ labelledBy, className }: { labelledBy: string; className?: string }) {
  const { openCase } = useSite();
  const cardRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<HTMLSpanElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    let animations: Animation[] = [];
    let played = false;
    let inView = false;
    const react = () => {
      if (played || !inView) return;
      cancelAnimationFrame(frame);
      animations.forEach(animation => animation.cancel());
      const started = performance.now();
      let lastY = window.scrollY;
      let stableFrames = 0;
      const settle = (now: number) => {
        const y = window.scrollY;
        stableFrames = Math.abs(y - lastY) < 0.5 ? stableFrames + 1 : 0;
        lastY = y;
        if ((now - started < 180 || stableFrames < 5) && now - started < 2200) {
          frame = requestAnimationFrame(settle);
          return;
        }
        const card = cardRef.current;
        const rim = rimRef.current;
        const ripple = rippleRef.current;
        if (!card || !rim || !ripple || played) return;
        const bounds = card.getBoundingClientRect();
        if (!inView || bounds.bottom <= 0 || bounds.top >= window.innerHeight || getComputedStyle(card).visibility !== "visible") return;
        played = true;
        observer.disconnect();
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        // One elastic glass response on first arrival, with a neutral expanding rim.
        animations = [rim.animate(
          [{ opacity: 0 }, { opacity: 1, offset: 0.28 }, { opacity: 0 }],
          { duration: reduced ? 650 : 1050, easing: "ease-out" },
        )];
        if (!reduced) animations.push(card.animate(
          [
            { transform: "translateY(0) scale(1)" },
            { transform: "translateY(-3px) scale(1.012, 0.982)", offset: 0.28 },
            { transform: "translateY(-1px) scale(0.997, 1.012)", offset: 0.58 },
            { transform: "translateY(0) scale(1)" },
          ],
          { duration: 1000, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        ));
        if (!reduced) animations.push(ripple.animate(
          [
            { opacity: 0, transform: "scale(0.96, 0.84)" },
            { opacity: 0.75, transform: "scale(0.99, 0.98)", offset: 0.25 },
            { opacity: 0, transform: "scale(1.018, 1.09)" },
          ],
          { duration: 1050, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        ));
      };
      frame = requestAnimationFrame(settle);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.65;
      if (inView) react();
    }, { threshold: [0, 0.65] });
    if (cardRef.current) observer.observe(cardRef.current);
    const section = cardRef.current?.closest("section");
    // A tall viewport can contain the card before its intro entrance finishes.
    section?.addEventListener("animationend", react);
    return () => {
      observer.disconnect();
      section?.removeEventListener("animationend", react);
      cancelAnimationFrame(frame);
      animations.forEach(animation => animation.cancel());
    };
  }, []);
  return (
    <div ref={cardRef} className={className}>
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
        <span ref={rimRef} aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 shadow-[inset_0_1px_2px_rgba(255,255,255,1),inset_0_0_0_1px_rgba(255,255,255,0.9),0_12px_34px_-16px_rgba(0,0,0,0.22)]" />
        <span ref={rippleRef} aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/90 opacity-0 shadow-[inset_0_1px_2px_white,0_0_10px_rgba(255,255,255,0.3)]" />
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
