"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import RollingNumber from "@/components/ui/RollingNumber";
import Segmented from "@/components/ui/Segmented";
import Slider from "@/components/ui/Slider";
import { cn, spring } from "@/lib/utils";
import data from "../../../content/scraps/chart-data.json";

/*
 * Everything here comes from the Scraps Rebuild Model (content/scraps/chart-data.json + case-study-source.md).
 * Creator maths, as in the model's "Creator Sensitivity" sheet:
 *   sales per sample sent = post rate × videos per creator × sales per video ($) ÷ $24.99
 *   cost per customer     = $14.17 per sample sent ÷ sales per sample   (reproduces every point of sensitivity_curve)
 * A channel passes the gate when it wins a customer for less than the customer is worth ($11.60 through a creator).
 */

const PRICE = 24.99;
const COST_PER_SAMPLE = 14.17;
const WORTH_CREATOR = data.sensitivity_reference_lines.customer_worth_creator; // 11.60
const GATE = data.sensitivity_reference_lines.gate; // 1.22
const SURVIVAL = data.sensitivity_reference_lines.survival; // 3.29
const PLAN = 5.51;

type View = "gate" | "waterfall";
type Tier = "benchmark" | "screened";
const SPV: Record<Tier, number> = { benchmark: 14.16, screened: 25.52 };

type ChannelId = "tiktok" | "meta" | "unscreened" | "screened";
const CHANNELS: {
  id: ChannelId;
  name: string;
  cost: number;
  worth: number;
  passes: boolean;
  needs: string;
  preset?: { post: number; videos: number; tier: Tier };
}[] = [
  {
    id: "tiktok",
    name: "TikTok ads",
    cost: data.gate[0].cost_to_win,
    worth: data.gate[0].customer_worth,
    passes: data.gate[0].passes,
    needs: "To pass, TikTok ads must run 2.1× better than the 2026 median: $19.74 or less per purchase vs. the $40.98 benchmark.",
  },
  {
    id: "meta",
    name: "Meta ads",
    cost: data.gate[1].cost_to_win,
    worth: data.gate[1].customer_worth,
    passes: data.gate[1].passes,
    needs: "To pass, Meta ads must run 2.4× better than the median: $20.84 or less per purchase vs. $51.03.",
  },
  {
    id: "unscreened",
    name: "Creators, unscreened",
    cost: data.gate[2].cost_to_win,
    worth: data.gate[2].customer_worth,
    passes: data.gate[2].passes,
    needs: "Benchmark creators post 30% of the time and make 3 videos. That's 0.51 sales per sample sent; the gate needs 1.22.",
    preset: { post: 30, videos: 3, tier: "benchmark" },
  },
  {
    id: "screened",
    name: "Creators, screened",
    cost: data.gate[3].cost_to_win,
    worth: data.gate[3].customer_worth,
    passes: data.gate[3].passes,
    needs: "The plan target: screened creators who post 90% of the time and make about 6 videos each, 5.51 sales per sample.",
    preset: { post: 90, videos: 6, tier: "screened" },
  },
];

const CASES = [
  { at: data.creator_sensitivity[0].sales_per_sample, name: "Benchmark, unscreened", result: "Fails the gate" },
  { at: GATE, name: "Break-even", result: "Just clears the gate" },
  { at: SURVIVAL, name: "Survival line", result: "The $325K raise lasts through 2029" },
  { at: PLAN, name: "Plan target", result: "$353K Year-3 marketing profit on $1.41M revenue" },
];

const usd = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(2)}`;
const two = (v: number) => v.toFixed(2);
const pctFmt = (v: number) => `${Math.round(v)}%`;
const videosFmt = (v: number) => `${Math.round(v)}`;

/* ------------------------------------------------------------------ channel gate */

function Badge({ pass, size = "sm" }: { pass: boolean; size?: "sm" | "lg" }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={pass ? "pass" : "fail"}
        initial={{ scale: 0.5, opacity: 0, rotate: pass ? -12 : 12 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={spring}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-mono font-semibold tracking-[0.06em]",
          size === "lg" ? "h-9 px-4 text-[13px]" : "h-6 px-2.5 text-[10.5px]",
          pass ? "bg-pass/10 text-pass" : "bg-fail/10 text-fail",
        )}
      >
        {pass ? "PASS" : "FAIL"}
      </motion.span>
    </AnimatePresence>
  );
}

function SensitivityChart({ sps }: { sps: number }) {
  const W = 400;
  const H = 200;
  const x = (v: number) => 34 + ((v - 0.5) / 5.5) * (W - 44);
  const y = (v: number) => 12 + (1 - v / 30) * (H - 36);
  const pts: string[] = [];
  for (let v = 0.5; v <= 6.0001; v += 0.05) pts.push(`${x(v).toFixed(1)},${y(COST_PER_SAMPLE / v).toFixed(1)}`);
  const cac = COST_PER_SAMPLE / sps;
  const pass = cac <= WORTH_CREATOR;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Cost per customer falls as sales per sample rise. Current: ${two(sps)} sales per sample, ${usd(cac)} per customer.`}>
      {[0, 10, 20, 30].map((t) => (
        <g key={t}>
          <line x1={34} x2={W - 10} y1={y(t)} y2={y(t)} stroke="rgba(0,0,0,0.06)" />
          <text x={28} y={y(t) + 3.5} textAnchor="end" className="fill-mute font-mono text-[9px]">
            ${t}
          </text>
        </g>
      ))}
      {[1, 2, 3, 4, 5, 6].map((t) => (
        <text key={t} x={x(t)} y={H - 6} textAnchor="middle" className="fill-mute font-mono text-[9px]">
          {t}
        </text>
      ))}
      {/* Worth line */}
      <line x1={34} x2={W - 10} y1={y(WORTH_CREATOR)} y2={y(WORTH_CREATOR)} stroke="#1D8A3A" strokeDasharray="3 3" strokeOpacity={0.6} />
      <text x={W - 12} y={y(WORTH_CREATOR) - 5} textAnchor="end" className="fill-pass text-[9.5px]">
        Worth $11.60
      </text>
      {/* Gate + survival */}
      {[
        { v: GATE, label: "Gate 1.22" },
        { v: SURVIVAL, label: "Survival 3.29" },
      ].map((l) => (
        <g key={l.label}>
          <line x1={x(l.v)} x2={x(l.v)} y1={10} y2={H - 24} stroke="rgba(0,0,0,0.25)" strokeDasharray="2 3" />
          <text x={x(l.v) + 4} y={20} className="fill-slate text-[9.5px]">
            {l.label}
          </text>
        </g>
      ))}
      <polyline points={pts.join(" ")} fill="none" stroke="#0F172A" strokeWidth={1.75} strokeLinejoin="round" />
      <motion.circle
        r={6}
        initial={false}
        animate={{ cx: x(sps), cy: y(cac), fill: pass ? "#1D8A3A" : "#D70015" }}
        transition={spring}
        stroke="#fff"
        strokeWidth={2}
      />
    </svg>
  );
}

function GateView() {
  const [post, setPost] = useState(90);
  const [videos, setVideos] = useState(6);
  const [tier, setTier] = useState<Tier>("screened");
  const [selected, setSelected] = useState<ChannelId | null>("screened");

  const sps = ((post / 100) * videos * SPV[tier]) / PRICE;
  const cac = COST_PER_SAMPLE / sps;
  const pass = cac <= WORTH_CREATOR;
  const reached = CASES.reduce((idx, c, i) => (sps >= c.at - 0.005 ? i : idx), -1);
  const sel = CHANNELS.find((c) => c.id === selected);

  return (
    <div className="grid gap-6 @2xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @2xl:gap-5">
      {/* Channel cards */}
      <div>
        <p className="text-[13px] text-slate">Cost to win a customer vs. what the customer is worth</p>
        <div className="mt-3 space-y-2" role="radiogroup" aria-label="Channel">
          {CHANNELS.map((c) => {
            const on = c.id === selected;
            return (
              <motion.button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => {
                  setSelected(c.id);
                  if (c.preset) {
                    setPost(c.preset.post);
                    setVideos(c.preset.videos);
                    setTier(c.preset.tier);
                  }
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={spring}
                className={cn(
                  "block w-full rounded-2xl border bg-white/75 px-4 py-3 text-left transition-[border-color,box-shadow] duration-200",
                  on ? "border-white bg-white/95 shadow-[var(--shadow-lift)]" : "border-white/70 hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)]",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[14px] font-medium text-ink">{c.name}</span>
                  <Badge pass={c.passes} />
                </div>
                <div className="mt-2 flex items-baseline gap-3 text-[12px] text-slate">
                  <span>
                    <span className={cn("font-mono", c.passes ? "text-pass" : "text-fail")}>{usd(c.cost)}</span> to win
                  </span>
                  <span>
                    worth <span className="font-mono text-ink">{usd(c.worth)}</span>
                  </span>
                </div>
                <div className="relative mt-2 h-1.5 rounded-full bg-black/[0.06]">
                  <motion.div
                    className={cn("absolute inset-y-0 left-0 rounded-full", c.passes ? "bg-pass" : "bg-fail")}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(c.cost / 40) * 100}%` }}
                    viewport={{ once: true }}
                    transition={spring}
                  />
                  <span
                    aria-hidden
                    className="absolute -top-1 h-3.5 w-0.5 rounded-full bg-ink"
                    style={{ left: `${(c.worth / 40) * 100}%` }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={sel?.id ?? "custom"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={spring}
            className="mt-3 text-[13px] leading-relaxed text-slate"
          >
            {sel ? sel.needs : "Custom creator scenario. Pick a creator card to load its case."}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Creator simulator */}
      <div className="rounded-[20px] bg-frame-2 p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[14px] font-medium text-ink">Creator sensitivity</p>
          <Badge pass={pass} size="lg" />
        </div>

        <div className="mt-4 space-y-4">
          <Slider label="Creator post rate" value={post} min={30} max={90} step={1} format={pctFmt} valueText={`${post} percent`} onChange={(v) => { setPost(v); setSelected(null); }} />
          <Slider label="Videos per creator" value={videos} min={3} max={6} step={1} format={videosFmt} onChange={(v) => { setVideos(v); setSelected(null); }} />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[13px] text-slate">Sales per video</span>
            <Segmented
              label="Sales per video"
              size="sm"
              value={tier}
              onChange={(v) => { setTier(v); setSelected(null); }}
              options={[
                { value: "benchmark", label: "$14.16 benchmark" },
                { value: "screened", label: "$25.52 screened" },
              ]}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <Stat label="Sales per sample">
            <RollingNumber value={sps} format={two} className="text-[17px] text-ink" />
          </Stat>
          <Stat label="Cost per customer">
            <RollingNumber value={cac} format={usd} className={cn("text-[17px]", pass ? "text-pass" : "text-fail")} />
          </Stat>
          <Stat label="Margin per customer">
            <RollingNumber value={WORTH_CREATOR - cac} format={usd} className={cn("text-[17px]", pass ? "text-pass" : "text-fail")} />
          </Stat>
        </div>

        <div className="mt-4 rounded-xl bg-white/80 p-3">
          <SensitivityChart sps={sps} />
        </div>

        <ul className="mt-4 space-y-1" aria-label="Modeled cases">
          {CASES.map((c, i) => {
            const on = i === reached;
            return (
              <li key={c.name} className="relative isolate flex items-baseline justify-between gap-3 rounded-lg px-3 py-1.5 text-[12px]">
                {on && <motion.span layoutId="scraps-case" transition={spring} className="absolute inset-0 -z-10 rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]" />}
                <span className={cn("shrink-0 font-mono", on ? "text-ink" : "text-mute")}>{two(c.at)}</span>
                <span className={cn("flex-1", on ? "text-ink" : "text-slate")}>{c.name}</span>
                <span className={cn("text-right", on ? (i === 0 ? "text-fail" : "text-pass") : "text-mute")}>{c.result}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-white/80 px-3 py-2.5">
      <p className="text-[11px] leading-tight text-slate">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ waterfall */

const NOTES: Record<string, string> = {
  Collected: "$24.99 for the bin plus $9.99 shipping, paid by the customer.",
  "Unit cost": "US contract manufacturing, about $7.35 landed per unit. $1.70 of that is still an estimate awaiting quotes.",
  Postage: "Shipping is the largest cost. The $9.99 shipping fee covers it.",
  "Pick and pack": "A third-party warehouse picks and packs at $3.20 an order (2026 benchmark).",
  Packaging: "The shipping box and inserts.",
  "Payment fee": "Website card processing: 2.9% + $0.30.",
  "Kept per order": "Before marketing. Add $1.06 of expected spare-basin profit and a website customer is worth $14.88.",
};

// Running totals for the waterfall: each cost bar hangs from the level left by the step before it.
const BARS = (() => {
  const steps = data.order_bridge_per_website_order;
  let running = 0;
  const bars = steps.map((s, i) => {
    const last = i === steps.length - 1;
    let from: number;
    let to: number;
    if (i === 0 || last) {
      from = 0;
      to = s.value;
      running = s.value;
    } else {
      from = running + s.value;
      to = running;
      running = from;
    }
    return { ...s, from, to, after: last ? s.value : running, kind: i === 0 ? "total" : last ? "kept" : "cost" };
  });
  return bars;
})();

function WaterfallView() {
  const bars = BARS;
  const total = BARS[0].value;
  const [active, setActive] = useState<number | null>(null);


  const focus = active === null ? bars.length - 1 : active;
  const f = bars[focus];

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-[13px] text-slate">One website order, from what the customer pays to what Scraps keeps</p>
        <p className="font-mono text-[13px] text-ink">
          $34.98 → <span className="text-pass">$13.83 kept</span>
        </p>
      </div>

      <div className="relative mt-6 h-[260px] sm:h-[300px]" onMouseLeave={() => setActive(null)}>
        {/* Grid */}
        {[0, 10, 20, 30].map((t) => (
          <div key={t} aria-hidden className="absolute inset-x-0 border-t border-black/[0.05]" style={{ bottom: `${(t / 36) * 100}%` }}>
            <span className="absolute -top-2 left-0 pr-1 font-mono text-[9px] text-mute">${t}</span>
          </div>
        ))}
        <div className="absolute inset-y-0 left-7 right-0 flex items-stretch gap-1.5 sm:gap-3">
          {bars.map((b, i) => {
            const on = i === focus;
            const bottom = (b.from / 36) * 100;
            const height = ((b.to - b.from) / 36) * 100;
            return (
              <button
                key={b.step}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-label={`${b.step}: ${usd(b.value)}`}
                className="group relative flex-1 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-blue"
              >
                <motion.span
                  className={cn(
                    "absolute inset-x-0 rounded-[7px]",
                    b.kind === "total" ? "bg-ink" : b.kind === "kept" ? "bg-pass" : "bg-fail/75",
                  )}
                  initial={{ height: 0, bottom: `${b.kind === "cost" ? (b.to / 36) * 100 : 0}%` }}
                  whileInView={{ height: `${height}%`, bottom: `${bottom}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  animate={{ opacity: active === null || on ? 1 : 0.35, scaleX: on ? 1.04 : 1 }}
                  transition={{ ...spring, height: { ...spring, delay: i * 0.06 }, bottom: { ...spring, delay: i * 0.06 } }}
                />
                <motion.span
                  className="absolute inset-x-0 text-center font-mono text-[9.5px] text-ink sm:text-[11px]"
                  style={{ bottom: `calc(${(b.to / 36) * 100}% + 4px)` }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                >
                  {b.kind === "cost" ? `−${Math.abs(b.value).toFixed(2)}` : b.value.toFixed(2)}
                </motion.span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="ml-7 mt-2 flex gap-1.5 sm:gap-3">
        {bars.map((b, i) => (
          <span key={b.step} className={cn("flex-1 text-center text-[10px] leading-tight sm:text-[12px]", i === focus ? "text-ink" : "text-slate")}>
            {b.step}
          </span>
        ))}
      </div>

      <div className="mt-6 grid gap-3 rounded-[20px] bg-frame-2 p-4 @lg:grid-cols-[1fr_auto] @lg:items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={f.step} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={spring}>
            <p className="text-[14px] font-medium text-ink">
              {f.step} <span className="font-mono text-slate">{usd(f.value)}</span>
              {f.kind !== "total" && <span className="ml-2 text-[12px] text-mute">{((Math.abs(f.value) / total) * 100).toFixed(1)}% of the order</span>}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-slate">{NOTES[f.step]}</p>
          </motion.div>
        </AnimatePresence>
        <div className="sm:text-right">
          <p className="text-[11px] text-slate">Left after this step</p>
          <RollingNumber value={f.after} format={usd} className="text-[20px] text-ink" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ widget */

export default function ScrapsWidget() {
  const [view, setView] = useState<View>("gate");
  return (
    <div>
      <div className="no-scrollbar -mx-1 overflow-x-auto px-1">
        <Segmented
          kind="tab"
          label="Scraps view"
          value={view}
          onChange={setView}
          options={[
            { value: "gate", label: <><span className="@xl:hidden">Channel gate</span><span className="hidden @xl:inline">Channel gate &amp; creator sensitivity</span></> },
            { value: "waterfall", label: <><span className="@xl:hidden">Waterfall</span><span className="hidden @xl:inline">Order waterfall</span></> },
          ]}
        />
      </div>
      <div className="mt-6" role="tabpanel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={spring}
          >
            {view === "gate" ? <GateView /> : <WaterfallView />}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-6 text-[12px] leading-relaxed text-mute">
        Modeled projections from the Scraps Rebuild Model, built on public 2026 benchmarks. Cost per customer assumes $14.17
        per creator sample sent.
      </p>
    </div>
  );
}
