"use client";

import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import data from "../../../content/scraps/chart-data.json";
import { useInViewOnce } from "./motion";

const usd = (n: number, d = 2) => `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d })}`;

/** Container width in px, so SVG charts keep real 12–14px text at any screen size. */
function useWidth(fallback = 720): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement | null>(null);
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => setW(Math.max(280, Math.round(el.getBoundingClientRect().width)));
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

function Figure({ title, caption, children, on, innerRef }: { title: string; caption?: React.ReactNode; children: React.ReactNode; on: boolean; innerRef?: React.Ref<HTMLElement> }) {
  return (
    <figure ref={innerRef} className={`sc-chart${on ? " is-in" : ""}`}>
      <p className="sc-chart-title">{title}</p>
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* ------------------------------------------------------------------ order bridge */

export function BridgeChart() {
  const [ref, on] = useInViewOnce<HTMLElement>(0.3);
  const steps = data.order_bridge_per_website_order;
  const max = steps[0].value;
  // Running total after each step; a cost bar hangs from the level it drops to.
  const levels = steps.map((_, i) => steps.slice(0, i + 1).reduce((a, s) => a + s.value, 0));
  const rows = steps.map((s, i) => {
    const last = i === steps.length - 1;
    const left = i === 0 || last ? 0 : levels[i];
    const width = i === 0 || last ? s.value : -s.value;
    return { ...s, left: (left / max) * 100, width: (width / max) * 100, kind: i === 0 ? "start" : last ? "end" : "cost" };
  });
  return (
    <Figure
      on={on}
      innerRef={ref}
      title="Where a $34.98 website order goes"
      caption={<>Per website order, modeled. Shipping and unit cost take the most; $13.83 is kept before marketing.</>}
    >
      <ol className="sc-bridge">
        {rows.map((r, i) => (
          <li key={r.step} className={`sc-bridge-row is-${r.kind}`} style={{ "--i": i } as React.CSSProperties}>
            <span className="sc-bridge-label">{r.step}</span>
            <span className="sc-bridge-track">
              <span className="sc-bridge-bar" style={{ left: `${r.left}%`, width: `${r.width}%` }} />
            </span>
            <span className="sc-bridge-val">{usd(r.value)}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* --------------------------------------------------------------------- the gate */

export function GateChart() {
  const [ref, on] = useInViewOnce<HTMLElement>(0.3);
  const rows = data.gate;
  const max = 40;
  return (
    <Figure
      on={on}
      innerRef={ref}
      title="What a customer costs vs. what it's worth"
      caption="A channel passes when the cost to win a customer is below what that customer is worth. Modeled at public 2026 medians; only screened creators pass."
    >
      <div className="sc-legend" aria-hidden>
        <span>
          <i className="k-cost" /> Cost to win a customer
        </span>
        <span>
          <i className="k-worth" /> What the customer is worth
        </span>
      </div>
      <ul className="sc-gate">
        {rows.map((r, i) => (
          <li key={r.channel} className={r.passes ? "is-pass" : "is-fail"} style={{ "--i": i } as React.CSSProperties}>
            <div className="sc-gate-head">
              <span className="sc-gate-name">{r.channel}</span>
              <span className="sc-badge">
                {r.passes ? <Check aria-hidden size={14} strokeWidth={3} /> : <X aria-hidden size={14} strokeWidth={3} />}
                {r.passes ? "PASS" : "FAIL"}
              </span>
            </div>
            <div className="sc-gate-bars">
              <div className="sc-gate-line">
                <span className="sc-hbar k-cost" style={{ width: `${(r.cost_to_win / max) * 100}%` }} />
                <span className="sc-gate-val">{usd(r.cost_to_win)}</span>
              </div>
              <div className="sc-gate-line">
                <span className="sc-hbar k-worth" style={{ width: `${(r.customer_worth / max) * 100}%` }} />
                <span className="sc-gate-val">{usd(r.customer_worth)}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

/* ----------------------------------------------------- creator sensitivity curve */

export function SensitivityChart() {
  const [seenRef, on] = useInViewOnce<HTMLElement>(0.3);
  const [wrapRef, W] = useWidth();
  const mobile = W < 520;
  const H = mobile ? 330 : 380;
  const m = { l: mobile ? 44 : 56, r: mobile ? 12 : 20, t: 28, b: 46 };
  const x0 = 0.5;
  const x1 = 6;
  const y1 = 30;
  const X = (v: number) => m.l + ((v - x0) / (x1 - x0)) * (W - m.l - m.r);
  const Y = (v: number) => H - m.b - (v / y1) * (H - m.t - m.b);
  const curve = data.sensitivity_curve.map((p, i) => `${i ? "L" : "M"}${X(p.sales_per_sample).toFixed(1)},${Y(p.cost_per_customer).toFixed(1)}`).join("");
  const { gate, survival, customer_worth_creator: worth } = data.sensitivity_reference_lines;
  const pts = [
    { key: "Benchmark", x: 0.51, y: 27.79, anchor: "start" as const, dx: 10, dy: 4 },
    { key: "Middle", x: 1.36, y: 10.42, anchor: "start" as const, dx: 10, dy: -22 },
    { key: "Plan", x: 5.51, y: 2.57, anchor: "end" as const, dx: -4, dy: -16, hero: true },
  ];
  const xt = [1, 2, 3, 4, 5, 6];
  const yt = [0, 10, 20, 30];
  return (
    <Figure
      on={on}
      innerRef={seenRef}
      title="Cost to win a customer vs. sales per sample"
      caption="The plan targets 5.51 sales per sample. It survives at 3.29 and breaks even on marketing at 1.22."
    >
      <div ref={wrapRef} className="sc-svg-wrap">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width={W}
          height={H}
          role="img"
          aria-label="Line chart. Cost to win a customer falls from $28.34 at 0.5 sales per sample to $2.36 at 6.0. Dashed lines mark the gate at 1.22 and the survival line at 3.29."
        >
          {/* grid + axes */}
          {yt.map((t) => (
            <g key={t}>
              <line x1={m.l} x2={W - m.r} y1={Y(t)} y2={Y(t)} className="ax-grid" />
              <text x={m.l - 8} y={Y(t) + 4} textAnchor="end" className="ax-text">
                ${t}
              </text>
            </g>
          ))}
          {xt.map((t) => (
            <text key={t} x={X(t)} y={H - m.b + 20} textAnchor="middle" className="ax-text">
              {t}
            </text>
          ))}
          <text x={m.l + (W - m.l - m.r) / 2} y={H - 6} textAnchor="middle" className="ax-title">
            Sales per sample sent
          </text>
          <text transform={`translate(12 ${m.t + (H - m.t - m.b) / 2}) rotate(-90)`} textAnchor="middle" className="ax-title">
            Cost to win a customer
          </text>

          {/* customer worth through a creator */}
          <g className="ch-fade" style={{ "--i": 3 } as React.CSSProperties}>
            <line x1={m.l} x2={W - m.r} y1={Y(worth)} y2={Y(worth)} className="ax-ref" />
            <text x={W - m.r} y={Y(worth) - 6} textAnchor="end" className="ax-text">
              Customer worth {usd(worth)}
            </text>
          </g>

          {/* gate + survival */}
          {[
            { v: gate, label: `Gate ${gate}`, anchor: "start" as const },
            { v: survival, label: `Survival ${survival}`, anchor: "start" as const },
          ].map((l, i) => (
            <g key={l.v} className="ch-fade" style={{ "--i": 3 + i } as React.CSSProperties}>
              <line x1={X(l.v)} x2={X(l.v)} y1={m.t - 6} y2={H - m.b} className="ax-dash" />
              <text x={X(l.v) + 6} y={H - m.b - 8} textAnchor={l.anchor} className="ax-label">
                {l.label}
              </text>
            </g>
          ))}

          {/* the curve traces left to right */}
          <path d={curve} pathLength={1} className="ch-line" fill="none" />

          {/* points */}
          {pts.map((p, i) => (
            <g key={p.key} className="ch-fade" style={{ "--i": 6 + i } as React.CSSProperties}>
              <circle cx={X(p.x)} cy={Y(p.y)} r={p.hero ? 7 : 5.5} className={p.hero ? "pt-hero" : "pt"} />
              <text x={X(p.x) + p.dx} y={Y(p.y) + p.dy} textAnchor={p.anchor} className="ax-label">
                {p.key} {p.x.toFixed(2)}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </Figure>
  );
}

/* --------------------------------------------------------- post rate × videos grid */

const RATES = [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
const VIDEOS = [3, 4, 5, 6];
const PRICE = 24.99;

function Grid({ perVideo }: { perVideo: number }) {
  const { gate, survival } = data.sensitivity_reference_lines;
  return (
    <div className="sc-grid-table" data-reveal>
      <table>
        <caption>At {usd(perVideo)} of sales per video</caption>
        <thead>
          <tr>
            <th scope="col">Post rate</th>
            {VIDEOS.map((v) => (
              <th key={v} scope="col">
                {v} videos
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RATES.map((r) => (
            <tr key={r}>
              <th scope="row">{Math.round(r * 100)}%</th>
              {VIDEOS.map((v) => {
                const sps = (r * v * perVideo) / PRICE;
                const cls = sps >= survival ? "c-survive" : sps >= gate ? "c-gate" : "c-fail";
                const tag = sps >= survival ? "clears 3.29" : sps >= gate ? "clears 1.22" : "fails the gate";
                return (
                  <td key={v} className={cls}>
                    {sps.toFixed(2)}
                    <span className="sc-sr"> ({tag})</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SensitivityGrid() {
  return (
    <div className="sc-grid-block">
      <p className="sc-chart-title" data-reveal>
        Sales per sample, by post rate and videos per creator
      </p>
      <div className="sc-legend" aria-hidden data-reveal>
        <span>
          <i className="c-fail" /> Fails the gate (under 1.22)
        </span>
        <span>
          <i className="c-gate" /> Clears 1.22
        </span>
        <span>
          <i className="c-survive" /> Clears 3.29
        </span>
      </div>
      <div className="sc-grid-pair">
        <Grid perVideo={25.52} />
        <Grid perVideo={14.16} />
      </div>
      <p className="sc-fine" data-reveal>
        Each cell is post rate × videos × sales per video ÷ $24.99, modeled. Survival depends on sales per video, not just post rate: at six videos,
        clearing 3.29 takes a 54% post rate at $25.52 a video but 97% at $14.16.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------------- cash */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function CashChart() {
  const [seenRef, on] = useInViewOnce<HTMLElement>(0.3);
  const [wrapRef, W] = useWidth();
  const mobile = W < 520;
  const H = mobile ? 320 : 370;
  const m = { l: mobile ? 48 : 60, r: mobile ? 14 : 24, t: 28, b: 42 };
  const series = data.cash_after_325k_raise_monthly;
  const n = series.length;
  const ymax = 350000;
  const X = (i: number) => m.l + (i / (n - 1)) * (W - m.l - m.r);
  const Y = (v: number) => H - m.b - (v / ymax) * (H - m.t - m.b);
  const line = series.map((p, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(p.cash).toFixed(1)}`).join("");
  const low = series.reduce((a, p, i) => (p.cash < series[a].cash ? i : a), 0);
  const lowRow = series[low];
  const [ly, lm] = lowRow.month.split("-").map(Number);
  const testEnd = 5; // Jan–Jun 2027
  const yticks = [0, 100000, 200000, 300000];
  const xticks = [
    { i: 0, label: "Jan 2027" },
    { i: 12, label: "Jan 2028" },
    { i: 24, label: "Jan 2029" },
    { i: 35, label: "Dec 2029" },
  ];
  const lowLabel = `$${Math.round(lowRow.cash / 1000)}K left, ${MONTHS[lm - 1]} ${ly}`;
  const lowX = X(low);
  const labelRight = lowX < W * 0.55;
  return (
    <Figure
      on={on}
      innerRef={seenRef}
      title="Cash in the bank after the $325K raise"
      caption="Monthly company cash, 2027–2029, modeled. The shaded months are the 6-month test; cash bottoms out in May 2028 and recovers from there."
    >
      <div ref={wrapRef} className="sc-svg-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={`Line chart of monthly cash from January 2027 to December 2029. Low point: ${lowLabel}. Ends the period near $327K.`}>
          <rect x={X(0)} y={m.t - 6} width={X(testEnd) - X(0)} height={H - m.b - m.t + 6} className="ch-test" />
          <text x={X(0) + 8} y={m.t + 8} className="ax-label">
            6-month test
          </text>
          {yticks.map((t) => (
            <g key={t}>
              <line x1={m.l} x2={W - m.r} y1={Y(t)} y2={Y(t)} className="ax-grid" />
              <text x={m.l - 8} y={Y(t) + 4} textAnchor="end" className="ax-text">
                {t === 0 ? "$0" : `$${t / 1000}K`}
              </text>
            </g>
          ))}
          {xticks.map((t) => (
            <text key={t.label} x={X(t.i)} y={H - m.b + 20} textAnchor={t.i === 0 ? "start" : t.i === 35 ? "end" : "middle"} className="ax-text">
              {t.label}
            </text>
          ))}
          <path d={line} pathLength={1} className="ch-line" fill="none" />
          <g className="ch-fade" style={{ "--i": 7 } as React.CSSProperties}>
            <line x1={lowX} x2={lowX} y1={Y(lowRow.cash)} y2={H - m.b} className="ax-dash" />
            <circle cx={lowX} cy={Y(lowRow.cash)} r={7} className="pt-hero" />
            <text x={lowX + (labelRight ? 12 : -12)} y={Y(lowRow.cash) + 30} textAnchor={labelRight ? "start" : "end"} className="ax-label is-strong">
              {lowLabel}
            </text>
          </g>
        </svg>
      </div>
    </Figure>
  );
}
