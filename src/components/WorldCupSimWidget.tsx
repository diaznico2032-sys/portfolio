"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Fixture = {
  home: string;
  away: string;
  date: string;
  lh: number; // model expected goals
  la: number;
  model: [number, number, number]; // full blended model W/D/L, %
  result?: string;
};

// Real outputs from soccer_forecast.py (run.log, June 2026).
const FIXTURES: Fixture[] = [
  {
    home: "USA",
    away: "PAR",
    date: "Jun 12, 2026",
    lh: 1.1,
    la: 1.33,
    model: [31.0, 28.3, 40.6],
    result: "USA won 4–1. The model had Paraguay favored, a miss.",
  },
  {
    home: "USA",
    away: "AUS",
    date: "Jun 19, 2026",
    lh: 1.13,
    la: 1.46,
    model: [29.1, 27.5, 43.5],
  },
];

const N = 10_000;

type Result = { probs: [number, number, number]; score: string; ms: number };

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

function simulate(f: Fixture): Result {
  const t0 = performance.now();
  let w = 0;
  let d = 0;
  const scores = new Map<string, number>();
  for (let i = 0; i < N; i++) {
    const a = poisson(f.lh);
    const b = poisson(f.la);
    if (a > b) w++;
    else if (a === b) d++;
    const key = `${a}–${b}`;
    scores.set(key, (scores.get(key) ?? 0) + 1);
  }
  let best = "1–1";
  let bestN = 0;
  for (const [k, v] of scores) {
    if (v > bestN) {
      best = k;
      bestN = v;
    }
  }
  return {
    probs: [(w / N) * 100, (d / N) * 100, ((N - w - d) / N) * 100],
    score: best,
    ms: performance.now() - t0,
  };
}

const GLYPHS = "0123456789%·+×Σβ∆λ";
const scramble = () => Array.from({ length: 4 }, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]).join("");

export default function WorldCupSimWidget() {
  const [fi, setFi] = useState(0);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [noise, setNoise] = useState(["----", "----", "----"]);
  const [result, setResult] = useState<Result | null>(null);
  const timers = useRef<{ iv?: number; to?: number }>({});

  useEffect(() => {
    const t = timers.current;
    return () => {
      window.clearInterval(t.iv);
      window.clearTimeout(t.to);
    };
  }, []);

  const f = FIXTURES[fi];

  const run = () => {
    if (phase === "running") return;
    setPhase("running");
    setResult(null);
    const res = simulate(f);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setResult(res);
      setPhase("done");
      return;
    }
    timers.current.iv = window.setInterval(() => setNoise([scramble(), scramble(), scramble()]), 45);
    timers.current.to = window.setTimeout(() => {
      window.clearInterval(timers.current.iv);
      setResult(res);
      setPhase("done");
    }, 950);
  };

  const shift = (dir: 1 | -1) => {
    if (phase === "running") return;
    setFi((v) => (v + dir + FIXTURES.length) % FIXTURES.length);
    setPhase("idle");
    setResult(null);
  };

  const rows = [
    { label: `${f.home} win`, tone: "bg-gold" },
    { label: "Draw", tone: "bg-zinc-500" },
    { label: `${f.away} win`, tone: "bg-azure" },
  ];

  return (
    <div data-no-open className="flex h-full flex-col">
      {/* Fixture switcher */}
      <div className="flex items-center justify-between rounded-xl border border-hairline bg-obsidian/60 px-1.5 py-1">
        <button
          type="button"
          onClick={() => shift(-1)}
          aria-label="Previous match"
          className="grid size-7 place-items-center rounded-md text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-200"
        >
          <ChevronLeft className="size-4" />
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={fi}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="text-center"
          >
            <p className="font-mono text-xs tracking-wider text-zinc-100">
              {f.home} <span className="text-zinc-600">vs</span> {f.away}
            </p>
            <p className="font-mono text-[9px] text-zinc-500">{f.date}</p>
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          onClick={() => shift(1)}
          aria-label="Next match"
          className="grid size-7 place-items-center rounded-md text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-200"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      {/* Output */}
      <div className="mt-3 flex justify-end gap-3 text-[11px] text-zinc-600">
        <span className="w-10 text-right">model</span>
        <span className="w-10 text-right">yours</span>
      </div>
      <div className="mt-1 space-y-2" aria-live="polite">
        {rows.map((r, i) => {
          const mine = result?.probs[i] ?? null;
          return (
            <div key={r.label}>
              <div className="flex items-baseline gap-3 font-mono text-[11px]">
                <span className="flex-1 truncate text-zinc-500">{r.label}</span>
                <span className="w-10 text-right tabular-nums text-azure">{f.model[i].toFixed(1)}</span>
                <span className={cn("w-10 text-right tabular-nums", phase === "running" ? "text-gold/70" : "text-zinc-100")}>
                  {phase === "running" ? noise[i] : mine !== null ? mine.toFixed(1) : "--.-"}
                </span>
              </div>
              <div className="relative mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                <motion.div
                  className={cn("h-full rounded-full", r.tone)}
                  initial={false}
                  animate={{ width: mine !== null ? `${mine}%` : "0%" }}
                  transition={{ type: "spring", stiffness: 110, damping: 18, delay: i * 0.06 }}
                />
                <span className="absolute inset-y-0 w-px bg-white/70" style={{ left: `${f.model[i]}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-auto pt-3">
        <p className="mb-2 min-h-8 font-mono text-[10px] leading-relaxed text-zinc-500">
          {result ? (
            `likeliest ${result.score} · ${N.toLocaleString()} sims in ${result.ms.toFixed(1)}ms`
          ) : f.result ? (
            <span className="flex gap-1.5">
              <span className="mt-[5px] size-1.5 shrink-0 rounded-full bg-scarlet" />
              {f.result}
            </span>
          ) : (
            `xG ${f.lh.toFixed(2)} – ${f.la.toFixed(2)} · forecast made before kickoff`
          )}
        </p>
        <button
          type="button"
          onClick={run}
          disabled={phase === "running"}
          className={cn(
            "group flex w-full items-center justify-center gap-2 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-[13px] font-medium text-gold transition-all",
            phase !== "running" && "hover:bg-gold/20 hover:shadow-[0_0_24px_-4px_rgba(251,191,22,0.55)]",
          )}
        >
          {phase === "done" ? (
            <RotateCcw className="size-3.5 transition-transform duration-500 group-hover:-rotate-180" />
          ) : (
            <Play className={cn("size-3.5", phase === "running" && "animate-pulse")} />
          )}
          {phase === "running" ? "Simulating…" : phase === "done" ? "Run it again" : "Run 10,000 sims"}
        </button>
      </div>
    </div>
  );
}
