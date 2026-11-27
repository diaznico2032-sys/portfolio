"use client";

import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useMemo, useState, type KeyboardEvent, type PointerEvent } from "react";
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

const ACTUAL = ROWS.map((r) => r[1]);
const ACTUAL_PATH = path(ACTUAL);
const BASE_PRED = ROWS.map((r) => predict(r, BASE));
const BASE_PATH = path(BASE_PRED);

const usd = (v: number) => `$${v.toFixed(2)}`;
const signedUsd = (v: number) => `${v >= 0 ? "+" : "−"}$${Math.abs(v).toFixed(2)}`;
const signedPct = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(Math.round(v))}%`;
const signedPts = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)} pts`;
const fmtDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

const COEFS = [
  { name: "S&P 500", coef: "−0.0040", t: "−4.35", effect: "+100 points → −$0.40" },
  { name: "10-year Treasury yield", coef: "−25.8729", t: "−71.50", effect: "+1 point → −$25.87" },
  { name: "Netflix (NFLX)", coef: "+0.4885", t: "18.67", effect: "+$10 → +$4.89" },
];

export default function DisWidget() {
  const [s, setS] = useState<Scenario>(BASE);
  const [hover, setHover] = useState<number | null>(null);
  const changed = s.spx !== 0 || s.tnx !== 0 || s.nflx !== 0;

  const pred = useMemo(() => ROWS.map((r) => predict(r, s)), [s]);
  const predPath = useMemo(() => path(pred), [pred]);

  const idx = hover ?? N - 1;
  const row = ROWS[idx];

  const scrub = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setHover(Math.round(frac * (N - 1)));
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    setHover((h) => Math.min(N - 1, Math.max(0, (h ?? N - 1) + step * (e.shiftKey ? 10 : 1))));
  };

  return (
    <div>
      <div className="grid gap-6 @3xl:grid-cols-[minmax(0,1fr)_260px] @3xl:gap-6">
        {/* Chart */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[13px] text-slate">
                Modeled share price ·{" "}
                <span className="font-mono text-ink">{fmtDate(row[0])}</span>
              </p>
              <RollingNumber value={pred[idx]} format={usd} className="mt-1 block text-[34px] font-medium leading-none tracking-tight text-ink" />
            </div>
            <div className="flex gap-5 text-[13px]">
              <div>
                <p className="text-slate">Actual close</p>
                <RollingNumber value={row[1]} format={usd} className="text-[15px] text-ink" />
              </div>
              <div>
                <p className="text-slate">Scenario vs. fit</p>
                <RollingNumber
                  value={pred[idx] - BASE_PRED[idx]}
                  format={signedUsd}
                  className={cn("text-[15px]", !changed ? "text-ink" : pred[idx] >= BASE_PRED[idx] ? "text-pass" : "text-fail")}
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4 text-[12px] text-slate">
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-4 rounded-full bg-ink" aria-hidden /> Actual
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-4 rounded-full bg-blue" aria-hidden /> Modeled
            </span>
            <AnimatePresence>
              {changed && (
                <motion.span
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={spring}
                  className="flex items-center gap-1.5"
                >
                  <span className="h-0 w-4 border-t border-dashed border-blue/60" aria-hidden /> Historical fit
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-3 flex">
            {/* Y axis */}
            <div className="relative w-9 shrink-0" aria-hidden>
              {TICKS.map((t) => (
                <span key={t} className="absolute right-2 -translate-y-1/2 font-mono text-[10px] text-mute" style={{ top: `${pctY(t)}%` }}>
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
                onPointerLeave={() => setHover(null)}
                onKeyDown={onKey}
                onBlur={() => setHover(null)}
                className="relative h-[220px] cursor-crosshair touch-pan-y overflow-hidden rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-blue sm:h-[300px]"
              >
                <svg viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                  {TICKS.map((t) => (
                    <line key={t} x1={0} x2={VB_W} y1={yOf(t)} y2={yOf(t)} stroke="rgba(0,0,0,0.06)" vectorEffect="non-scaling-stroke" />
                  ))}
                  <motion.path
                    d={BASE_PATH}
                    fill="none"
                    stroke="#0071E3"
                    strokeOpacity={0.45}
                    strokeWidth={1.25}
                    strokeDasharray="4 4"
                    vectorEffect="non-scaling-stroke"
                    initial={false}
                    animate={{ opacity: changed ? 1 : 0 }}
                    transition={spring}
                  />
                  <path d={ACTUAL_PATH} fill="none" stroke="#0F172A" strokeWidth={1.6} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                  <motion.path
                    fill="none"
                    stroke="#0071E3"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    initial={false}
                    animate={{ d: predPath }}
                    transition={spring}
                  />
                </svg>

                {/* Crosshair (snaps to the nearest week) */}
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 w-px bg-black/20"
                  initial={false}
                  animate={{ left: `${pctX(idx)}%`, opacity: hover === null ? 0 : 1 }}
                  transition={spring}
                />
                {[
                  { v: row[1], cls: "bg-ink" },
                  { v: pred[idx], cls: "bg-blue" },
                ].map((d, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    className={cn("pointer-events-none absolute -ml-[5px] -mt-[5px] size-2.5 rounded-full ring-2 ring-white", d.cls)}
                    initial={false}
                    animate={{ left: `${pctX(idx)}%`, top: `${pctY(d.v)}%`, opacity: hover === null ? 0 : 1, scale: hover === null ? 0.5 : 1 }}
                    transition={spring}
                  />
                ))}
              </div>
              {/* X axis */}
              <div className="relative mt-2 h-4" aria-hidden>
                {YEARS.map((y) => (
                  <span key={y.year} className="absolute -translate-x-1/2 font-mono text-[10px] text-mute first:translate-x-0" style={{ left: `${pctX(y.i)}%` }}>
                    {y.year}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-4">
          <div className="space-y-5 rounded-[20px] bg-frame-2 p-5">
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
              label="Netflix (NFLX) price"
              value={s.nflx}
              min={-40}
              max={40}
              step={1}
              format={signedPct}
              valueText={`${s.nflx} percent versus actual`}
              onChange={(v) => setS((p) => ({ ...p, nflx: v }))}
            />
            <motion.button
              type="button"
              onClick={() => setS(BASE)}
              disabled={!changed}
              whileTap={changed ? { scale: 0.96 } : undefined}
              transition={spring}
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-white/85 text-[13px] font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-opacity disabled:opacity-45"
            >
              <motion.span animate={{ rotate: changed ? 0 : -180 }} transition={spring} className="inline-flex">
                <RotateCcw size={14} aria-hidden />
              </motion.span>
              Reset to historical baseline
            </motion.button>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { k: "Adj. R²", v: "0.844" },
              { k: "Trading days", v: "1,256" },
              { k: "F-statistic", v: "2,261" },
            ].map((m) => (
              <div key={m.k} className="rounded-xl border border-white/80 bg-white/75 px-2 py-2.5">
                <p className="font-mono text-[15px] text-ink">{m.v}</p>
                <p className="mt-0.5 text-[11px] text-slate">{m.k}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Coefficients */}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-[13px]">
          <thead>
            <tr className="border-b border-hairline text-[12px] text-slate">
              <th className="py-2 pr-4 font-normal">Driver</th>
              <th className="py-2 pr-4 font-normal">Coefficient</th>
              <th className="py-2 pr-4 font-normal">t-stat</th>
              <th className="py-2 font-normal">Effect on modeled price</th>
            </tr>
          </thead>
          <tbody>
            {COEFS.map((c) => (
              <tr key={c.name} className="border-b border-hairline last:border-0">
                <td className="py-2.5 pr-4 text-ink">{c.name}</td>
                <td className="py-2.5 pr-4 font-mono text-ink">{c.coef}</td>
                <td className="py-2.5 pr-4 font-mono text-slate">{c.t}</td>
                <td className="py-2.5 font-mono text-slate">{c.effect}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[12px] leading-relaxed text-mute">
        Coefficients from my statsmodels run on five years of daily closes (Feb 2021 to Feb 2026), plotted weekly. Sliders
        apply a what-if to the whole period: the S&amp;P 500 and Netflix scaled by a percentage, the yield shifted by points.
      </p>
    </div>
  );
}
