"use client";

import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { memo, useEffect, useMemo, useRef, useState, type Dispatch, type KeyboardEvent, type PointerEvent, type SetStateAction } from "react";
import RollingNumber from "@/components/ui/RollingNumber";
import Slider from "@/components/ui/Slider";
import { cn, spring } from "@/lib/utils";
import series from "@/lib/data/dis-weekly.json";

/*
 * The fitted model from DIS_Linear_Regression_Model (statsmodels OLS, run Feb 16, 2026):
 *   DIS = 194.0985 − 0.0040·S&P500 + 0.4885·NFLX − 25.8729·TNX     R² 0.844, adj. R² 0.844, n = 1,256 daily closes
 * Series: Yahoo Finance adjusted closes for the same 1,256 trading days (2021-02-16 to 2026-02-13); re-scoring them
 * with these coefficients reproduces R² = 0.844. Plotted weekly (last trading day of each week).
 * The sliders apply a counterfactual to the whole history: S&P 500 and Netflix scaled by a percentage, the
 * 10-year yield shifted by points. The model is linear, so the modeled line is exactly the coefficients at work.
 */

const B = { c: 194.0985, spx: -0.004, nflx: 0.4885, tnx: -25.8729 };

type Row = [date: string, dis: number, spx: number, nflx: number, tnx: number];
const ROWS = series.rows as Row[];
const N = ROWS.length;

const Y_MIN = 20;
const Y_MAX = 230;
const TICKS = [50, 100, 150, 200];
const VB_W = 1000;
const VB_H = 400;

const xOf = (i: number) => (i / (N - 1)) * VB_W;
const yOf = (v: number) => (1 - (v - Y_MIN) / (Y_MAX - Y_MIN)) * VB_H;
const pctX = (i: number) => (i / (N - 1)) * 100;
const pctY = (v: number) => Math.min(100, Math.max(0, (1 - (v - Y_MIN) / (Y_MAX - Y_MIN)) * 100));

const YEARS = ROWS.reduce<{ year: string; i: number }[]>((acc, r, i) => {
  const y = r[0].slice(0, 4);
  if (!acc.length || acc[acc.length - 1].year !== y) acc.push({ year: y, i });
  return acc;
}, []);

type Scenario = { spx: number; tnx: number; nflx: number };
const BASE: Scenario = { spx: 0, tnx: 0, nflx: 0 };

const predict = (r: Row, s: Scenario) =>
  B.c + B.spx * r[2] * (1 + s.spx / 100) + B.nflx * r[3] * (1 + s.nflx / 100) + B.tnx * (r[4] + s.tnx);

const path = (vals: number[]) => vals.map((v, i) => `${i ? "L" : "M"}${xOf(i).toFixed(1)} ${yOf(v).toFixed(1)}`).join(" ");

const ACTUAL_PATH = path(ROWS.map((r) => r[1]));
const BASE_PRED = ROWS.map((r) => predict(r, BASE));
const BASE_PATH = path(BASE_PRED);

const usd = (v: number) => `$${v.toFixed(2)}`;
const signedUsd = (v: number) => `${v >= 0 ? "+" : "−"}$${Math.abs(v).toFixed(2)}`;
const signedPct = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(Math.round(v))}%`;
const signedPts = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)} pts`;
const COEFS = [
  { name: "S&P 500", coef: "−0.0040", t: "−4.35", effect: "+100 points → −$0.40" },
  { name: "10-year Treasury yield", coef: "−25.8729", t: "−71.50", effect: "+1 point → −$25.87" },
  { name: "Netflix ($NFLX)", coef: "+0.4885", t: "18.67", effect: "+$10 → +$4.89" },
];

const fmtDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

const PricePlot = memo(function PricePlot({ changed, predPath }: { changed: boolean; predPath: string }) {
  return (
            <svg viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
              {TICKS.map((t) => (
                <line key={t} x1={0} x2={VB_W} y1={yOf(t)} y2={yOf(t)} className="stroke-line" vectorEffect="non-scaling-stroke" />
              ))}
              <path
                d={BASE_PATH}
                fill="none"
                className={cn("stroke-accent transition-opacity duration-200 ease-[var(--ease-out)]", changed ? "opacity-100" : "opacity-0")}
                strokeOpacity={0.5}
                strokeWidth={1.25}
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
              <path d={ACTUAL_PATH} fill="none" className="stroke-fg" strokeOpacity={0.7} strokeWidth={1.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              {/* Direct manipulation: the modeled line follows the slider 1:1. Springing a ~260-point path re-interpolated
                  the whole string every frame and lagged behind the thumb. */}
              <path d={predPath} fill="none" className="stroke-accent" strokeWidth={1.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
  );
});

export default function DisWidget() {
  const [s, setS] = useState<Scenario>(BASE);
  const [hover, setHover] = useState<number | null>(null);
  const changed = s.spx !== 0 || s.tnx !== 0 || s.nflx !== 0;

  const pred = useMemo(() => ROWS.map((r) => predict(r, s)), [s]);
  const predPath = useMemo(() => path(pred), [pred]);

  const idx = hover ?? N - 1;
  const row = ROWS[idx];
  const delta = pred[idx] - BASE_PRED[idx];

  const scrubFrame = useRef(0);
  const pointer = useRef<{ element: HTMLDivElement; x: number } | null>(null);
  useEffect(() => () => cancelAnimationFrame(scrubFrame.current), []);
  const stopScrub = () => {
    cancelAnimationFrame(scrubFrame.current);
    scrubFrame.current = 0;
    pointer.current = null;
    setHover(null);
  };

  // Read layout once per frame, then update only when the nearest week changes.
  const scrub = (e: PointerEvent<HTMLDivElement>) => {
    pointer.current = { element: e.currentTarget, x: e.clientX };
    if (scrubFrame.current) return;
    scrubFrame.current = requestAnimationFrame(() => {
      scrubFrame.current = 0;
      const current = pointer.current;
      if (!current) return;
      const rect = current.element.getBoundingClientRect();
      const frac = Math.min(1, Math.max(0, (current.x - rect.left) / rect.width));
      setHover(Math.round(frac * (N - 1)));
    });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    cancelAnimationFrame(scrubFrame.current);
    scrubFrame.current = 0;
    setHover((h) => Math.min(N - 1, Math.max(0, (h ?? N - 1) + step * (e.shiftKey ? 10 : 1))));
  };

  return (
    <div>
      {/* Readouts */}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <p className="text-[12px] text-fg-3">
            Modeled share price · <span className="text-fg-2">{fmtDate(row[0])}</span>
          </p>
          <RollingNumber value={pred[idx]} format={usd} className="mt-1 block text-[36px] font-semibold leading-none tracking-[-0.03em] text-fg" />
        </div>
        <dl className="flex gap-6 text-[12px]">
          <div>
            <dt className="text-fg-3">Actual close</dt>
            <dd>
              <RollingNumber value={row[1]} format={usd} className="text-[15px] font-medium text-fg" />
            </dd>
          </div>
          <div>
            <dt className="text-fg-3">Scenario vs. fit</dt>
            <dd>
              <RollingNumber
                value={delta}
                format={signedUsd}
                className={cn("text-[15px] font-medium", !changed ? "text-fg" : delta >= 0 ? "text-pass" : "text-fail")}
              />
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-fg-2">
        <span className="flex items-center gap-1.5">
          <span className="h-[1.5px] w-4 rounded-full bg-fg/70" aria-hidden /> Actual
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-[1.5px] w-4 rounded-full bg-accent" aria-hidden /> Modeled
        </span>
        <AnimatePresence>
          {changed && (
            <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={spring} className="flex items-center gap-1.5">
              <span className="h-0 w-4 border-t border-dashed border-accent/60" aria-hidden /> Historical fit
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Chart */}
      <div className="mt-3 flex">
        <div className="relative w-9 shrink-0" aria-hidden>
          {TICKS.map((t) => (
            <span key={t} className="absolute right-2 -translate-y-1/2 text-[10px] text-fg-3" style={{ top: `${pctY(t)}%` }}>
              ${t}
            </span>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div
            role="img"
            tabIndex={0}
            aria-label={`Actual versus modeled Disney share price, February 2021 to February 2026. ${fmtDate(row[0])}: actual ${usd(row[1])}, modeled ${usd(pred[idx])}. Use the arrow keys to move through the weeks.`}
            onPointerMove={scrub}
            onPointerDown={scrub}
            onPointerLeave={stopScrub}
            onKeyDown={onKey}
            onBlur={stopScrub}
            style={{ containerType: "size" }}
            className="relative h-[220px] cursor-crosshair touch-pan-y overflow-hidden rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-[260px]"
          >
            <PricePlot changed={changed} predPath={predPath} />

            {/* The crosshair snaps week to week under the pointer (transform only, no spring to lag behind it);
                only its appearance fades. */}
            <div
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-y-0 left-0 w-px bg-fg/30 transition-opacity duration-150 ease-[var(--ease-out)]",
                hover === null ? "opacity-0" : "opacity-100",
              )}
              style={{ transform: `translateX(${pctX(idx)}cqw)` }}
            />
            {[
              { v: row[1], cls: "bg-fg" },
              { v: pred[idx], cls: "bg-accent" },
            ].map((d, i) => (
              <span
                key={i}
                aria-hidden
                className={cn(
                  "pointer-events-none absolute left-0 top-0 -ml-[4.5px] -mt-[4.5px] size-[9px] rounded-full ring-2 ring-surface transition-opacity duration-150 ease-[var(--ease-out)]",
                  hover === null ? "opacity-0" : "opacity-100",
                  d.cls,
                )}
                style={{ transform: `translate(${pctX(idx)}cqw, ${pctY(d.v)}cqh)` }}
              />
            ))}
          </div>
          <div className="relative mt-2 h-4" aria-hidden>
            {YEARS.map((y) => (
              <span key={y.year} className="absolute -translate-x-1/2 text-[10px] text-fg-3 first:translate-x-0" style={{ left: `${pctX(y.i)}%` }}>
                {y.year}
              </span>
            ))}
          </div>
        </div>
      </div>

      <Drivers s={s} setS={setS} changed={changed} />
      <CoefTable />
    </div>
  );
}

/* Split out and memoized so scrubbing the chart (a re-render per week) doesn't re-render the sliders or the table. */
const Drivers = memo(function Drivers({ s, setS, changed }: { s: Scenario; setS: Dispatch<SetStateAction<Scenario>>; changed: boolean }) {
  return (
    <>
      {/* Drivers: a recessed tray of controls under the chart */}
      <div className="well mt-6 grid gap-5 rounded-[16px] px-4 pb-4 pt-3.5 sm:grid-cols-3 sm:px-5">
        <Slider
          label="S&P 500 index"
          value={s.spx}
          min={-20}
          max={20}
          step={1}
          format={signedPct}
          valueText={`${s.spx} percent versus actual`}
          onChange={(v) => setS((p) => ({ ...p, spx: v }))}
        />
        <Slider
          label="10-year Treasury yield"
          value={s.tnx}
          min={-1.5}
          max={1.5}
          step={0.05}
          format={signedPts}
          valueText={`${s.tnx.toFixed(2)} percentage points versus actual`}
          onChange={(v) => setS((p) => ({ ...p, tnx: Math.round(v * 100) / 100 }))}
        />
        <Slider
          label="Netflix ($NFLX) index"
          value={s.nflx}
          min={-40}
          max={40}
          step={1}
          format={signedPct}
          valueText={`${s.nflx} percent versus actual`}
          onChange={(v) => setS((p) => ({ ...p, nflx: v }))}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setS(BASE)}
          disabled={!changed}
          className="press inline-flex h-9 items-center gap-1.5 rounded-full border border-line-2 px-4 text-[13px] font-medium text-fg hover:bg-fg/[0.06] disabled:pointer-events-none disabled:opacity-40"
        >
          <motion.span animate={{ rotate: changed ? 0 : -180 }} transition={spring} className="inline-flex">
            <RotateCcw size={14} aria-hidden />
          </motion.span>
          Reset
        </button>
        <p className="text-[12px] text-fg-3">
          F-statistic <span className="font-medium text-fg">2,261</span> · p &lt; 0.001
        </p>
      </div>
    </>
  );
});

/* The fitted coefficients the sliders are moving through. Static. */
const CoefTable = memo(function CoefTable() {
  return (
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[440px] text-left text-[12.5px]">
          <caption className="sr-only">Regression coefficients</caption>
          <thead>
            <tr className="border-b border-line text-[11px] text-fg-3">
              <th className="py-2 pr-4 font-normal">Driver</th>
              <th className="py-2 pr-4 text-right font-normal">Coefficient</th>
              <th className="py-2 pr-4 text-right font-normal">t-stat</th>
              <th className="py-2 text-right font-normal">Effect on modeled price</th>
            </tr>
          </thead>
          <tbody>
            {COEFS.map((c) => (
              <tr key={c.name} className="border-b border-line last:border-0">
                <td className="py-2.5 pr-4 text-fg">{c.name}</td>
                <td className="py-2.5 pr-4 text-right text-fg">{c.coef}</td>
                <td className="py-2.5 pr-4 text-right text-fg-2">{c.t}</td>
                <td className="py-2.5 text-right text-fg-2">{c.effect}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
  );
});
