"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { forecaster } from "@/lib/content";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ Holdout Brier scores */

export function HoldoutChart() {
  const naive = forecaster.holdout[0].brier;
  const MIN = 0.45;
  const MAX = 0.65;
  const w = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;

  return (
    <figure className="rounded-xl border border-hairline bg-obsidian/40 p-4">
      <figcaption className="text-sm font-medium text-zinc-100">Holdout Brier score (lower is better)</figcaption>
      <p className="mt-0.5 text-xs text-zinc-500">Trained before 2025, tested on 2025–26 matches</p>
      <ul className="mt-4 space-y-3">
        {forecaster.holdout.map((h, i) => {
          const best = h.model === "Blended";
          const gain = ((naive - h.brier) / naive) * 100;
          return (
            <li key={h.model}>
              <div className="flex items-baseline justify-between text-xs">
                <span className={best ? "font-medium text-zinc-100" : "text-zinc-400"}>{h.model}</span>
                <span className="font-mono">
                  <span className={best ? "text-gold" : "text-zinc-300"}>{h.brier.toFixed(3)}</span>
                  {i > 0 && <span className="ml-2 text-zinc-500">−{gain.toFixed(0)}%</span>}
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/[0.05]">
                <motion.div
                  className={cn("h-full rounded-full", best ? "bg-gold" : i === 0 ? "bg-zinc-600" : "bg-azure/70")}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${w(h.brier)}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, type: "spring", stiffness: 110, damping: 20 }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[11px] text-zinc-600">Axis starts at 0.45 so the gaps are visible. Log loss: 0.850 blended vs 1.046 naive.</p>
    </figure>
  );
}

/* -------------------------------------------------------------------- Calibration plot */

export function CalibrationChart() {
  const S = 220;
  const pad = 30;
  const x = (v: number) => pad + v * (S - pad - 10);
  const y = (v: number) => S - pad - v * (S - pad - 10);
  const pts = forecaster.calibration;
  const maxN = Math.max(...pts.map((p) => p.n));
  const [hover, setHover] = useState<number | null>(null);
  const h = hover !== null ? pts[hover] : null;

  return (
    <figure className="rounded-xl border border-hairline bg-obsidian/40 p-4">
      <figcaption className="text-sm font-medium text-zinc-100">Calibration</figcaption>
      <p className="mt-0.5 text-xs text-zinc-500">When it says X%, does it happen X% of the time?</p>
      <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto mt-2 w-full max-w-[260px]" role="img" aria-label="Calibration plot of predicted versus actual home-win rate">
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={x(0)} x2={x(1)} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,0.06)" />
            <text x={pad - 6} y={y(v) + 3} textAnchor="end" className="fill-zinc-600 font-mono text-[9px]">
              {v * 100}%
            </text>
            <text x={x(v)} y={S - pad + 14} textAnchor="middle" className="fill-zinc-600 font-mono text-[9px]">
              {v * 100}%
            </text>
          </g>
        ))}
        <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 4" />
        <motion.polyline
          points={pts.map((p) => `${x(p.pred)},${y(p.actual)}`).join(" ")}
          fill="none"
          stroke="#FBBF16"
          strokeWidth={1.5}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />
        {pts.map((p, i) => (
          <circle
            key={p.bin}
            cx={x(p.pred)}
            cy={y(p.actual)}
            r={3 + (p.n / maxN) * 4}
            fill={hover === i ? "#FBBF16" : "#09090b"}
            stroke="#FBBF16"
            strokeWidth={1.5}
            className="cursor-pointer"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onClick={() => setHover(i)}
          />
        ))}
        <text x={x(0.5)} y={S - 2} textAnchor="middle" className="fill-zinc-500 text-[9px]">
          predicted home win
        </text>
      </svg>
      <p className="mt-1 min-h-8 text-center text-xs text-zinc-400">
        {h ? (
          <>
            Predicted <span className="font-mono text-zinc-100">{Math.round(h.pred * 100)}%</span>, happened{" "}
            <span className="font-mono text-gold">{Math.round(h.actual * 100)}%</span> ({h.n} matches)
          </>
        ) : (
          "Dashed line = perfect. Hover a point."
        )}
      </p>
    </figure>
  );
}

/* --------------------------------------------------------------- Scoreline heatmap */

export function ScorelineHeatmap() {
  const grid = forecaster.usaAus.slice(0, 6).map((r) => r.slice(0, 6));
  const max = Math.max(...grid.flat());
  const [hover, setHover] = useState<[number, number] | null>(null);
  const cell = hover ? grid[hover[0]][hover[1]] : null;

  return (
    <figure className="rounded-xl border border-hairline bg-obsidian/40 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="text-sm font-medium text-zinc-100">USA vs Australia, June 19, 2026</figcaption>
        <a
          href={forecaster.figureHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-white"
        >
          Original figure <ArrowUpRight className="size-3" />
        </a>
      </div>
      <p className="mt-0.5 text-xs text-zinc-500">Pre-match scoreline probabilities (%), Dixon-Coles adjusted</p>

      <div className="mt-4 flex gap-2">
        <div className="flex w-4 items-center justify-center">
          <span className="-rotate-90 whitespace-nowrap text-[10px] text-zinc-500">USA goals</span>
        </div>
        <div className="flex-1">
          <div className="grid grid-cols-[16px_repeat(6,1fr)] gap-1" onMouseLeave={() => setHover(null)}>
            {grid.map((row, r) => (
              <div key={r} className="contents">
                <span className="self-center text-center font-mono text-[10px] text-zinc-500">{r}</span>
                {row.map((v, c) => {
                  const top = v === max;
                  const a = 0.06 + (v / max) * 0.8;
                  return (
                    <motion.button
                      key={c}
                      type="button"
                      aria-label={`USA ${r}, Australia ${c}: ${v}%`}
                      onMouseEnter={() => setHover([r, c])}
                      onFocus={() => setHover([r, c])}
                      onClick={() => setHover([r, c])}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (r + c) * 0.025 }}
                      className={cn(
                        "grid aspect-[2.4] place-items-center rounded-md font-mono text-[10px] transition-shadow sm:text-[11px]",
                        top && "ring-2 ring-gold",
                        hover && hover[0] === r && hover[1] === c && "ring-2 ring-white/70",
                      )}
                      style={{ backgroundColor: `rgba(79,123,255,${a})`, color: v / max > 0.45 ? "#fff" : "#a1a1aa" }}
                    >
                      {v.toFixed(1)}
                    </motion.button>
                  );
                })}
              </div>
            ))}
            <span />
            {grid[0].map((_, c) => (
              <span key={c} className="text-center font-mono text-[10px] text-zinc-500">
                {c}
              </span>
            ))}
          </div>
          <p className="mt-1 text-center text-[10px] text-zinc-500">Australia goals</p>
        </div>
      </div>
      <p className="mt-3 min-h-5 text-xs text-zinc-400">
        {hover && cell !== null ? (
          <>
            USA {hover[0]}–{hover[1]} Australia: <span className="font-mono text-zinc-100">{cell.toFixed(1)}%</span>
          </>
        ) : (
          <>
            Most likely: <span className="text-gold">1–1 at 12.9%</span>. Blended odds: USA 29.1%, draw 27.5%, Australia 43.5%.
          </>
        )}
      </p>
    </figure>
  );
}
