"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import RollingNumber from "@/components/ui/RollingNumber";
import Segmented from "@/components/ui/Segmented";
import Slider from "@/components/ui/Slider";
import { cn, spring } from "@/lib/utils";

/*
 * Presets are real outputs from the Signing Brand Impact model (LARPING/beam, data/signing_grades.parquet, Nov 2026 run).
 * Percentiles are among all 4,965 graded signings. Fees are Transfermarkt figures in euros.
 * The custom scenario does not run the model: it places a hypothetical fee and brand-impact percentile among the
 * 4,926 real signings that have a recorded fee (src/lib/data/beam-signings.json).
 */

type Grade = "A" | "B" | "C" | "D" | "F";
type PresetId = "bellingham" | "messi" | "kane" | "rice";
type Choice = PresetId | "custom";

type Preset = {
  id: PresetId;
  name: string;
  short: string;
  move: string;
  fee: number;
  pct: number;
  lo: number;
  hi: number;
  vfm: Grade;
  dims: [Grade, Grade, Grade, Grade];
  revM: number;
  extrapolated?: boolean;
};

const PRESETS: Preset[] = [
  {
    id: "bellingham",
    name: "Jude Bellingham",
    short: "Bellingham",
    move: "Dortmund → Real Madrid · Jul 2023",
    fee: 127,
    pct: 83.8,
    lo: 77.7,
    hi: 89.3,
    vfm: "C",
    dims: ["B", "B", "A", "C"],
    revM: 1.41,
  },
  {
    id: "messi",
    name: "Lionel Messi",
    short: "Messi",
    move: "PSG → Inter Miami · Jul 2023",
    fee: 0,
    pct: 100,
    lo: 99.8,
    hi: 100,
    vfm: "A",
    dims: ["A", "A", "B", "A"],
    revM: 21.37,
    extrapolated: true,
  },
  {
    id: "kane",
    name: "Harry Kane",
    short: "Kane",
    move: "Tottenham → Bayern Munich · Aug 2023",
    fee: 95,
    pct: 96,
    lo: 94.4,
    hi: 97.2,
    vfm: "B",
    dims: ["A", "A", "F", "C"],
    revM: 3.13,
  },
  {
    id: "rice",
    name: "Declan Rice",
    short: "Rice",
    move: "West Ham → Arsenal · Jul 2023",
    fee: 116.6,
    pct: 58.7,
    lo: 53.2,
    hi: 64.2,
    vfm: "D",
    dims: ["C", "C", "A", "D"],
    revM: 0.36,
  },
];

const DIM_LABELS = ["Awareness", "Loyalty", "Perceived quality", "Associations"];
const ALL_MEDIAN = 49.9;
const PEERS = 200;

type Data = { n: number; f: number[]; p: number[]; v: string };

// The model's grade bands: A top 10%, B next 20%, C middle 30%, D next 25%, F bottom 15%.
const gradeOf = (pct: number): Grade => (pct >= 90 ? "A" : pct >= 70 ? "B" : pct >= 40 ? "C" : pct >= 15 ? "D" : "F");

const gradeTone = (g: Grade) =>
  g === "A" || g === "B" ? "text-pass" : g === "C" ? "text-ink" : g === "D" ? "text-amber" : "text-fail";

function lowerBound(a: number[], x: number) {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function analyse(d: Data, fee: number, pct: number) {
  const n = d.f.length;
  const below = lowerBound(d.f, fee);
  const ties = lowerBound(d.f, fee + 1e-9) - below;
  const feePct = ((below + ties / 2) / n) * 100;

  // The 200 signings closest in fee (two pointers out from the insertion point).
  let lo = below;
  let hi = below;
  while (hi - lo < PEERS) {
    if (lo === 0) hi++;
    else if (hi === n) lo--;
    else if (fee - d.f[lo - 1] <= d.f[hi] - fee) lo--;
    else hi++;
  }
  const peerP = d.p.slice(lo, hi);
  const sorted = [...peerP].sort((a, b) => a - b);
  const median = (sorted[PEERS / 2 - 1] + sorted[PEERS / 2]) / 2;
  const beats = (peerP.reduce((s, p) => s + (p < pct ? 1 : p === pct ? 0.5 : 0), 0) / PEERS) * 100;

  // Typical value-for-money grade: the most common grade among the 50 fee peers closest in brand impact.
  const near = peerP
    .map((p, i) => ({ dist: Math.abs(p - pct), g: d.v[lo + i] }))
    .filter((x) => x.g !== "-")
    .sort((a, b) => a.dist - b.dist)
    .slice(0, 50);
  const counts = new Map<string, number>();
  for (const x of near) counts.set(x.g, (counts.get(x.g) ?? 0) + 1);
  const typicalVfm = ([...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "C") as Grade;

  return { feePct, median, beats, typicalVfm, range: [d.f[lo], d.f[hi - 1]] as const };
}

const fmtFee = (v: number) => (v < 0.05 ? "€0" : `€${v.toFixed(1)}M`);
const fmtPct = (v: number) => v.toFixed(1);
const fmtShare = (v: number) => (v >= 99.5 && v < 100 ? `${v.toFixed(1)}%` : `${Math.round(v)}%`);
const fmtFeeShort = (v: number) => (v < 0.05 ? "€0" : `€${Math.round(v)}M`);

/* ------------------------------------------------------------------ gauge */

const RINGS = [
  { r: 92, color: "#0071E3", label: "Brand impact percentile" },
  { r: 72, color: "#5E5CE6", label: "Beats fee peers" },
  { r: 52, color: "#0F172A", label: "Fee percentile" },
] as const;

const CIRC = 2 * Math.PI * RINGS[0].r;

function Gauge({ values, range, grade }: { values: [number, number, number]; range: [number, number] | null; grade: Grade }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[240px]">
      <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90" aria-hidden>
        {RINGS.map((ring, i) => (
          <g key={ring.r}>
            <circle cx="110" cy="110" r={ring.r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="12" />
            {i === 0 && (
              <motion.circle
                cx="110"
                cy="110"
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeOpacity={0.22}
                strokeWidth="12"
                initial={false}
                animate={{
                  strokeDasharray: `${range ? (Math.max(range[1] - range[0], 0.6) / 100) * CIRC : 0} ${CIRC}`,
                  strokeDashoffset: range ? (-range[0] / 100) * CIRC : 0,
                  opacity: range ? 1 : 0,
                }}
                transition={spring}
              />
            )}
            <motion.circle
              cx="110"
              cy="110"
              r={ring.r}
              fill="none"
              stroke={ring.color}
              strokeWidth={i === 0 ? 6 : 12}
              strokeLinecap="round"
              initial={false}
              animate={{ pathLength: Math.max(values[i], 0.4) / 100 }}
              transition={spring}
            />
          </g>
        ))}
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={grade}
              initial={{ opacity: 0, scale: 0.6, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: -6 }}
              transition={spring}
              className={cn("block text-[40px] font-semibold leading-none tracking-tight", gradeTone(grade))}
            >
              {grade}
            </motion.span>
          </AnimatePresence>
          <span className="mt-1 block text-[11px] text-slate">Brand grade</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ widget */

export default function BeamWidget() {
  const [choice, setChoice] = useState<Choice>("bellingham");
  const [fee, setFee] = useState(PRESETS[0].fee);
  const [pct, setPct] = useState(PRESETS[0].pct);
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    let live = true;
    import("@/lib/data/beam-signings.json").then((m) => {
      if (live) setData(m.default as Data);
    });
    return () => {
      live = false;
    };
  }, []);

  const preset = PRESETS.find((p) => p.id === choice) ?? null;
  const stats = useMemo(() => (data ? analyse(data, fee, pct) : null), [data, fee, pct]);
  const grade = gradeOf(pct);

  const pick = (c: Choice) => {
    setChoice(c);
    const p = PRESETS.find((x) => x.id === c);
    if (p) {
      setFee(p.fee);
      setPct(p.pct);
    }
  };

  const options = [
    ...PRESETS.map((p) => ({ value: p.id as Choice, label: p.short, ariaLabel: p.name })),
    { value: "custom" as Choice, label: "Custom" },
  ];

  const ringValues: [number, number, number] = [pct, stats?.beats ?? 0, stats?.feePct ?? 0];
  const vfm = preset ? preset.vfm : stats?.typicalVfm;

  return (
    <div>
      <div className="no-scrollbar -mx-1 overflow-x-auto px-1">
        <Segmented label="Signing" options={options} value={choice} onChange={pick} size="sm" />
      </div>

      <div className="mt-5 min-h-[44px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={choice}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={spring}
          >
            <p className="text-[17px] font-medium text-ink">{preset ? preset.name : "Custom scenario"}</p>
            <p className="text-[13px] text-slate">
              {preset
                ? preset.move
                : "A hypothetical signing, placed among the 4,926 real signings with a recorded fee."}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 grid gap-8 @2xl:grid-cols-[minmax(0,240px)_1fr] @2xl:gap-8">
        {/* Gauge + legend */}
        <div>
          <Gauge values={ringValues} range={preset ? [preset.lo, preset.hi] : null} grade={grade} />
          <ul className="mt-5 space-y-2">
            {RINGS.map((ring, i) => (
              <li key={ring.label} className="flex items-center justify-between gap-3 text-[13px]">
                <span className="flex items-center gap-2 text-slate">
                  <span className="size-2 rounded-full" style={{ background: ring.color }} aria-hidden />
                  {ring.label}
                </span>
                {i === 0 || stats ? (
                  <RollingNumber value={ringValues[i]} format={i === 0 ? fmtPct : fmtShare} className="text-[13px] text-ink" />
                ) : (
                  <span className="font-mono text-[13px] text-mute">…</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Controls + readouts */}
        <div className="min-w-0">
          <div className="space-y-5 rounded-[20px] bg-frame-2 p-5">
            <Slider
              label="Transfer fee (acquisition cost)"
              value={fee}
              min={0}
              max={150}
              step={0.5}
              format={fmtFee}
              valueText={fee < 0.05 ? "Free transfer" : `${fee} million euros`}
              onChange={(v) => {
                setChoice("custom");
                setFee(v);
              }}
            />
            <Slider
              label="Brand impact percentile"
              value={pct}
              min={0}
              max={100}
              step={0.1}
              format={fmtPct}
              valueText={`${pct.toFixed(1)} percentile`}
              onChange={(v) => {
                setChoice("custom");
                setPct(v);
              }}
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 @3xl:grid-cols-4">
            <Readout label="Acquisition cost">
              <RollingNumber value={fee} format={fmtFee} className="text-[17px] text-ink" />
            </Readout>
            <Readout label="Brand grade">
              <span className={cn("font-mono text-[17px]", gradeTone(grade))}>{grade}</span>
            </Readout>
            <Readout label={preset ? "Value for money" : "Typical value grade"}>
              <span className={cn("font-mono text-[17px]", vfm ? gradeTone(vfm) : "text-mute")}>{vfm ?? "…"}</span>
            </Readout>
            <Readout label={preset ? "Brand revenue / yr" : "Fee peers"}>
              {preset ? (
                <span className="font-mono text-[17px] text-ink">
                  €{preset.revM >= 1 ? `${preset.revM.toFixed(1)}M` : `${Math.round(preset.revM * 1000)}K`}
                  {preset.extrapolated && <span className="text-mute">*</span>}
                </span>
              ) : (
                <span className="font-mono text-[15px] text-ink">
                  {stats ? `${fmtFeeShort(stats.range[0])}–${fmtFeeShort(stats.range[1])}` : "…"}
                </span>
              )}
            </Readout>
          </div>

          {/* Comparison bars */}
          <div className="mt-6">
            <p className="text-[13px] text-slate">Brand impact percentile, compared</p>
            <div className="mt-3 space-y-3">
              <Bar label={preset ? preset.short : "This signing"} value={pct} color="#0071E3" />
              <Bar label={`Median of ${PEERS} fee peers`} value={stats?.median ?? 0} color="#5E5CE6" pending={!stats} />
              <Bar label="Median of all 4,965" value={ALL_MEDIAN} color="rgba(0,0,0,0.28)" />
            </div>
          </div>

          {/* Dimension grades (presets only) */}
          <AnimatePresence initial={false}>
            {preset && (
              <motion.ul
                key="dims"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={spring}
                className="grid grid-cols-2 gap-2 overflow-hidden pt-5 @3xl:grid-cols-4"
              >
                {preset.dims.map((g, i) => (
                  <li key={DIM_LABELS[i]} className="flex items-center justify-between rounded-xl bg-frame-2 px-3 py-2 text-[12px]">
                    <span className="text-slate">{DIM_LABELS[i]}</span>
                    <motion.span
                      key={`${preset.id}-${i}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...spring, delay: i * 0.04 }}
                      className={cn("font-mono font-medium", gradeTone(g))}
                    >
                      {g}
                    </motion.span>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      <p className="mt-6 text-[12px] leading-relaxed text-mute">
        Fees are Transfermarkt figures. Grades are from the November 2026 model run. The pale arc is the likely range from
        200 re-scorings. Fee peers are the {PEERS} real signings closest in fee. Custom grades use the model&apos;s
        percentile bands; the value grade is the most common one among similar real signings.
        {preset?.extrapolated && " *Club revenue outside the Deloitte Money League is extrapolated."}
      </p>
    </div>
  );
}

function Readout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-white/80 bg-white/75 px-3 py-2.5">
      <p className="truncate text-[11px] text-slate">{label}</p>
      <div className="mt-0.5">{children}</div>
    </div>
  );
}

function Bar({ label, value, color, pending }: { label: string; value: number; color: string; pending?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,9.5rem)_1fr_3rem] items-center gap-3 text-[13px] @xl:grid-cols-[11rem_1fr_3rem]">
      <span className="truncate text-ink">{label}</span>
      <div className="relative h-2.5 overflow-hidden rounded-full bg-black/[0.06]">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ background: color }}
          initial={false}
          animate={{ width: `${Math.max(value, 0.5)}%` }}
          transition={spring}
        />
      </div>
      {pending ? (
        <span className="text-right font-mono text-[13px] text-mute">…</span>
      ) : (
        <RollingNumber value={value} format={fmtPct} className="text-right text-[13px] text-ink" />
      )}
    </div>
  );
}
