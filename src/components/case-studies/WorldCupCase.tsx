"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { forecaster } from "@/lib/content";
import { cn, spring } from "@/lib/utils";
import { Block, Bullets, CaseBody, CaseHeader, Chips, Section, Stats, Steps } from "./parts";

// Source: LARPING/soccer_forecast.py, run.log, usa_australia_prediction.png (June 2026).

const figure = "rounded-2xl border border-hairline bg-white p-4";

function HoldoutChart() {
  const naive = forecaster.holdout[0].brier;
  const MIN = 0.45;
  const MAX = 0.65;
  return (
    <figure className={figure}>
      <figcaption className="text-[14px] font-medium text-ink">Holdout Brier score (lower is better)</figcaption>
      <p className="text-[12px] text-mute">Trained before 2025, tested on 2025–26 matches</p>
      <ul className="mt-4 space-y-3">
        {forecaster.holdout.map((h, i) => {
          const best = h.model === "Blended";
          return (
            <li key={h.model}>
              <div className="flex items-baseline justify-between text-[13px]">
                <span className={best ? "font-medium text-ink" : "text-slate"}>{h.model}</span>
                <span className="font-mono">
                  <span className="text-ink">{h.brier.toFixed(3)}</span>
                  {i > 0 && <span className="ml-2 text-mute">−{(((naive - h.brier) / naive) * 100).toFixed(0)}%</span>}
                </span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-slate-900/[0.06]">
                <motion.div
                  className={cn("h-full rounded-full", best ? "bg-blue" : i === 0 ? "bg-slate-400" : "bg-[#5E5CE6]/60")}
                  initial={{ width: 0 }}
                  animate={{ width: `${((h.brier - MIN) / (MAX - MIN)) * 100}%` }}
                  transition={{ ...spring, delay: 0.2 + i * 0.06 }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[11.5px] text-mute">Axis starts at 0.45 so the gaps are visible. Log loss: 0.850 blended vs. 1.046 naive.</p>
    </figure>
  );
}

function CalibrationChart() {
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
      <figcaption className="text-[14px] font-medium text-ink">Calibration</figcaption>
      <p className="text-[12px] text-mute">When it says X%, does it happen X% of the time?</p>
      <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto mt-2 w-full max-w-[260px]" role="img" aria-label="Predicted versus actual home-win rate">
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={x(0)} x2={x(1)} y1={y(v)} y2={y(v)} stroke="rgba(15,23,42,0.07)" />
            <text x={pad - 6} y={y(v) + 3} textAnchor="end" className="fill-mute font-mono text-[9px]">
              {v * 100}%
            </text>
            <text x={x(v)} y={S - pad + 14} textAnchor="middle" className="fill-mute font-mono text-[9px]">
              {v * 100}%
            </text>
          </g>
        ))}
        <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} stroke="rgba(15,23,42,0.25)" strokeDasharray="3 4" />
        <motion.polyline
          points={pts.map((p) => `${x(p.pred)},${y(p.actual)}`).join(" ")}
          fill="none"
          stroke="#0071E3"
          strokeWidth={1.75}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />
        {pts.map((p, i) => (
          <circle
            key={p.bin}
            cx={x(p.pred)}
            cy={y(p.actual)}
            r={3 + (p.n / maxN) * 4}
            fill={hover === i ? "#0071E3" : "#fff"}
            stroke="#0071E3"
            strokeWidth={1.75}
            className="cursor-pointer"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onClick={() => setHover(i)}
          />
        ))}
      </svg>
      <p className="mt-1 min-h-8 text-center text-[12.5px] text-slate">
        {h ? (
          <>
            Predicted <span className="font-mono text-ink">{Math.round(h.pred * 100)}%</span>, happened{" "}
            <span className="font-mono text-blue">{Math.round(h.actual * 100)}%</span> ({h.n} matches)
          </>
        ) : (
          "Dashed line is perfect calibration. Hover a point."
        )}
      </p>
    </figure>
  );
}

function ScorelineHeatmap() {
  const grid = forecaster.usaAus.slice(0, 6).map((r) => r.slice(0, 6));
  const max = Math.max(...grid.flat());
  const [hover, setHover] = useState<[number, number] | null>(null);
  const cell = hover ? grid[hover[0]][hover[1]] : null;
  return (
    <figure className={figure}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <figcaption className="text-[14px] font-medium text-ink">USA vs. Australia, June 19, 2026</figcaption>
        <a href={forecaster.figureHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[12px] text-link">
          Original figure <ArrowUpRight size={12} aria-hidden />
        </a>
      </div>
      <p className="text-[12px] text-mute">Pre-match scoreline probabilities (%), Dixon-Coles adjusted. Rows: USA goals. Columns: Australia goals.</p>
      <div className="mt-4 grid grid-cols-[18px_repeat(6,minmax(0,1fr))] gap-1" onMouseLeave={() => setHover(null)}>
        <span />
        {grid[0].map((_, c) => (
          <span key={c} className="text-center font-mono text-[10px] text-mute">
            {c}
          </span>
        ))}
        {grid.map((row, r) => (
          <div key={r} className="contents">
            <span className="self-center text-center font-mono text-[10px] text-mute">{r}</span>
            {row.map((v, c) => (
              <button
                key={c}
                type="button"
                onMouseEnter={() => setHover([r, c])}
                onFocus={() => setHover([r, c])}
                aria-label={`USA ${r}, Australia ${c}: ${v}%`}
                className={cn(
                  "grid aspect-square place-items-center rounded-md font-mono text-[10px] transition-transform hover:scale-110",
                  v / max > 0.55 ? "text-white" : "text-ink",
                )}
                style={{ background: `rgba(0,113,227,${0.06 + (v / max) * 0.88})` }}
              >
                {v >= 1 ? v.toFixed(0) : ""}
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-3 min-h-5 text-center text-[12.5px] text-slate">
        {hover && cell !== null ? (
          <>
            USA {hover[0]}–{hover[1]} Australia: <span className="font-mono text-ink">{cell.toFixed(1)}%</span>
          </>
        ) : (
          "Most likely: 1–1 at 12.9%."
        )}
      </p>
    </figure>
  );
}

export default function WorldCupCase() {
  return (
    <CaseBody>
      <CaseHeader
        eyebrow="Sports Forecasting"
        title="World Cup Match Forecaster"
        intro="A forecaster for international soccer that blends a Poisson rating model with a Random Forest, then simulates each match 500,000 times."
      />
      <Stats
        items={[
          { value: "0.498", label: "Holdout Brier score" },
          { value: "0.630", label: "Naive baseline" },
          { value: "21%", label: "Improvement on the baseline" },
          { value: "500K", label: "Simulations per match" },
        ]}
      />
      <Section title="How it works">
        <Steps
          steps={[
            {
              label: "RATE",
              title: "Recent, opponent-adjusted ratings",
              body: "A time-decayed Poisson model in the Dixon-Coles tradition. Old matches barely count, and who you played matters as much as the score.",
            },
            {
              label: "STYLE",
              title: "Goal-level traits",
              body: "Penalty dependence and late-goal share from goal-level data, shrunk toward the average when a team's sample is thin.",
            },
            {
              label: "BLEND",
              title: "Add a Random Forest",
              body: "A scikit-learn Random Forest is blended with the Poisson model. The blend weight is the one that minimizes Brier score.",
            },
            {
              label: "SIM",
              title: "500,000 simulations per match",
              body: "Monte Carlo draws give win, draw and loss probabilities plus the full scoreline distribution.",
            },
          ]}
        />
      </Section>
      <Section title="Out-of-sample results">
        <div className="grid gap-3 sm:grid-cols-2">
          <HoldoutChart />
          <CalibrationChart />
        </div>
        <ScorelineHeatmap />
      </Section>
      <Section title="The honest miss">
        <Bullets
          items={[
            "USA beat Paraguay 4–1 on June 12, 2026. The model had Paraguay as slight favorites, 41% to 31%, and gave the exact 4–1 score less than a 1% chance. It missed, and I left the miss in.",
          ]}
        />
      </Section>
      <Block className="mt-12">
        <Chips items={["Python", "statsmodels", "scikit-learn", "scipy", "pandas", "matplotlib"]} />
      </Block>
    </CaseBody>
  );
}
