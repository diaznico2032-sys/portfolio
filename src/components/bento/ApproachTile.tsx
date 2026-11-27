"use client";

import { motion } from "framer-motion";
import LiquidGlassCard from "@/components/glass/LiquidGlassCard";
import { approach } from "@/lib/content";
import { spring } from "@/lib/utils";

export default function ApproachTile() {
  return (
    <LiquidGlassCard as="section" aria-labelledby="approach-title" className="lg:col-span-12" tilt={false}>
      <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[minmax(0,0.8fr)_repeat(3,minmax(0,1fr))] md:gap-4">
        <div>
          <p className="text-[13px] font-medium text-slate">Approach</p>
          <h2 id="approach-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink">
            How I work
          </h2>
        </div>
        {approach.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: i * 0.06 }}
            className="rounded-[20px] border border-white/80 bg-white/50 p-4 shadow-[inset_0_1px_1px_white]"
          >
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-blue">
              <span className="text-mute">{String(i + 1).padStart(2, "0")}</span> {a.label}
            </p>
            <p className="mt-2 text-[16px] font-medium text-ink">{a.title}</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-slate">{a.body}</p>
          </motion.div>
        ))}
      </div>
    </LiquidGlassCard>
  );
}
