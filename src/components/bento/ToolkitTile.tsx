"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import LiquidGlassCard from "@/components/glass/LiquidGlassCard";
import Segmented from "@/components/ui/Segmented";
import { sideBuilds, toolkit } from "@/lib/content";
import { cn, spring } from "@/lib/utils";

const ALL = "All";
const CHIPS = toolkit.flatMap((g) => g.items.map((item) => ({ item, group: g.name })));

export default function ToolkitTile() {
  const [group, setGroup] = useState<string>(ALL);

  return (
    <LiquidGlassCard as="section" id="toolkit" aria-labelledby="toolkit-title" className="scroll-mt-24 lg:col-span-7">
      <div className="p-5 sm:p-8">
        <p className="text-[13px] font-medium text-slate">Toolkit</p>
        <h2 id="toolkit-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[40px]">
          What I work with
        </h2>
        <div className="no-scrollbar -mx-1 mt-6 overflow-x-auto px-1">
          <Segmented
            label="Filter tools"
            size="sm"
            value={group}
            onChange={setGroup}
            options={[ALL, ...toolkit.map((g) => g.name)].map((g) => ({ value: g, label: g }))}
          />
        </div>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {CHIPS.map((c) => {
            const on = group === ALL || group === c.group;
            return (
              <motion.li
                key={c.item}
                animate={{ opacity: on ? 1 : 0.28, scale: on ? 1 : 0.96 }}
                transition={spring}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-[13px] transition-colors",
                  on && group !== ALL ? "border-blue/25 bg-white/85 text-ink" : "border-white/80 bg-white/55 text-ink",
                )}
              >
                {c.item}
              </motion.li>
            );
          })}
        </ul>

        <p className="mt-8 text-[13px] font-medium text-slate">Side builds</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {sideBuilds.map((b) => (
            <motion.div
              key={b.name}
              whileHover={{ y: -2 }}
              transition={spring}
              className="rounded-2xl border border-white/80 bg-white/55 px-4 py-3 shadow-[inset_0_1px_1px_white]"
            >
              <p className="text-[15px] font-medium text-ink">{b.name}</p>
              <p className="mt-0.5 text-[13px] text-slate">{b.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </LiquidGlassCard>
  );
}
