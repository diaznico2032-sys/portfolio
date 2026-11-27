"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn, springValue } from "@/lib/utils";

/**
 * Liquid Glass surface: translucent fill, specular rim, a sheen that follows the cursor, and a damped 3D tilt.
 * Tilt is capped at ±3deg and scaled down on wide tiles (a 1,100px tile tilts about 1deg), and it freezes while a
 * pointer is held down so sliders inside the card never move under the finger.
 */
export default function LiquidGlassCard({
  children,
  className,
  id,
  tilt = true,
  reveal = true,
  as = "div",
  "aria-labelledby": labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tilt?: boolean;
  /** Fade up the first time the tile scrolls into view. Off for the hero so it paints immediately. */
  reveal?: boolean;
  as?: "div" | "section" | "article" | "footer";
  "aria-labelledby"?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const held = useRef(false);
  const reduce = useReducedMotion();
  const rx = useSpring(0, springValue);
  const ry = useSpring(0, springValue);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--y", `${(py * 100).toFixed(1)}%`);
    if (!tilt || reduce || held.current) return;
    const max = Math.min(3, Math.max(0.8, (3 * 360) / r.width));
    ry.set((px - 0.5) * 2 * max);
    rx.set(-(py - 0.5) * 2 * max);
  };

  const settle = () => {
    rx.set(0);
    ry.set(0);
  };

  const Tag = motion[as];

  return (
    <Tag
      ref={ref as never}
      id={id}
      aria-labelledby={labelledBy}
      onPointerMove={onMove}
      onPointerLeave={settle}
      onPointerDown={() => {
        held.current = true;
      }}
      onPointerUp={() => {
        held.current = false;
      }}
      onPointerCancel={() => {
        held.current = false;
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1400 }}
      initial={reveal && !reduce ? { opacity: 0, y: 24 } : false}
      whileInView={reveal ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={{ type: "spring", stiffness: 200, damping: 26, mass: 0.9 }}
      className={cn(
        "group/glass relative rounded-[28px] border border-white/80 bg-white/55 shadow-[var(--shadow-glass)] backdrop-blur-2xl backdrop-saturate-[180%]",
        className,
      )}
    >
      {/* Moving specular sheen: sits under the content, so it lights the glass, not the text. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/glass:opacity-100"
        style={{ background: "radial-gradient(400px circle at var(--x, 50%) var(--y, 0%), rgba(255,255,255,0.75), transparent 70%)" }}
      />
      {/* Fixed top-edge highlight, the second layer of the rim. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
      />
      <div className="relative">{children}</div>
    </Tag>
  );
}
