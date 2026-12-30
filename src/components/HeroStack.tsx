"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { projectBySlug } from "@/lib/content";
import { follow } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

/*
 * Three real artifacts, layered at three depths: the On Running cover slide in front, the Signing Brand Impact
 * dashboard and a NarrateIQ report behind it. Decorative (the Work section is the real way in), so aria-hidden.
 * The pointer anywhere over the hero tilts the stack by moving each layer a different distance. Motion values only:
 * no React state per frame, and nothing runs on touch screens or with reduced motion.
 */

const LAYERS = [
  { slug: "signing-brand-impact", depth: 10, className: "left-0 top-[4%] w-[74%] aspect-[1500/703]", fit: "object-cover object-left-top", veil: true },
  { slug: "narrateiq", depth: 16, className: "right-0 top-0 w-[40%] aspect-[3/4]", fit: "object-cover object-top", veil: true },
  { slug: "on-running", depth: 26, className: "bottom-[2%] left-[8%] w-[84%] aspect-video", fit: "object-cover", veil: false },
] as const;

function Layer({ i, px, py }: { i: number; px: MotionValue<number>; py: MotionValue<number> }) {
  const l = LAYERS[i];
  const p = projectBySlug(l.slug)!;
  const x = useTransform(px, (v) => v * l.depth);
  const y = useTransform(py, (v) => v * l.depth * 0.6);
  return (
    <div style={{ "--d": i } as CSSProperties} className={`stack-layer absolute ${l.className}`}>
      <motion.div style={{ x, y, background: p.image.bg }} className="card relative h-full w-full overflow-hidden rounded-[16px]">
        <Image src={p.image.src} alt="" fill sizes="(min-width: 1024px) 480px, 0px" className={l.fit} loading="eager" />
        {l.veil && <div className="absolute inset-0 bg-[rgb(232_234_238/0.18)]" />}
      </motion.div>
    </div>
  );
}

export default function HeroStack() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, follow);
  const py = useSpring(rawY, follow);

  useEffect(() => {
    const host = ref.current?.closest("section");
    if (!host || reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let rect = host.getBoundingClientRect();
    const measure = () => (rect = host.getBoundingClientRect());
    const move = (e: PointerEvent) => {
      rawX.set((e.clientX - rect.left) / rect.width - 0.5);
      rawY.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const leave = () => {
      rawX.set(0);
      rawY.set(0);
    };
    host.addEventListener("pointerenter", measure);
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointerenter", measure);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [reduce, rawX, rawY]);

  return (
    <div ref={ref} aria-hidden className="relative aspect-[5/4] w-full">
      {LAYERS.map((_, i) => (
        <Layer key={i} i={i} px={px} py={py} />
      ))}
    </div>
  );
}
