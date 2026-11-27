"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed light field behind the grid: four slow, heavily blurred iridescent orbs plus a dot grid.
 * The orbs drift on the compositor (CSS) and lean a few pixels toward the cursor, so the glass tiles above
 * refract colour and motion as you scroll and move.
 */
export default function AmbientField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = (e.clientX / window.innerWidth - 0.5) * -36;
      y = (e.clientY / window.innerHeight - 0.5) * -28;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div ref={ref} className="absolute inset-[-6%] transition-transform duration-[1400ms] ease-out will-change-transform">
        <div className="orb orb-sapphire" />
        <div className="orb orb-cyan" />
        <div className="orb orb-mint" />
        <div className="orb orb-indigo" />
      </div>
      <div className="dot-grid absolute inset-0" />
    </div>
  );
}
