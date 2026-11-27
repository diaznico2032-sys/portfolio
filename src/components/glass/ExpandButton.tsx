"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn, spring } from "@/lib/utils";

/** The top-right "+" on every project tile. Opens the case study. */
export default function ExpandButton({ label, onClick, className }: { label: string; onClick: () => void; className?: string }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      title="Case study"
      whileHover={{ scale: 1.08, rotate: 90 }}
      whileTap={{ scale: 0.92 }}
      transition={spring}
      className={cn(
        "grid size-10 place-items-center rounded-full border border-white/90 bg-white/60 text-ink shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_6px_16px_-6px_rgba(15,23,42,0.25)] backdrop-blur-xl backdrop-saturate-[180%]",
        className,
      )}
    >
      <Plus size={18} strokeWidth={2.2} aria-hidden />
    </motion.button>
  );
}
