"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const tileVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 190, damping: 24, mass: 0.9 },
  },
};

type BentoTileProps = {
  className?: string;
  kicker: string;
  title: string;
  description?: string;
  onOpen: () => void;
  children?: ReactNode;
  /** Right-aligned element in the header row (e.g. a live link). */
  aside?: ReactNode;
  bodyClassName?: string;
};

/**
 * Bento surface with a cursor-following spotlight border.
 * Clicking anywhere outside a `[data-no-open]` widget opens the detail modal;
 * the explicit corner button gives keyboard users the same path.
 */
export default function BentoTile({ className, kicker, title, description, onOpen, children, aside, bodyClassName }: BentoTileProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("[data-no-open], a, button")) return;
    onOpen();
  };

  return (
    <motion.div
      ref={ref}
      variants={tileVariants}
      onMouseMove={onMove}
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer rounded-2xl bg-hairline p-px transition-shadow duration-500 hover:shadow-[0_30px_80px_-40px_rgba(251,191,22,0.35)]",
        className,
      )}
    >
      {/* Illuminated border — follows the cursor */}
      <div className="spotlight-ring pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[15px] bg-surface">
        <div className="spotlight-fill pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <header className="relative flex items-start justify-between gap-4 px-5 pt-5 sm:px-6 sm:pt-6">
          <div className="min-w-0">
            <p className="text-[13px] text-zinc-500">{kicker}</p>
            <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-zinc-50 sm:text-xl">{title}</h3>
            {description && <p className="mt-1.5 max-w-[52ch] text-[13px] leading-relaxed text-zinc-400">{description}</p>}
          </div>
          <div className="flex shrink-0 items-start gap-2">
            {aside}
            <button
              type="button"
              onClick={onOpen}
              aria-label={`Open ${title} details`}
              className="grid size-8 place-items-center rounded-full border border-hairline bg-obsidian/60 text-zinc-400 transition-all duration-300 group-hover:border-gold/40 group-hover:text-gold"
            >
              <ArrowUpRight className="size-4 transition-transform duration-300 ease-out group-hover:-translate-y-px group-hover:translate-x-px group-hover:rotate-45" />
            </button>
          </div>
        </header>

        <div className={cn("relative flex-1 px-5 pb-5 pt-4 sm:px-6 sm:pb-6", bodyClassName)}>{children}</div>
      </div>
    </motion.div>
  );
}
