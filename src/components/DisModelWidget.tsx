"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { cn, springs } from "@/lib/utils";

// The real specification from dis_linear_regression_model.py:
// DIS close ~ const + ^GSPC + NFLX + ^TNX, 5 years of daily closes, statsmodels OLS.
const DRIVERS = [
  {
    key: "spx",
    sym: "S&P 500",
    beta: "β₁",
    why: "The market. How much of Disney's move is just everything moving.",
  },
  {
    key: "nflx",
    sym: "NFLX",
    beta: "β₂",
    why: "A streaming rival, as a read on how investors feel about Disney+.",
  },
  {
    key: "tnx",
    sym: "10Y",
    beta: "β₃",
    why: "Interest rates. Higher yields shrink what long-dated entertainment cash flows are worth today.",
  },
] as const;

export default function DisModelWidget() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const d = DRIVERS[active];

  return (
    <div data-no-open>
      {/* Equation */}
      <p className="font-mono text-[11px] leading-relaxed text-zinc-400">
        <span className="text-zinc-100">DIS</span> = β₀
        {DRIVERS.map((dr, i) => (
          <span key={dr.key}>
            {" + "}
            <span className={cn("transition-colors", i === active ? "text-gold" : "text-zinc-400")}>
              {dr.beta}·{dr.sym}
            </span>
          </span>
        ))}
        {" + ε"}
      </p>

      {/* Driver chips */}
      <div role="tablist" aria-label="Model drivers" className="mt-3 grid grid-cols-3 gap-1 rounded-xl border border-hairline bg-obsidian/60 p-1">
        {DRIVERS.map((dr, i) => (
          <button
            key={dr.key}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={cn(
              "relative isolate truncate rounded-lg px-1 py-1.5 font-mono text-[10px] transition-colors",
              i === active ? "text-obsidian" : "text-zinc-400 hover:text-zinc-200",
            )}
          >
            {i === active && (
              <motion.span
                layoutId={`dis-pill-${uid}`}
                transition={springs.snappy}
                className="absolute inset-0 -z-10 rounded-lg bg-gold"
              />
            )}
            {dr.sym}
          </button>
        ))}
      </div>

      <div className="mt-3 min-h-[60px]" role="tabpanel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={d.key}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="text-[13px] leading-relaxed text-zinc-400"
          >
            {d.why}
          </motion.p>
        </AnimatePresence>
      </div>

      <p className="mt-2 border-t border-hairline pt-2.5 font-mono text-[10px] text-zinc-600">
        5 yrs daily closes · statsmodels OLS · coursework
      </p>
    </div>
  );
}
