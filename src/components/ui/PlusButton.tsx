"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn, spring } from "@/lib/utils";

/** The "+" in the top-right corner of every compartment. Opens its case-study drawer. */
export default function PlusButton({ label, onClick, className }: { label: string; onClick: () => void; className?: string }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-haspopup="dialog"
      title="Open case study"
      whileHover={{ scale: 1.06, rotate: 90 }}
      whileTap={{ scale: 0.92 }}
      transition={spring}
      className={cn(
        "grid size-9 place-items-center rounded-full border border-line-2 bg-raised text-fg shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors hover:bg-fg hover:text-on-fg",
        className,
      )}
    >
      <Plus size={17} strokeWidth={2.2} aria-hidden />
    </motion.button>
  );
}
