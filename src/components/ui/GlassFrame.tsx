"use client";

import { motion, useSpring, type HTMLMotionProps } from "framer-motion";
import { useEffect, useImperativeHandle, useRef, useSyncExternalStore, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/utils";
import { useGlassCards } from "@/components/ui/useGlassCards";

const subscribe = (notify: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const useGlassReducedMotion = () => useSyncExternalStore(subscribe, reduced, () => false);

/** Stable material with a separately composited light that retains its last position. */
export default function GlassFrame({ floating = false, className, children, ref, ...props }: Omit<HTMLMotionProps<"div">, "children"> & { children: ReactNode; floating?: boolean; ref?: Ref<HTMLDivElement> }) {
  const reduce = useGlassReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const bounds = useRef<DOMRect | null>(null);
  useImperativeHandle(ref, () => rootRef.current!, []);
  useGlassCards(rootRef);
  const x = useSpring(80, { stiffness: 100, damping: 25 });
  const y = useSpring(0, { stiffness: 100, damping: 25 });

  useEffect(() => {
    const invalidate = () => { bounds.current = null; };
    window.addEventListener("resize", invalidate);
    window.addEventListener("scroll", invalidate, true);
    return () => {
      window.removeEventListener("resize", invalidate);
      window.removeEventListener("scroll", invalidate, true);
    };
  }, []);

  return (
    <motion.div
      {...props}
      initial={reduce ? false : props.initial}
      transition={reduce ? { duration: 0 } : props.transition}
      ref={rootRef}
      data-floating={floating || undefined}
      className={cn("glass-viewer", className)}
      style={{ ...props.style, borderRadius: 36 }}
      onAnimationComplete={() => { bounds.current = null; }}
      onPointerEnter={() => { bounds.current = null; }}
      onPointerMove={e => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = bounds.current ?? (bounds.current = e.currentTarget.getBoundingClientRect());
        x.set(Math.max(0, Math.min(r.width, e.clientX - r.left)));
        y.set(Math.max(0, Math.min(r.height, e.clientY - r.top)));
      }}
    >
      <span aria-hidden className="glass-viewer-material" />
      <span aria-hidden className="glass-viewer-reading-surface" />
      {children}
      <span aria-hidden className="glass-viewer-light-clip">
        <motion.span className="glass-viewer-reflection" style={reduce ? undefined : { x, y }} />
      </span>
      <span aria-hidden className="glass-viewer-rim" />
    </motion.div>
  );
}
