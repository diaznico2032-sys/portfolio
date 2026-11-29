"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useSite, type CaseId } from "@/components/SiteShell";
import PlusButton from "@/components/ui/PlusButton";
import { cn, spring } from "@/lib/utils";

/**
 * One bento compartment. Two finishes:
 *  white     #FFFFFF, hairline border, soft two-layer shadow, lifts 2px on hover
 *  obsidian  #111113, white/8% border, deeper shadow; anchors the grid and tints the glass nav as it passes under it
 * The finish sets the surface tokens (--fg, --line, --accent…) for everything inside.
 */
export default function Compartment({
  id,
  finish = "white",
  caseId,
  caseName,
  labelledBy,
  className,
  children,
}: {
  id: string;
  finish?: "white" | "obsidian";
  /** Opens this drawer from the top-right "+". */
  caseId?: CaseId;
  caseName?: string;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  const { openCase } = useSite();
  const dark = finish === "obsidian";

  return (
    <motion.section
      id={id}
      aria-labelledby={labelledBy}
      data-surface={dark ? "dark" : "light"}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      whileHover={dark ? undefined : { y: -2 }}
      transition={spring}
      className={cn(
        "relative min-w-0 scroll-mt-24 rounded-[24px] border",
        dark
          ? "surface-dark border-white/[0.08] bg-obsidian shadow-[var(--shadow-obsidian)]"
          : "surface-light border-black/[0.07] bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]",
        className,
      )}
    >
      {caseId && (
        <PlusButton
          label={`Open the ${caseName ?? id} case study`}
          onClick={() => openCase(caseId)}
          className="absolute right-5 top-5 z-10 sm:right-6 sm:top-6"
        />
      )}
      {children}
    </motion.section>
  );
}
