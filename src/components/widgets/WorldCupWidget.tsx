"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { useState } from "react";
import RollingNumber from "@/components/ui/RollingNumber";
import Segmented from "@/components/ui/Segmented";
import { cn, spring } from "@/lib/utils";

/*
 * Real pre-match outputs from soccer_forecast.py (run.log, June 2026): the model's expected goals for each side and
 * the full blended model's win/draw/loss. The button re-runs only the Poisson layer, 10,000 times, in the browser.
 */

type FixtureId = "par" | "aus";
const FIXTURES: Record<FixtureId, { label: string; home: string; away: string; date: string; lh: number; la: number; model: [number, number, number]; result?: string }> = {
  par: {
    label: "USA vs PAR",
    home: "USA",
    away: "Paraguay",
    date: "Jun 12, 2026",
    lh: 1.1,
    la: 1.33,
    model: [31.0, 28.3, 40.6],
    result: "USA won 4–1. The model had Paraguay favored, and gave 4–1 under a 1% chance. The miss stays in.",
  },
  aus: {
    label: "USA vs AUS",
    home: "USA",
    away: "Australia",
    date: "Jun 19, 2026",
    lh: 1.13,
    la: 1.46,
    model: [29.1, 27.5, 43.5],
  },
};

const N = 10_000;

/** Knuth's Poisson sampler, fine for small λ. */
function poisson(lambda: number) {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L);
  return k - 1;
}

function simulate(lh: number, la: number) {
  let w = 0;
  let d = 0;
  const scores = new Map<string, number>();
  for (let i = 0; i < N; i++) {
    const a = poisson(lh);
    const b = poisson(la);
    if (a > b) w++;
    else if (a === b) d++;
    const key = `${a}–${b}`;
    scores.set(key, (scores.get(key) ?? 0) + 1);
  }
  const [score, n] = [...scores.entries()].sort((x, y) => y[1] - x[1])[0];
  return { probs: [(w / N) * 100, (d / N) * 100, ((N - w - d) / N) * 100] as [number, number, number], score, scorePct: (n / N) * 100 };
}

const pct = (v: number) => `${v.toFixed(1)}%`;
const COLORS = ["#0071E3", "#94A3B8", "#5E5CE6"];

export default function WorldCupWidget() {
  const [fid, setFid] = useState<FixtureId>("par");
  const [res, setRes] = useState<ReturnType<typeof simulate> | null>(null);
  const [runs, setRuns] = useState(0);
  const f = FIXTURES[fid];

  const run = () => {
    setRes(simulate(f.lh, f.la));
    setRuns((r) => r + 1);
  };

  const rows = [`${f.home} win`, "Draw", `${f.away} win`];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="Fixture"
          size="sm"
          value={fid}
          onChange={(v) => {
            setFid(v);
            setRes(null);
          }}
          options={(Object.keys(FIXTURES) as FixtureId[]).map((k) => ({ value: k, label: FIXTURES[k].label }))}
        />
        <span className="font-mono text-[12px] text-mute">
          xG {f.lh.toFixed(2)} – {f.la.toFixed(2)}
        </span>
      </div>

      <div className="mt-5 flex justify-end gap-4 text-[11px] text-mute">
        <span className="w-12 text-right">Model</span>
        <span className="w-12 text-right">Your run</span>
      </div>
      <ul className="mt-1 space-y-3" aria-live="polite">
        {rows.map((label, i) => (
          <li key={label}>
            <div className="flex items-baseline gap-4 text-[13px]">
              <span className="flex-1 truncate text-ink">{label}</span>
              <span className="w-12 text-right font-mono text-slate">{pct(f.model[i])}</span>
              <span className="w-12 text-right">
                {res ? <RollingNumber value={res.probs[i]} format={pct} className="text-ink" /> : <span className="font-mono text-mute">—</span>}
              </span>
            </div>
            <div className="relative mt-1.5 h-2 rounded-full bg-slate-900/[0.06]">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: COLORS[i] }}
                initial={false}
                animate={{ width: res ? `${res.probs[i]}%` : "0%" }}
                transition={{ ...spring, delay: i * 0.05 }}
              />
              <span aria-hidden className="absolute -top-1 h-4 w-0.5 rounded-full bg-ink" style={{ left: `${f.model[i]}%` }} title="Full model" />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 min-h-[44px] text-[13px] leading-relaxed text-slate">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={res ? `r${runs}` : fid} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={spring}>
            {res ? (
              <>
                Likeliest score <span className="font-mono text-ink">{res.score}</span> ({res.scorePct.toFixed(1)}%) across{" "}
                {N.toLocaleString()} simulations. Tick marks show the full blended model.
              </>
            ) : (
              (f.result ?? `Forecast made before kickoff on ${f.date}.`)
            )}
          </motion.p>
        </AnimatePresence>
      </div>

      <motion.button
        type="button"
        onClick={run}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.97 }}
        transition={spring}
        className={cn(
          "mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink text-[14px] font-medium text-white shadow-[0_8px_20px_-8px_rgba(15,23,42,0.5)] transition-colors hover:bg-[#1e293b]",
        )}
      >
        <motion.span key={runs} initial={{ rotate: -180 }} animate={{ rotate: 0 }} transition={spring} className="inline-flex">
          {res ? <RotateCcw size={15} aria-hidden /> : <Play size={15} aria-hidden />}
        </motion.span>
        {res ? "Run it again" : `Run ${N.toLocaleString()} simulations`}
      </motion.button>
    </div>
  );
}
