"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { PanelLabel } from "@/components/compartments/parts";
import RollingNumber from "@/components/ui/RollingNumber";
import Segmented from "@/components/ui/Segmented";
import Slider from "@/components/ui/Slider";
import { cn, indicator, popIn, spring } from "@/lib/utils";
import data from "../../../content/scraps/chart-data.json";

/*
 * Everything here comes from the Scraps Rebuild Model (content/scraps/chart-data.json + case-study-source.md).
 * Creator maths, as in the model's "Creator Sensitivity" sheet:
 *   sales per sample sent = post rate × videos per creator × sales per video ($) ÷ $24.99
 *   cost per customer     = $14.17 per sample sent ÷ sales per sample   (reproduces every point of sensitivity_curve)
 * A channel passes the gate when it wins a customer for less than the customer is worth ($11.60 through a creator).
 * Outcomes are the model's named cases; nothing between them is interpolated.
 */

const PRICE = 24.99;
const COST_PER_SAMPLE = 14.17;
const WORTH_CREATOR = data.sensitivity_reference_lines.customer_worth_creator; // 11.60

type View = "gate" | "waterfall";
type Tier = "benchmark" | "screened";
const SPV: Record<Tier, number> = { benchmark: 14.16, screened: 25.52 };

type ChannelId = "tiktok" | "meta" | "unscreened" | "screened";
const CHANNELS: { id: ChannelId; name: string; cost: number; worth: number; passes: boolean; preset?: { post: number; videos: number; tier: Tier } }[] = [
  { id: "tiktok", name: "TikTok Ads", cost: data.gate[0].cost_to_win, worth: data.gate[0].customer_worth, passes: data.gate[0].passes },
  { id: "meta", name: "Meta Ads", cost: data.gate[1].cost_to_win, worth: data.gate[1].customer_worth, passes: data.gate[1].passes },
  {
    id: "unscreened",
    name: "Creators, unscreened",
    cost: data.gate[2].cost_to_win,
    worth: data.gate[2].customer_worth,
    passes: data.gate[2].passes,
    preset: { post: 30, videos: 3, tier: "benchmark" },
  },
  {
    id: "screened",
    name: "Creators, screened",
    cost: data.gate[3].cost_to_win,
    worth: data.gate[3].customer_worth,
    passes: data.gate[3].passes,
    preset: { post: 90, videos: 6, tier: "screened" },
  },
];

const CASES = data.creator_sensitivity.map((c) => ({
  at: c.sales_per_sample,
  name: c.case.replace("Benchmark, unscreened", "Benchmark"),
  result: c.result === "$353K Year-3 marketing profit" ? "$353K Year-3 marketing profit on $1.41M revenue" : c.result,
}));

const SCALE = 40; // dollars across the channel bars

const usd = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(2)}`;
const two = (v: number) => v.toFixed(2);
const pctFmt = (v: number) => `${Math.round(v)}%`;
const videosFmt = (v: number) => `${Math.round(v)}`;

/** The gate's verdict as text and an icon, not a status pill (STYLE_GUIDE.md §5). Swaps with a short crossfade. */
function Badge({ pass, size = "sm" }: { pass: boolean; size?: "sm" | "lg" }) {
  const Icon = pass ? Check : X;
  return (
    <span className={cn("relative inline-grid justify-items-end", size === "lg" ? "h-8 min-w-[4rem]" : "h-6 min-w-[3rem]")}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={pass ? "pass" : "fail"}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={popIn}
          className={cn(
            "inline-flex items-center gap-1 font-medium",
            size === "lg" ? "text-[15px]" : "text-[12.5px]",
            pass ? "text-pass" : "text-fail",
          )}
        >
          <Icon size={size === "lg" ? 16 : 14} strokeWidth={2.4} aria-hidden />
          {pass ? "Pass" : "Fail"}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Readout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 px-3 py-2.5 first:pl-0">
      <p className="text-[12px] leading-snug text-fg-3">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ channel gate */

function GateView() {
  const [post, setPost] = useState(90);
  const [videos, setVideos] = useState(6);
  const [tier, setTier] = useState<Tier>("screened");
  const [selected, setSelected] = useState<ChannelId | null>("screened");

  const sps = ((post / 100) * videos * SPV[tier]) / PRICE;
  const cac = COST_PER_SAMPLE / sps;
  const pass = cac <= WORTH_CREATOR;
  const reached = CASES.reduce((idx, c, i) => (sps >= c.at - 0.005 ? i : idx), 0);

  const loadPreset = (c: (typeof CHANNELS)[number]) => {
    setSelected(c.id);
    if (c.preset) {
      setPost(c.preset.post);
      setVideos(c.preset.videos);
      setTier(c.preset.tier);
    }
  };

  return (
    <div>
      <PanelLabel right={<span className="text-[12px] text-fg-3">Worth $11.60–$14.88</span>}>Cost to win a customer</PanelLabel>
      <div className="mt-2" role="radiogroup" aria-label="Channel">
        {CHANNELS.map((c) => {
          const on = c.id === selected;
          return (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => loadPreset(c)}
              className="group relative isolate block w-full rounded-xl px-3 py-2.5 text-left"
            >
              {on && <motion.span layoutId="scraps-channel" transition={indicator} className="well absolute inset-0 -z-10 rounded-xl" />}
              <span className="flex items-center gap-3">
                <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-fg">{c.name}</span>
                <span className={cn("text-[13.5px]", c.passes ? "text-pass" : "text-fail")}>{usd(c.cost)}</span>
                <Badge pass={c.passes} />
              </span>
              <span className="relative mt-2 block h-1 rounded-full bg-track">
                {/* Width is fixed; only scaleX animates, so the bar grows on the compositor. */}
                <motion.span
                  className={cn("absolute inset-y-0 left-0 origin-left rounded-full", c.passes ? "bg-pass" : "bg-fail")}
                  style={{ width: `${(c.cost / SCALE) * 100}%` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={spring}
                />
                <span aria-hidden className="absolute -top-1 h-3 w-[2px] rounded-full bg-fg" style={{ left: `${(c.worth / SCALE) * 100}%` }} />
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-1 px-3 text-[12px] text-fg-3">Black tick: what that customer is worth. Bars run to $40.</p>

      {/* Creator simulator */}
      <div className="well mt-5 rounded-[16px] p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[14px] font-medium text-fg">Creator sensitivity</p>
            <p className="text-[12px] text-fg-3">TikTok Shop affiliates, $14.17 per sample sent</p>
          </div>
          <Badge pass={pass} size="lg" />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-5">
          <Slider
            label="Creator post rate"
            value={post}
            min={30}
            max={90}
            step={1}
            format={pctFmt}
            valueText={`${post} percent`}
            onChange={(v) => {
              setPost(v);
              setSelected(null);
            }}
          />
          <Slider
            label="Videos per creator"
            value={videos}
            min={3}
            max={6}
            step={1}
            format={videosFmt}
            onChange={(v) => {
              setVideos(v);
              setSelected(null);
            }}
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] text-fg-2">Sales per video</span>
          <Segmented
            label="Sales per video"
            size="sm"
            value={tier}
            onChange={(v) => {
              setTier(v);
              setSelected(null);
            }}
            options={[
              { value: "benchmark", label: "$14.16 benchmark" },
              { value: "screened", label: "$25.52 screened" },
            ]}
          />
        </div>

        <div className="mt-4 grid grid-cols-3 divide-x divide-line border-y border-line">
          <Readout label="Sales per sample">
            <RollingNumber value={sps} format={two} className="text-[17px] font-medium text-fg" />
          </Readout>
          <Readout label="Cost per customer">
            <RollingNumber value={cac} format={usd} className={cn("text-[17px] font-medium", pass ? "text-pass" : "text-fail")} />
          </Readout>
          <Readout label="Margin each">
            <RollingNumber value={WORTH_CREATOR - cac} format={usd} className={cn("text-[17px] font-medium", pass ? "text-pass" : "text-fail")} />
          </Readout>
        </div>

        <ul className="mt-3 space-y-0.5" aria-label="Modeled outcomes by sales per sample">
          {CASES.map((c, i) => {
            const on = i === reached;
            return (
              <li key={c.name} className="relative isolate grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 rounded-lg px-2.5 py-1.5 text-[12px]">
                {on && <motion.span layoutId="scraps-case" transition={indicator} className="absolute inset-0 -z-10 rounded-lg bg-[var(--pill)] shadow-[var(--elev-pill)]" />}
                <span className={cn(on ? "text-fg" : "text-fg-3")}>{two(c.at)}</span>
                <span className={cn("min-w-0", on ? "text-fg" : "text-fg-2")}>
                  <span className="font-medium">{c.name}</span>
                  <span className={cn(on && (i === 0 ? "text-fail" : "text-pass"))}> · {c.result}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ order waterfall */

const NOTES: Record<string, string> = {
  Collected: "$24.99 for the bin plus $9.99 shipping, paid by the customer.",
  "Unit cost": "US contract manufacturing, about $7.35 landed. $1.70 of that still awaits quotes.",
  Postage: "The largest cost. The $9.99 shipping fee covers it.",
  "Pick and pack": "A third-party warehouse at $3.20 an order (2026 benchmark).",
  Packaging: "The shipping box and inserts.",
  "Payment fee": "Card processing: 2.9% + $0.30.",
  "Kept per order": "Before marketing. With $1.06 of spare-basin profit, a website customer is worth $14.88.",
};

const SHORT: Record<string, string> = {
  Collected: "Order",
  "Unit cost": "Unit",
  Postage: "Postage",
  "Pick and pack": "Pick & pack",
  Packaging: "Box",
  "Payment fee": "Fee",
  "Kept per order": "Kept",
};

const TOP = 36;

// Running totals: each cost bar hangs from the level left by the step before it.
const BARS = (() => {
  const steps = data.order_bridge_per_website_order;
  let running = 0;
  return steps.map((s, i) => {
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
})();

function WaterfallView() {
  const [active, setActive] = useState<number | null>(null);
  const focus = active ?? BARS.length - 1;
  const f = BARS[focus];

  return (
    <div>
      <PanelLabel right={<span className="text-[12px] font-medium text-fg">$34.98 → <span className="text-pass">$13.83 kept</span></span>}>
        One website order
      </PanelLabel>

      <div className="relative mt-5 h-[230px]" onMouseLeave={() => setActive(null)}>
        {[0, 10, 20, 30].map((t) => (
          <div key={t} aria-hidden className="absolute inset-x-0 border-t border-line" style={{ bottom: `${(t / TOP) * 100}%` }}>
            <span className="absolute -top-2 left-0 text-[10px] text-fg-3">${t}</span>
          </div>
        ))}
        <div className="absolute inset-y-0 left-7 right-0 flex items-stretch gap-1.5 sm:gap-2.5">
          {BARS.map((b, i) => {
            const on = i === focus;
            return (
              <button
                key={b.step}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-label={`${b.step}: ${usd(b.value)}`}
                aria-pressed={on}
                className="relative flex-1 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {/* Laid out at its final size; scaleY grows it (totals up from the axis, costs down from where they hang). */}
                <motion.span
                  className={cn(
                    "absolute inset-x-0 rounded-[6px]",
                    b.kind === "cost" ? "origin-top" : "origin-bottom",
                    b.kind === "total" ? "bg-fg" : b.kind === "kept" ? "bg-pass" : "bg-fail/80",
                  )}
                  style={{ height: `${((b.to - b.from) / TOP) * 100}%`, bottom: `${(b.from / TOP) * 100}%` }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  animate={{ opacity: active === null || on ? 1 : 0.35 }}
                  transition={{ ...spring, scaleY: { ...spring, delay: i * 0.05 } }}
                />
                <span className="absolute inset-x-0 text-center text-[10px] font-medium text-fg sm:text-[11px]" style={{ bottom: `calc(${(b.to / TOP) * 100}% + 4px)` }}>
                  {b.kind === "cost" ? `−${Math.abs(b.value).toFixed(2)}` : b.value.toFixed(2)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div aria-hidden className="ml-7 mt-2 flex gap-1.5 sm:gap-2.5">
        {BARS.map((b, i) => (
          <span key={b.step} className={cn("flex-1 text-center text-[10.5px] leading-tight", i === focus ? "text-fg" : "text-fg-3")}>
            {SHORT[b.step]}
          </span>
        ))}
      </div>

      <div className="well mt-5 flex items-start justify-between gap-4 rounded-[16px] p-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={f.step} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={spring} className="min-w-0">
            <p className="text-[14px] font-medium text-fg">
              {f.step} <span className="text-fg-2">{usd(f.value)}</span>
            </p>
            {f.kind !== "total" && <p className="text-[12px] text-fg-3">{((Math.abs(f.value) / BARS[0].value) * 100).toFixed(1)}% of the order</p>}
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-fg-2">{NOTES[f.step]}</p>
          </motion.div>
        </AnimatePresence>
        <div className="shrink-0 text-right">
          <p className="text-[12px] text-fg-3">Left after</p>
          <RollingNumber value={f.after} format={usd} className="text-[20px] font-medium text-fg" />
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
      <Segmented
        kind="tab"
        label="Scraps instrument"
        value={view}
        onChange={setView}
        stretch
        options={[
          { value: "gate", label: "Channel Gate" },
          { value: "waterfall", label: "Order Waterfall" },
        ]}
      />
      <div className="mt-5" role="tabpanel" aria-label={view === "gate" ? "Channel gate" : "Order waterfall"}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={view} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={spring}>
            {view === "gate" ? <GateView /> : <WaterfallView />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
