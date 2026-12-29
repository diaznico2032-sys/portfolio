"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { forecaster } from "@/lib/content";
import { cn } from "@/lib/utils";

// Source: LARPING/soccer_forecast.py, run.log, usa_australia_prediction.png (June 2026).

const figure = "rounded-[20px] bg-white p-5 shadow-[var(--shadow-e2)] ring-1 ring-line sm:p-6";
const RED = "#E5484D";

export function HoldoutChart() {
  const naive = forecaster.holdout[0].brier;
  const MIN = 0.45;
  const MAX = 0.65;
  return (
    <figure className={figure}>
      <figcaption className="text-[15px] font-semibold">Holdout Brier score (lower is better)</figcaption>
      <p className="mt-0.5 text-[13px] text-fg-3">Trained before 2025, tested on 2025–26 matches</p>
      <ul className="mt-5 space-y-3">
        {forecaster.holdout.map((h, i) => (
          <li key={h.model}>
            <div className="flex items-baseline justify-between text-[13px]">
              <span className={h.model === "Blended" ? "font-medium text-fg" : "text-fg-2"}>{h.model}</span>
              <span className="font-mono">
                <span className="text-fg">{h.brier.toFixed(3)}</span>
                {i > 0 && <span className="ml-2 text-fg-3">−{(((naive - h.brier) / naive) * 100).toFixed(0)}%</span>}
              </span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-track">
              <div
                className="h-full rounded-full"
                style={{ width: `${((h.brier - MIN) / (MAX - MIN)) * 100}%`, background: i === 0 ? "var(--fg-3)" : RED, opacity: h.model === "Blended" ? 1 : i === 0 ? 0.5 : 0.45 }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[12px] text-fg-3">Axis starts at 0.45 so the gaps are visible. Log loss: 0.850 blended vs. 1.046 naive.</p>
    </figure>
  );
}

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
    <figure className={figure}>
      <figcaption className="text-[15px] font-semibold">Calibration</figcaption>
      <p className="mt-0.5 text-[13px] text-fg-3">When it says X%, does it happen X% of the time?</p>
      <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto mt-2 w-full max-w-[280px]" role="img" aria-label="Predicted versus actual home-win rate across five probability bins">
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={x(0)} x2={x(1)} y1={y(v)} y2={y(v)} stroke="var(--line)" />
            <text x={pad - 6} y={y(v) + 3} textAnchor="end" className="fill-fg-3 font-mono text-[9px]">{v * 100}%</text>
            <text x={x(v)} y={S - pad + 14} textAnchor="middle" className="fill-fg-3 font-mono text-[9px]">{v * 100}%</text>
          </g>
        ))}
        <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} stroke="var(--fg-3)" strokeOpacity="0.5" strokeDasharray="3 4" />
        <polyline points={pts.map((p) => `${x(p.pred)},${y(p.actual)}`).join(" ")} fill="none" stroke={RED} strokeWidth={1.75} />
        {pts.map((p, i) => (
          <circle key={p.bin} cx={x(p.pred)} cy={y(p.actual)} r={3 + (p.n / maxN) * 4} fill={hover === i ? RED : "#fff"} stroke={RED} strokeWidth={1.75} />
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap justify-center gap-1.5" onMouseLeave={() => setHover(null)}>
        {pts.map((p, i) => (
          <button
            key={p.bin}
            type="button"
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
            className={cn("rounded-full px-2.5 py-1 font-mono text-[11px] ring-1 ring-line transition-colors", hover === i ? "bg-fg text-on-fg" : "text-fg-2 hover:bg-well")}
          >
            {p.bin}
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-10 text-center text-[13px] text-fg-2">
        {h ? (
          <>
            Predicted <span className="font-mono text-fg">{Math.round(h.pred * 100)}%</span>, happened{" "}
            <span className="font-mono text-fg">{Math.round(h.actual * 100)}%</span> ({h.n} matches)
          </>
        ) : (
          "The dashed line is perfect calibration. Pick a bin."
        )}
      </p>
    </figure>
  );
}

export function ScorelineHeatmap() {
  const grid = forecaster.usaAus.slice(0, 6).map((r) => r.slice(0, 6));
  const max = Math.max(...grid.flat());
  const [hover, setHover] = useState<[number, number] | null>(null);
  const cell = hover ? grid[hover[0]][hover[1]] : null;
  return (
    <figure className={figure}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="text-[15px] font-semibold">USA vs. Australia, June 19, 2026</figcaption>
        <a href={forecaster.figureHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[13px] text-accent">
          Original figure <ArrowUpRight size={13} aria-hidden />
        </a>
      </div>
      <p className="mt-0.5 text-[13px] text-fg-3">Pre-match scoreline probabilities (%), Dixon-Coles adjusted. Rows: USA goals. Columns: Australia goals.</p>
      <div className="mt-4 grid grid-cols-[18px_repeat(6,minmax(0,1fr))] gap-1" onMouseLeave={() => setHover(null)}>
        <span />
        {grid[0].map((_, c) => (
          <span key={c} className="text-center font-mono text-[10px] text-fg-3">{c}</span>
        ))}
        {grid.map((row, r) => (
          <div key={r} className="contents">
            <span className="self-center text-center font-mono text-[10px] text-fg-3">{r}</span>
            {row.map((v, c) => (
              <button
                key={c}
                type="button"
                onMouseEnter={() => setHover([r, c])}
                onFocus={() => setHover([r, c])}
                aria-label={`USA ${r}, Australia ${c}: ${v}%`}
                className={cn("grid aspect-square place-items-center rounded-[6px] font-mono text-[10px]", v / max > 0.55 ? "text-white" : "text-fg")}
                style={{ background: `rgb(229 72 77 / ${0.06 + (v / max) * 0.88})` }}
              >
                {v >= 1 ? v.toFixed(0) : ""}
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-3 min-h-5 text-center text-[13px] text-fg-2">
        {hover && cell !== null ? (
          <>
            USA {hover[0]}–{hover[1]} Australia: <span className="font-mono text-fg">{cell.toFixed(1)}%</span>
          </>
        ) : (
          "Most likely: 1–1 at 12.9%. The real result, USA 2–0, had 4.8%."
        )}
      </p>
    </figure>
  );
}
