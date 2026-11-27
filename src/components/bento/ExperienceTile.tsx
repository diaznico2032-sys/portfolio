"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import LiquidGlassCard from "@/components/glass/LiquidGlassCard";
import Segmented from "@/components/ui/Segmented";
import { experience, footer } from "@/lib/content";
import { spring } from "@/lib/utils";

type RoleId = (typeof experience)[number]["id"];

export default function ExperienceTile() {
  const [id, setId] = useState<RoleId>("jmu");
  const role = experience.find((e) => e.id === id)!;

  return (
    <LiquidGlassCard as="section" id="experience" aria-labelledby="experience-title" className="scroll-mt-24 lg:col-span-7">
      <div className="flex h-full flex-col p-5 sm:p-8">
        <p className="text-[13px] font-medium text-slate">Experience</p>
        <h2 id="experience-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[40px]">
          Off the screen
        </h2>
        <div className="no-scrollbar -mx-1 mt-6 overflow-x-auto px-1">
          <Segmented
            kind="tab"
            label="Role"
            size="sm"
            value={id}
            onChange={setId}
            options={experience.map((e) => ({ value: e.id, label: e.tab }))}
          />
        </div>

        <div role="tabpanel" aria-label={role.org} className="mt-6 min-h-[248px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={role.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-[17px] font-medium text-ink">{role.role}</p>
                <p className="font-mono text-[12px] text-mute">{role.period}</p>
              </div>
              <p className="text-[14px] text-slate">{role.org}</p>
              <ul className="mt-4 space-y-2.5">
                {role.points.map((pt, i) => (
                  <motion.li
                    key={pt}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...spring, delay: 0.05 + i * 0.05 }}
                    className="flex gap-3 rounded-2xl border border-white/70 bg-white/50 px-4 py-3 text-[14px] leading-relaxed text-slate"
                  >
                    <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-blue" />
                    {pt}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-2 border-t border-white/80 pt-5 text-[13px]">
          <span className="text-ink">{footer.education}</span>
          <span className="font-mono text-[12px] text-mute">Expected May 2028</span>
        </div>
      </div>
    </LiquidGlassCard>
  );
}
