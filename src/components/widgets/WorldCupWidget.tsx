"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Play, RotateCcw, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import RollingNumber from "@/components/ui/RollingNumber";
import Segmented from "@/components/ui/Segmented";
import { cn, spring } from "@/lib/utils";

/*
 * Every 2026 World Cup match, forecast by the model from pre-match data only (a walk-forward test) and set against the real result.
 * src/lib/data/worldcup-2026.json comes from re-running soccer_forecast.py walk-forward: before each match day the
 * full blended pipeline (time-decayed Poisson ratings + Dixon-Coles + Random Forest) is refit on results from before
 * that day only, then that day's matches are forecast. Results: martj42/international_results (Nov 2026).
 * The button samples 10,000 scorelines from the model's Dixon-Coles scoreline grid, as the 500k Monte Carlo does.
 */

type Stage = "Group stage" | "Round of 32" | "Round of 16" | "Quarterfinal" | "Semifinal" | "Third place" | "Final";
type Tab = "Group stage" | "Round of 32" | "Round of 16" | "Quarterfinal" | "Semifinal" | "Finals";

type Match = {
  d: string;
  st: Stage;
  h: string;
  a: string;
  hs: number;
  as: number;
  pens: string | null;
  city: string;
  n: boolean;
  lh: number;
  la: number;
  b: [number, number, number];
  p: [number, number, number];
  /** Scoreline probabilities in basis points: rows = home goals 0-6, cols = away goals 0-6 */
  m: number[];
};
type Summary = { matches: number; brier_blend: number; brier_poisson: number; brier_naive: number; favourite_hits: number };
type Data = { summary: Summary; matches: Match[] };

const TABS: { value: Tab; label: string; stages: Stage[] }[] = [
  { value: "Group stage", label: "Groups", stages: ["Group stage"] },
  { value: "Round of 32", label: "R32", stages: ["Round of 32"] },
  { value: "Round of 16", label: "R16", stages: ["Round of 16"] },
  { value: "Quarterfinal", label: "QF", stages: ["Quarterfinal"] },
  { value: "Semifinal", label: "SF", stages: ["Semifinal"] },
  { value: "Finals", label: "Final", stages: ["Third place", "Final"] },
];

const N = 10_000;
const GRID = 7;
const COLORS = ["bg-accent", "bg-fg/30", "bg-[#5E5CE6]"];

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const pct = (v: number) => `${v.toFixed(1)}%`;
const day = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** 0 home win, 1 draw (level after extra time, so a shootout counts as a draw), 2 away win */
const outcome = (m: Match) => (m.hs > m.as ? 0 : m.hs === m.as ? 1 : 2);
const favorite = (m: Match) => m.b.indexOf(Math.max(...m.b));
const modal = (m: Match) => {
  const i = m.m.indexOf(Math.max(...m.m));
  return { h: Math.floor(i / GRID), a: i % GRID, p: m.m[i] / 100 };
};
const exact = (m: Match) => (m.hs < GRID && m.as < GRID ? m.m[m.hs * GRID + m.as] / 100 : 0);

/** 10,000 scorelines drawn from the model's scoreline grid. */
function simulate(m: Match) {
  const cdf: number[] = [];
  let acc = 0;
  for (const v of m.m) cdf.push((acc += v));
  const counts = [0, 0, 0];
  const seen = new Map<number, number>();
  for (let i = 0; i < N; i++) {
    const u = Math.random() * acc;
    let lo = 0;
    let hi = cdf.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cdf[mid] < u) lo = mid + 1;
      else hi = mid;
    }
    const h = Math.floor(lo / GRID);
    const a = lo % GRID;
    counts[h > a ? 0 : h === a ? 1 : 2]++;
    seen.set(lo, (seen.get(lo) ?? 0) + 1);
  }
  const real = m.hs < GRID && m.as < GRID ? (seen.get(m.hs * GRID + m.as) ?? 0) : 0;
  return { probs: counts.map((c) => (c / N) * 100) as [number, number, number], real };
}

const label = (m: Match, i: number) => (i === 0 ? `${m.h} win` : i === 1 ? "Draw" : `${m.a} win`);
// The same outcome inside a sentence: "a Paraguay win", "a draw"
const phrase = (m: Match, i: number) => (i === 0 ? `a ${m.h} win` : i === 1 ? "a draw" : `a ${m.a} win`);

/**
 * In a wide compartment (container ≥ 56rem) the picker and the match sit side by side: the header slot, stage tabs,
 * filter and match list on the left, the selected match on the right. Narrower, they stack.
 */
export default function WorldCupWidget({ header }: { header?: ReactNode }) {
  const [data, setData] = useState<Data | null>(null);
  const [tab, setTab] = useState<Tab>("Group stage");
  const [q, setQ] = useState("");
  const [key, setKey] = useState("2026-06-12|United States|Paraguay");
  const [run, setRun] = useState<{ key: string; n: number; res: ReturnType<typeof simulate> } | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let live = true;
    import("@/lib/data/worldcup-2026.json").then((mod) => {
      if (live) setData(mod.default as unknown as Data);
    });
    return () => {
      live = false;
    };
  }, []);

  const list = useMemo(() => {
    const stages = TABS.find((t) => t.value === tab)!.stages;
    const terms = fold(q).trim().split(/\s+/).filter(Boolean);
    return (data?.matches ?? []).filter(
      (m) => stages.includes(m.st) && (!terms.length || terms.every((t) => fold(`${m.h} ${m.a}`).includes(t))),
    );
  }, [data, tab, q]);

  const id = (m: Match) => `${m.d}|${m.h}|${m.a}`;
  const match = data?.matches.find((m) => id(m) === key) ?? null;
  const res = run && match && run.key === key ? run.res : null;

  const pickTab = (t: Tab) => {
    setTab(t);
    const first = data?.matches.find((m) => TABS.find((x) => x.value === t)!.stages.includes(m.st));
    if (first) setKey(id(first));
    listRef.current?.scrollTo({ top: 0 });
  };

  const simulateNow = () => {
    if (!match) return;
    setRun((r) => ({ key, n: (r?.n ?? 0) + 1, res: simulate(match) }));
  };

  const actual = match ? outcome(match) : null;
  const fav = match ? favorite(match) : null;
  const top = match ? modal(match) : null;

  return (
    <div className="grid gap-8 @4xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @4xl:gap-12">
      <div className="min-w-0">
      {header}
      <div className={header ? "mt-8" : undefined}>
      <Segmented kind="tab" label="Stage" size="sm" stretch value={tab} onChange={pickTab} options={TABS.map((t) => ({ value: t.value, label: t.label, ariaLabel: t.value }))} />

      <label className="relative mt-3 block">
        <span className="sr-only">Filter matches by team</span>
        <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fg-3" aria-hidden />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter by team"
          className="h-9 w-full rounded-full border border-line-2 bg-well pl-9 pr-3 text-[13px] text-fg placeholder:text-fg-3 focus:border-accent/50 focus:outline-none focus:ring-4 focus:ring-accent/10"
        />
      </label>

      {/* Every match in the stage: the tick or cross says whether the model's favorite outcome happened */}
      <ul ref={listRef} aria-label={`${tab} matches`} className="quiet-scroll mt-2 max-h-[176px] overflow-y-auto rounded-xl border border-line">
        {list.map((m) => {
          const on = id(m) === key;
          const hit = favorite(m) === outcome(m);
          return (
            <li key={id(m)} className="border-b border-line last:border-0">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setKey(id(m))}
                className={cn(
                  "grid w-full grid-cols-[2.6rem_minmax(0,1fr)_2.6rem_minmax(0,1fr)_1rem] items-center gap-2 px-3 py-2 text-left text-[12.5px] transition-colors",
                  on ? "bg-accent/[0.08]" : "hover:bg-well",
                )}
              >
                <span className="text-[11px] text-fg-3">{day(m.d)}</span>
                <span className="truncate text-right text-fg">{m.h}</span>
                <span className="text-center font-semibold text-fg">
                  {m.hs}–{m.as}
                </span>
                <span className="truncate text-fg">
                  {m.a}
                  {m.pens && <span className="text-fg-3"> (p)</span>}
                </span>
                <span aria-label={hit ? "Model favorite came through" : "Model favorite missed"} className={hit ? "text-pass" : "text-fg-3"}>
                  {hit ? <Check size={13} strokeWidth={2.6} aria-hidden /> : <X size={13} strokeWidth={2.4} aria-hidden />}
                </span>
              </button>
            </li>
          );
        })}
        {data && !list.length && <li className="px-3 py-4 text-center text-[12.5px] text-fg-2">No {tab.toLowerCase()} match with that team.</li>}
        {!data && <li className="px-3 py-4 text-center text-[12.5px] text-fg-3">Loading 104 forecasts…</li>}
      </ul>

      </div>
      </div>

      {/* The selected match: the model before kickoff, your simulation, and what happened */}
      <div className="min-w-0 @4xl:pt-12">
      <div className="min-h-[300px] rounded-[18px] border border-line bg-well p-4 sm:p-5">
        {match && actual !== null && fav !== null && top ? (
          <>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={key} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={spring}>
                <p className="text-[11.5px] text-fg-3">
                  {match.st} · {day(match.d)} · {match.city}
                </p>
                <p className="mt-1 text-[17px] font-semibold tracking-[-0.01em] text-fg">
                  {match.h} {match.hs}–{match.as} {match.a}
                </p>
                {match.pens && <p className="text-[12px] text-fg-2">{match.pens} won on penalties</p>}
                <p className="mt-1 text-[12px] text-fg-2">
                  Expected goals {match.lh.toFixed(2)} – {match.la.toFixed(2)}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex justify-end gap-4 text-[10.5px] text-fg-3">
              <span className="w-12 text-right">Model</span>
              <span className="w-12 text-right">Your run</span>
            </div>
            <ul className="mt-1 space-y-2.5" aria-live="polite">
              {[0, 1, 2].map((i) => (
                <li key={i}>
                  <div className="flex items-baseline gap-4 text-[12.5px]">
                    <span className="flex min-w-0 flex-1 items-center gap-2 text-fg">
                      <span className="truncate">{label(match, i)}</span>
                      {i === actual && <span className="shrink-0 rounded-full bg-fg px-1.5 py-px text-[9.5px] font-semibold uppercase tracking-[0.06em] text-on-fg">Result</span>}
                    </span>
                    <span className={cn("w-12 text-right", i === fav ? "font-semibold text-fg" : "text-fg-2")}>{pct(match.b[i] * 100)}</span>
                    <span className="w-12 text-right">{res ? <RollingNumber value={res.probs[i]} format={pct} className="text-fg" /> : <span className="text-fg-3">—</span>}</span>
                  </div>
                  <div className="relative mt-1.5 h-1.5 rounded-full bg-track">
                    <motion.div
                      className={cn("absolute inset-y-0 left-0 rounded-full", COLORS[i])}
                      initial={false}
                      animate={{ width: res ? `${res.probs[i]}%` : "0%" }}
                      transition={{ ...spring, delay: i * 0.05 }}
                    />
                    <span aria-hidden className="absolute -top-1 h-3.5 w-0.5 rounded-full bg-fg" style={{ left: `${match.b[i] * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[12.5px] leading-relaxed text-fg-2">
              {fav === actual ? (
                <>
                  The model&apos;s favorite, <span className="text-fg">{phrase(match, fav)}</span> at {pct(match.b[fav] * 100)}, came through.
                </>
              ) : (
                <>
                  The model favored <span className="text-fg">{phrase(match, fav)}</span> ({pct(match.b[fav] * 100)}); the result it gave {pct(match.b[actual] * 100)} happened.
                </>
              )}{" "}
              Likeliest score {top.h}–{top.a} ({pct(top.p)}); the real {match.hs}–{match.as} had {pct(exact(match))}
              {res && (
                <>
                  , and came up {res.real.toLocaleString()} times in your {N.toLocaleString()}
                </>
              )}
              .
            </p>

            <motion.button
              type="button"
              onClick={simulateNow}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              transition={spring}
              className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-fg text-[13.5px] font-medium text-on-fg transition-opacity hover:opacity-90"
            >
              <motion.span key={run?.n ?? 0} initial={{ rotate: -180 }} animate={{ rotate: 0 }} transition={spring} className="inline-flex">
                {res ? <RotateCcw size={14} aria-hidden /> : <Play size={14} aria-hidden />}
              </motion.span>
              {res ? "Run it again" : `Simulate it ${N.toLocaleString()} times`}
            </motion.button>
          </>
        ) : (
          <p className="py-16 text-center text-[13px] text-fg-3">{data ? "Pick a match." : "Loading…"}</p>
        )}
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-fg-3">
        Each forecast was made using only results from before that match day. The model forecasts 90 minutes; knockout scores include extra time, and a
        shootout counts as a draw.
      </p>
      </div>
    </div>
  );
}
