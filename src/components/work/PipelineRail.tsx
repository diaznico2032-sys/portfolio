"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

/*
 * The report and the steps that produce it. The report (server-rendered, passed as children) sits on the left; the
 * steps form one sticky rail on the right. Reading down the report fills the rail (scroll-linked scaleY on a motion
 * value) and lights the step it has reached; React re-renders only when that step changes.
 * With reduced motion the rail is simply full and every step is lit.
 */
export default function ReportPipeline({ steps, title, children }: { steps: { k: string; body: ReactNode }[]; title: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.85"] });
  const [reached, setReached] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(steps.length - 1, Math.floor(v * steps.length));
    setReached((r) => (r === next ? r : next));
  });

  const lit = (i: number) => reduce || i <= reached;

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">{children}</div>
      <aside aria-label="How a report is made" className="lg:col-span-5">
        <div className="lg:sticky lg:top-24">
          <h2 className="text-[28px] font-semibold tracking-[-0.03em] sm:text-[34px]">{title}</h2>
          <ol className="relative mt-6">
            {/* Track and fill run through the step dots' centres (12px from the left). */}
            <span aria-hidden className="absolute bottom-3 left-[11px] top-3 w-[2px] rounded-full bg-track" />
            <motion.span
              aria-hidden
              className="absolute bottom-3 left-[11px] top-3 w-[2px] origin-top rounded-full bg-accent"
              style={{ scaleY: reduce ? 1 : scrollYProgress }}
            />
            {steps.map((s, i) => (
              <li key={s.k} className="relative grid grid-cols-[24px_1fr] gap-4 pb-6 last:pb-0">
                <span
                  aria-hidden
                  className={cn(
                    "relative mt-[1px] grid size-[24px] place-items-center rounded-full font-mono text-[9.5px] transition-[background-color,color] duration-200 ease-[var(--ease-out)]",
                    lit(i) ? "bg-accent text-white" : "card text-fg-3",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className={cn("text-[16px] font-semibold tracking-[-0.01em] transition-colors duration-200", lit(i) ? "text-fg" : "text-fg-2")}>{s.k}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-fg-2">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </aside>
    </div>
  );
}
