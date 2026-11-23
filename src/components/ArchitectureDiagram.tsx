"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type DiagramStep = { label: string; title: string; body: string };

const W = 800;
const H = 262;
const Y = 112; // main flow line
const NODE_W = 96;
const NODE_H = 58;
const NODES = [170, 300, 430, 560, 690]; // x of FETCH, CHECK, GATE, WRITE, SEND

const SOURCES = [
  { label: "Google Ads API", y: Y - 54 },
  { label: "Meta API", y: Y },
  { label: "CSV export", y: Y + 54 },
];

const BRANCHES = [
  { node: 1, label: "data_quality log", sub: "platform figure off >2%" },
  { node: 2, label: "low-confidence list", sub: "fails z ≥ 1.96 or volume" },
  { node: 4, label: "PDF to dashboard", sub: "plan-gated" },
];

/** The real NarrateIQ pipeline, with the branches that keep it honest. Click a stage for detail. */
export default function ArchitectureDiagram({ steps }: { steps: DiagramStep[] }) {
  const [active, setActive] = useState(2);
  const reduce = useReducedMotion();
  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <div data-no-open>
      <div className="quiet-scroll -mx-1 overflow-x-auto px-1">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="min-w-[640px] w-full"
          role="img"
          aria-label="NarrateIQ pipeline: Google Ads, Meta and CSV sources flow through fetch, check, gate, write and send stages"
        >
          <defs>
            <marker id="arw" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="rgba(251,191,22,0.7)" />
            </marker>
            <marker id="arw-dim" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="rgba(161,161,170,0.6)" />
            </marker>
          </defs>

          {/* Sources → FETCH */}
          {SOURCES.map((s, i) => (
            <g key={s.label}>
              <motion.rect
                x={10}
                y={s.y - 15}
                width={128}
                height={30}
                rx={15}
                fill="#16161a"
                stroke="rgba(255,255,255,0.14)"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
              />
              <text x={74} y={s.y + 4} textAnchor="middle" className="fill-zinc-300 text-[13px]">
                {s.label}
              </text>
              <motion.path
                d={`M138,${s.y} C155,${s.y} 152,${Y} ${NODES[0] - 2},${Y}`}
                fill="none"
                stroke="rgba(79,123,255,0.55)"
                strokeWidth={1.5}
                {...draw(0.15 + i * 0.05)}
              />
            </g>
          ))}

          {/* Main flow connectors */}
          {NODES.slice(0, -1).map((x, i) => (
            <motion.path
              key={x}
              d={`M${x + NODE_W},${Y} L${NODES[i + 1] - 4},${Y}`}
              stroke="rgba(251,191,22,0.55)"
              strokeWidth={1.75}
              markerEnd="url(#arw)"
              {...draw(0.35 + i * 0.12)}
            />
          ))}

          {/* WRITE validate/retry loop */}
          <motion.path
            d={`M${NODES[3] + 70},${Y - NODE_H / 2} C${NODES[3] + 70},${Y - 78} ${NODES[3] + 26},${Y - 78} ${NODES[3] + 26},${Y - NODE_H / 2 - 4}`}
            fill="none"
            stroke="rgba(161,161,170,0.55)"
            strokeDasharray="3 3"
            markerEnd="url(#arw-dim)"
            {...draw(1)}
          />
          <text x={NODES[3] + 48} y={Y - 84} textAnchor="middle" className="fill-zinc-400 font-mono text-[11px]">
            validate 7 sections · retry ≤ 2
          </text>

          {/* Branches */}
          {BRANCHES.map((b, i) => {
            const cx = NODES[b.node] + NODE_W / 2;
            return (
              <g key={b.label}>
                <motion.path
                  d={`M${cx},${Y + NODE_H / 2} L${cx},${Y + 82}`}
                  stroke="rgba(161,161,170,0.5)"
                  strokeDasharray="3 3"
                  markerEnd="url(#arw-dim)"
                  {...draw(0.9 + i * 0.1)}
                />
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 + i * 0.1 }}>
                  <rect x={cx - 60} y={Y + 86} width={120} height={46} rx={8} fill="#111114" stroke="rgba(255,255,255,0.1)" />
                  <text x={cx} y={Y + 105} textAnchor="middle" className="fill-zinc-200 text-[12.5px] font-medium">
                    {b.label}
                  </text>
                  <text x={cx} y={Y + 122} textAnchor="middle" className="fill-zinc-500 text-[11px]">
                    {b.sub}
                  </text>
                </motion.g>
              </g>
            );
          })}

          {/* Stage nodes */}
          {NODES.map((x, i) => {
            const on = i === active;
            return (
              <g
                key={x}
                className="cursor-pointer"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                role="button"
                tabIndex={0}
                aria-label={`${steps[i]?.label}: ${steps[i]?.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
              >
                <motion.rect
                  x={x}
                  y={Y - NODE_H / 2}
                  width={NODE_W}
                  height={NODE_H}
                  rx={12}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    fill: on ? "rgba(251,191,22,0.12)" : "#111114",
                    stroke: on ? "rgba(251,191,22,0.7)" : "rgba(255,255,255,0.16)",
                  }}
                  transition={{ delay: 0.25 + i * 0.1, type: "spring", stiffness: 260, damping: 24 }}
                  style={{ transformOrigin: `${x + NODE_W / 2}px ${Y}px` }}
                  strokeWidth={1.25}
                />
                <text x={x + NODE_W / 2} y={Y - 5} textAnchor="middle" className={cn("font-mono text-[12px]", on ? "fill-gold" : "fill-zinc-400")}>
                  {steps[i]?.label}
                </text>
                <text x={x + NODE_W / 2} y={Y + 14} textAnchor="middle" className="fill-zinc-200 text-[12.5px]">
                  {["Pull data", "Recompute", "Filter noise", "Claude writes", "SendGrid"][i]}
                </text>
              </g>
            );
          })}

          {/* Data pulse */}
          {!reduce && (
            <motion.circle
              r={3.5}
              cy={Y}
              fill="#4F7BFF"
              style={{ filter: "drop-shadow(0 0 6px rgba(79,123,255,0.9))" }}
              initial={{ cx: 140, opacity: 0 }}
              animate={{ cx: [140, NODES[4] + NODE_W], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "linear", delay: 1.4 }}
            />
          )}
        </svg>
      </div>

      <div className="mt-3 min-h-[88px] rounded-xl border border-hairline bg-obsidian/50 p-4" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <p className="text-sm font-medium text-zinc-100">
              <span className="mr-2 font-mono text-xs text-gold">{steps[active]?.label}</span>
              {steps[active]?.title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">{steps[active]?.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
