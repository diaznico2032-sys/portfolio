"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { cn, springs } from "@/lib/utils";

type Grade = "A" | "B" | "C" | "D" | "F";

type Signing = {
  id: string;
  code: string;
  name: string;
  move: string;
  feeM: number;
  brand: { grade: Grade; pct: number; lo: number; hi: number };
  vfm: { grade: Grade; pct: number };
  dims: { label: string; grade: Grade }[];
  revenueM: number;
  extrapolated?: boolean;
  verdict: string;
};

// Real outputs from the Signing Brand Impact model (data/signing_grades.parquet, Nov 2026 run).
// Percentiles are among all 4,965 graded signings. Fees are Transfermarkt figures.
const SIGNINGS: Signing[] = [
  {
    id: "messi",
    code: "MES",
    name: "Lionel Messi",
    move: "PSG → Inter Miami · Jul 2023",
    feeM: 0,
    brand: { grade: "A", pct: 100, lo: 99.8, hi: 100 },
    vfm: { grade: "A", pct: 99.9 },
    dims: [
      { label: "Awareness", grade: "A" },
      { label: "Loyalty", grade: "A" },
      { label: "Quality", grade: "B" },
      { label: "Assoc.", grade: "A" },
    ],
    revenueM: 21.4,
    extrapolated: true,
    verdict: "No fee, and the top brand grade of all 4,965 signings. The clearest case that the fee alone misprices a signing.",
  },
  {
    id: "kane",
    code: "KAN",
    name: "Harry Kane",
    move: "Tottenham → Bayern · Aug 2023",
    feeM: 95,
    brand: { grade: "A", pct: 96.0, lo: 94.4, hi: 97.2 },
    vfm: { grade: "B", pct: 87.9 },
    dims: [
      { label: "Awareness", grade: "A" },
      { label: "Loyalty", grade: "A" },
      { label: "Quality", grade: "F" },
      { label: "Assoc.", grade: "C" },
    ],
    revenueM: 3.13,
    verdict: "A €95M fee that still grades a B for value. Brand impact lands in the top 5%.",
  },
  {
    id: "bellingham",
    code: "BEL",
    name: "Jude Bellingham",
    move: "Dortmund → Real Madrid · Jul 2023",
    feeM: 127,
    brand: { grade: "B", pct: 83.8, lo: 77.7, hi: 89.3 },
    vfm: { grade: "C", pct: 56.1 },
    dims: [
      { label: "Awareness", grade: "B" },
      { label: "Loyalty", grade: "B" },
      { label: "Quality", grade: "A" },
      { label: "Assoc.", grade: "C" },
    ],
    revenueM: 1.41,
    verdict: "An A for perceived quality but a B for brand. At €127M, value for money drops to a C.",
  },
  {
    id: "rice",
    code: "RIC",
    name: "Declan Rice",
    move: "West Ham → Arsenal · Jul 2023",
    feeM: 116.6,
    brand: { grade: "C", pct: 58.7, lo: 53.2, hi: 64.2 },
    vfm: { grade: "D", pct: 24.6 },
    dims: [
      { label: "Awareness", grade: "C" },
      { label: "Loyalty", grade: "C" },
      { label: "Quality", grade: "A" },
      { label: "Assoc.", grade: "D" },
    ],
    revenueM: 0.36,
    verdict: "Quality went up (A) but brand impact was middling (C). A €116.6M fee pulls value for money down to a D.",
  },
];

const gradeTone = (g: Grade) =>
  g === "A" || g === "B" ? "text-gold" : g === "C" ? "text-zinc-200" : "text-scarlet";

const fmtFee = (m: number) => (m === 0 ? "€0" : `€${m}M`);
const fmtRev = (m: number) => (m >= 1 ? `€${m.toFixed(1)}M` : `€${Math.round(m * 1000)}K`);

export default function InteractiveBeamWidget({ showChart = true }: { showChart?: boolean }) {
  const [sel, setSel] = useState(0);
  const uid = useId();
  const s = SIGNINGS[sel];

  return (
    <div data-no-open className="flex h-full flex-col">
      {/* Selector */}
      <div role="radiogroup" aria-label="Select a signing" className="grid grid-cols-4 rounded-xl border border-hairline bg-obsidian/60 p-1">
        {SIGNINGS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={sel === i}
            aria-label={p.name}
            onClick={() => setSel(i)}
            className={cn(
              "relative isolate rounded-lg px-1 py-1.5 font-mono text-[11px] tracking-[0.1em] transition-colors",
              sel === i ? "text-obsidian" : "text-zinc-400 hover:text-zinc-200",
            )}
          >
            {sel === i && (
              <motion.span
                layoutId={`beam-pill-${uid}`}
                transition={springs.snappy}
                className="absolute inset-0 -z-10 rounded-lg bg-gold shadow-[0_0_18px_-2px_rgba(251,191,22,0.55)]"
              />
            )}
            {p.code}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={s.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-4"
        >
          <p className="text-[15px] font-medium text-zinc-100">{s.name}</p>
          <p className="font-mono text-[11px] text-zinc-500">
            {s.move} · {fmtFee(s.feeM)}
          </p>

          {/* Headline grades */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <GradeCard label="Brand impact" grade={s.brand.grade} />
            <GradeCard label="Value for money" grade={s.vfm.grade} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Percentiles */}
      <div className="mt-4 space-y-3.5">
        <PctBar label="Brand impact percentile" pct={s.brand.pct} lo={s.brand.lo} hi={s.brand.hi} />
        <PctBar label="Value-for-money percentile" pct={s.vfm.pct} />
      </div>

      {/* Dimensions */}
      <ul className="mt-4 grid grid-cols-2 gap-1.5">
        {s.dims.map((d) => (
          <li key={d.label} className="flex items-center justify-between rounded-md bg-white/[0.03] px-2 py-1 font-mono text-[10px]">
            <span className="text-zinc-500">{d.label}</span>
            <motion.span key={s.id + d.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={gradeTone(d.grade)}>
              {d.grade}
            </motion.span>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex items-baseline justify-between font-mono text-[10px] text-zinc-500">
        <span>Brand revenue / yr</span>
        <span className="text-sm text-azure">
          {fmtRev(s.revenueM)}
          {s.extrapolated && <span className="text-zinc-600">*</span>}
        </span>
      </div>

      {showChart && <Scatter selected={sel} onSelect={setSel} />}

      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={s.id + "-v"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-4 border-l-2 border-gold/50 pl-3 text-[13px] leading-relaxed text-zinc-400"
        >
          {s.verdict}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function GradeCard({ label, grade }: { label: string; grade: Grade }) {
  return (
    <div className="flex h-full flex-col justify-between gap-2 rounded-xl border border-hairline bg-obsidian/50 px-3 py-2.5">
      <p className="text-[11px] leading-tight text-zinc-500">{label}</p>
      <motion.p
        key={label + grade}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={springs.snappy}
        className={cn("origin-left font-mono text-3xl font-medium leading-none", gradeTone(grade))}
      >
        {grade}
      </motion.p>
    </div>
  );
}

function PctBar({ label, pct, lo, hi }: { label: string; pct: number; lo?: number; hi?: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs text-zinc-500">{label}</span>
        <span className="font-mono text-xs text-zinc-200">{pct.toFixed(pct >= 99.95 ? 0 : 1)}</span>
      </div>
      <div className="relative mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.05]">
        {lo !== undefined && hi !== undefined && (
          <motion.div
            className="absolute inset-y-0 rounded-full bg-azure/30"
            initial={false}
            animate={{ left: `${lo}%`, width: `${Math.max(hi - lo, 1)}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
          />
        )}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gold shadow-[0_0_12px_rgba(251,191,22,0.5)]"
          initial={false}
          animate={{ width: `${Math.max(pct, 1.5)}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          style={{ opacity: lo !== undefined ? 0.85 : 1 }}
        />
      </div>
      {lo !== undefined && hi !== undefined && (
        <p className="mt-1 font-mono text-[10px] text-zinc-600">
          likely range {lo.toFixed(1)}–{hi.toFixed(0)}
        </p>
      )}
    </div>
  );
}

/** Fee vs. brand impact: the thesis in one picture. */
function Scatter({ selected, onSelect }: { selected: number; onSelect: (i: number) => void }) {
  // Wide viewBox: the chart only renders inside the modal, where it spans ~600px.
  const W = 460;
  const H = 170;
  const pad = { l: 28, r: 14, t: 12, b: 24 };
  const MAXFEE = 130;
  const x = (fee: number) => pad.l + (fee / MAXFEE) * (W - pad.l - pad.r);
  const y = (p: number) => H - pad.b - ((p - 50) / 50) * (H - pad.t - pad.b);

  return (
    <div className="mt-4 hidden rounded-xl border border-hairline bg-obsidian/50 p-3 md:block">
      <p className="mb-1 text-xs text-zinc-500">Fee vs. brand impact</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Scatter plot of brand impact percentile against transfer fee">
        {[50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,0.06)" />
            <text x={pad.l - 6} y={y(v) + 3} textAnchor="end" className="fill-zinc-600 font-mono text-[10px]">
              {v}
            </text>
          </g>
        ))}
        {[0, 65, 130].map((v) => (
          <text
            key={v}
            x={x(v)}
            y={H - 4}
            textAnchor={v === 0 ? "start" : v === MAXFEE ? "end" : "middle"}
            className="fill-zinc-600 font-mono text-[10px]"
          >
            €{v}M
          </text>
        ))}
        {SIGNINGS.map((p, i) => {
          const on = i === selected;
          return (
            <g key={p.id} className="cursor-pointer" onClick={() => onSelect(i)}>
              {on && (
                <motion.circle
                  cx={x(p.feeM)}
                  cy={y(p.brand.pct)}
                  r={11}
                  fill="none"
                  stroke="rgba(251,191,22,0.5)"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={springs.snappy}
                />
              )}
              <circle cx={x(p.feeM)} cy={y(p.brand.pct)} r={on ? 5 : 4} fill={on ? "#FBBF16" : "#3f3f46"} />
              <text
                x={x(p.feeM) + (p.feeM > 100 ? -9 : 9)}
                y={y(p.brand.pct) + 3}
                textAnchor={p.feeM > 100 ? "end" : "start"}
                className={cn("font-mono text-[11px]", on ? "fill-zinc-100" : "fill-zinc-500")}
              >
                {p.code}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
