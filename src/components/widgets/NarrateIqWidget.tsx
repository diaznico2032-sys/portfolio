"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useMemo, useState } from "react";
import { PanelLabel } from "@/components/compartments/parts";
import RollingNumber from "@/components/ui/RollingNumber";
import { cn, spring } from "@/lib/utils";

/*
 * Sample data only: NarrateIQ is pre-launch and has never run on a live client account.
 * Google Ads and Meta connectors are written; TikTok and Klaviyo fetchers exist but fall back to sample data.
 * The normalization shown (micros to dollars, strings to numbers, recomputing CPA and ROAS from raw counts,
 * overriding a platform figure that is off by more than 2%, no ROAS for TikTok, email kept out of ad spend) is what
 * the normalizer in NARRATEIQ_RESUME_AUDIT.md does.
 */

type SourceId = "google" | "meta" | "tiktok" | "klaviyo";

type Source = {
  id: SourceId;
  name: string;
  built: boolean;
  color: string;
  spend: number;
  conversions: number;
  value: number | null;
  note: string;
};

const SOURCES: Source[] = [
  {
    id: "google",
    name: "Google Ads",
    built: true,
    color: "#2997ff",
    spend: 1284.5,
    conversions: 212,
    value: 9540,
    note: "cost_micros 1,284,500,000 → $1,284.50",
  },
  {
    id: "meta",
    name: "Meta Ads",
    built: true,
    color: "#8e8cff",
    spend: 1310.42,
    conversions: 198,
    value: 7326,
    note: "Strings → numbers · reported CPA $7.10 is 7.3% off → $6.62",
  },
  {
    id: "tiktok",
    name: "TikTok Ads",
    built: false,
    color: "#ff5c8a",
    spend: 640,
    conversions: 41,
    value: null,
    note: "No conversion value in the API → ROAS left blank, not estimated",
  },
  {
    id: "klaviyo",
    name: "Klaviyo",
    built: false,
    color: "#32d583",
    spend: 0,
    conversions: 0,
    value: 2860,
    note: "$2,860 attributed → email block, kept out of ad spend",
  },
];

const usd = (v: number) => `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const roasFmt = (v: number) => `${v.toFixed(2)}×`;
const intFmt = (v: number) => `${Math.round(v)}`;

function compute(active: Set<SourceId>) {
  const ads = SOURCES.filter((s) => s.id !== "klaviyo" && active.has(s.id)).map((s) => ({
    ...s,
    cpa: s.spend / s.conversions,
    roas: s.value === null ? null : s.value / s.spend,
  }));
  const spend = ads.reduce((t, a) => t + a.spend, 0);
  const conversions = ads.reduce((t, a) => t + a.conversions, 0);
  const valued = ads.filter((a) => a.value !== null);
  const valuedSpend = valued.reduce((t, a) => t + a.spend, 0);
  const value = valued.reduce((t, a) => t + (a.value ?? 0), 0);
  const sorted = [...ads].sort((x, y) => x.cpa - y.cpa);
  const best = sorted[0];
  const worst = sorted.length > 1 ? sorted[sorted.length - 1] : undefined;
  // One check per normalization step the engine runs for this mix of sources.
  const checks =
    (active.has("google") ? 1 : 0) +
    (active.has("meta") ? 2 : 0) +
    (active.has("tiktok") ? 2 : 0) +
    (active.has("klaviyo") ? 1 : 0) +
    (ads.length ? 2 : 0);

  return {
    ads,
    spend,
    cpa: conversions ? spend / conversions : 0,
    roas: valuedSpend ? value / valuedSpend : 0,
    roasPartial: active.has("tiktok") && valued.length > 0,
    checks,
    lead: !best
      ? null
      : worst
        ? `Shift budget from ${worst.name} to ${best.name}: ${usd(best.cpa)} per appointment against ${usd(worst.cpa)}.`
        : `Hold ${best.name} steady at ${usd(best.cpa)} per appointment. No change cleared the significance gate.`,
  };
}

const COLS = "grid grid-cols-[minmax(0,1fr)_4.75rem_3.5rem_3rem] items-baseline gap-x-3 sm:grid-cols-[minmax(0,1fr)_6rem_4.5rem_3.75rem] sm:gap-x-4";

/** The normalization strip: toggle a source and watch the engine rebuild the week's numbers and the report's lead. */
export default function NarrateIqWidget() {
  const [active, setActive] = useState<Set<SourceId>>(() => new Set<SourceId>(["google", "meta"]));
  const r = useMemo(() => compute(active), [active]);

  const toggle = (id: SourceId) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const rows = SOURCES.filter((s) => active.has(s.id));

  return (
    <div>
      <PanelLabel right={<span className="text-[11px] text-fg-3">Toggle a source</span>}>API sources</PanelLabel>
      <div className="mt-3 flex flex-wrap gap-2">
        {SOURCES.map((s) => {
          const on = active.has(s.id);
          return (
            <motion.button
              key={s.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(s.id)}
              whileTap={{ scale: 0.95 }}
              transition={spring}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[13px] font-medium transition-[background-color,border-color,color] duration-200",
                on ? "border-line-2 bg-fg/[0.06] text-fg" : "border-line bg-transparent text-fg-2 hover:text-fg",
              )}
            >
              <motion.span
                aria-hidden
                className="size-2 rounded-full"
                animate={{ backgroundColor: on ? s.color : "rgba(0,0,0,0)", scale: on ? 1 : 0.8 }}
                style={{ boxShadow: `inset 0 0 0 1.5px ${s.color}` }}
                transition={spring}
              />
              {s.name}
            </motion.button>
          );
        })}
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-fg-3">
        Google Ads and Meta connectors are built; TikTok and Klaviyo are scaffolded. Pre-launch, so every figure here is sample data.
      </p>

      <div className="mt-5 overflow-hidden rounded-[18px] border border-line bg-well">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <PanelLabel>Normalized · Week 46</PanelLabel>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] text-fg-2">
            <Check size={13} strokeWidth={2.6} className="text-pass" aria-hidden />
            <RollingNumber value={r.checks} format={intFmt} className="text-fg" /> checks
          </span>
        </div>

        <div role="table" aria-label="Normalized metrics by platform, sample data" className="px-4 pb-1 text-[13px]">
          <div role="row" className={cn(COLS, "py-2.5 text-[11px] text-fg-3")}>
            <span role="columnheader">Platform</span>
            <span role="columnheader" className="text-right">Spend</span>
            <span role="columnheader" className="text-right">CPA</span>
            <span role="columnheader" className="text-right">ROAS</span>
          </div>
          <AnimatePresence initial={false} mode="popLayout">
            {rows.map((s) => {
              const ad = r.ads.find((a) => a.id === s.id);
              return (
                <motion.div
                  key={s.id}
                  role="row"
                  layout
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6, transition: { duration: 0.15 } }}
                  transition={spring}
                  className="border-t border-line py-2.5"
                >
                  <div className={COLS}>
                    <span role="cell" className="flex min-w-0 items-center gap-2 text-fg">
                      <span aria-hidden className="size-1.5 shrink-0 rounded-full" style={{ background: s.color }} />
                      <span className="truncate">{s.name}</span>
                    </span>
                    <span role="cell" className="text-right text-fg">{ad ? usd(ad.spend) : "—"}</span>
                    <span role="cell" className="text-right text-fg">{ad ? usd(ad.cpa) : "—"}</span>
                    <span role="cell" className="text-right text-fg">{ad?.roas != null ? roasFmt(ad.roas) : "—"}</span>
                  </div>
                  <p className="mt-1 truncate pl-3.5 font-mono text-[11px] text-fg-3">{s.note}</p>
                </motion.div>
              );
            })}
          </AnimatePresence>
          {!rows.length && <p className="border-t border-line py-6 text-center text-[13px] text-fg-2">Turn on a source to build the report.</p>}
          <motion.div layout transition={spring} role="row" className={cn(COLS, "border-t border-line-2 py-3 font-medium")}>
            <span role="cell" className="text-fg">
              Blended{r.roasPartial && <span className="font-normal text-fg-3"> · ROAS excl. TikTok</span>}
            </span>
            <span role="cell" className="text-right">
              <RollingNumber value={r.spend} format={usd} className="text-fg" />
            </span>
            <span role="cell" className="text-right">
              <RollingNumber value={r.cpa} format={usd} className="text-fg" />
            </span>
            <span role="cell" className="text-right">
              <RollingNumber value={r.roas} format={roasFmt} className="text-fg" />
            </span>
          </motion.div>
        </div>

        <motion.div layout transition={spring} className="border-t border-line px-4 py-3 text-[12.5px] leading-relaxed">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={r.lead ?? "none"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={spring}
            >
              <span className="text-fg-3">Report opens with </span>
              <span className="text-fg">{r.lead ?? "nothing yet: no ad data."}</span>
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
