"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Check, Cpu, FileText, Plug } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import RollingNumber from "@/components/ui/RollingNumber";
import Segmented from "@/components/ui/Segmented";
import { cn, spring } from "@/lib/utils";

/*
 * Sample data only: NarrateIQ is pre-launch and has never run on a live client account.
 * Google Ads and Meta connectors are written; TikTok and Klaviyo fetchers exist but fall back to sample data.
 * The engine behaviour shown (micros to dollars, recomputing CPA/CTR/ROAS, overriding a platform figure that is
 * off by more than 2%, no ROAS for TikTok) matches the normalizer described in NARRATEIQ_RESUME_AUDIT.md.
 */

type SourceId = "google" | "meta" | "tiktok" | "klaviyo";
type TabId = "summary" | "roas" | "email";

type AdSource = {
  id: Exclude<SourceId, "klaviyo">;
  name: string;
  built: boolean;
  color: string;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  value: number | null;
  raw: string;
};

const ADS: AdSource[] = [
  {
    id: "google",
    name: "Google Ads",
    built: true,
    color: "#0071E3",
    spend: 1284.5,
    impressions: 30410,
    clicks: 1520,
    conversions: 212,
    value: 9540,
    raw: `"google_ads": {
  "metrics.cost_micros": 1284500000,
  "metrics.impressions": 30410,
  "metrics.clicks": 1520,
  "metrics.conversions": 212.0,
  "metrics.conversions_value": 9540.0
}`,
  },
  {
    id: "meta",
    name: "Meta Ads",
    built: true,
    color: "#5E5CE6",
    spend: 1310.42,
    impressions: 84200,
    clicks: 1180,
    conversions: 198,
    value: 7326,
    raw: `"meta": {
  "spend": "1310.42",
  "impressions": "84200",
  "inline_link_clicks": "1180",
  "actions": [{ "lead": "198" }],
  "action_values": [{ "lead": "7326.00" }],
  "cost_per_action_type": "7.10"
}`,
  },
  {
    id: "tiktok",
    name: "TikTok Ads",
    built: false,
    color: "#1D1D1F",
    spend: 640,
    impressions: 52300,
    clicks: 610,
    conversions: 41,
    value: null,
    raw: `"tiktok": {
  "spend": "640.00",
  "impressions": "52300",
  "clicks": "610",
  "conversion": "41"
}`,
  },
];

const KLAVIYO = {
  name: "Klaviyo",
  color: "#30A46C",
  recipients: 4200,
  openRate: 0.412,
  revenue: 2860,
  raw: `"klaviyo": {
  "campaign": "Spring recall",
  "recipients": 4200,
  "open_rate": 0.412,
  "click_rate": 0.031,
  "attributed_revenue": 2860.0
}`,
};

const SOURCE_PILLS: { id: SourceId; name: string; built: boolean; color: string }[] = [
  ...ADS.map(({ id, name, built, color }) => ({ id, name, built, color })),
  { id: "klaviyo", name: KLAVIYO.name, built: false, color: KLAVIYO.color },
];

const TABS: { value: TabId; label: ReactNode; name: string }[] = [
  { value: "summary", name: "Executive Summary", label: <><span className="sm:hidden">Summary</span><span className="hidden sm:inline">Executive Summary</span></> },
  { value: "roas", name: "Channel ROAS", label: <><span className="sm:hidden">ROAS</span><span className="hidden sm:inline">Channel ROAS</span></> },
  { value: "email", name: "Client Email", label: <><span className="sm:hidden">Email</span><span className="hidden sm:inline">Client Email</span></> },
];

const usd = (v: number) => `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const usd0 = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
const int = (v: number) => Math.round(v).toLocaleString("en-US");
const roasFmt = (v: number) => `${v.toFixed(2)}x`;

/** Tiny JSON tokenizer for syntax colour: keys, strings, numbers. */
function highlight(json: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(json))) {
    if (m.index > last) out.push(json.slice(last, m.index));
    if (m[1] && m[2]) {
      out.push(
        <span key={k++} className="text-ink">
          {m[1]}
        </span>,
        m[2],
      );
    } else if (m[1]) {
      out.push(
        <span key={k++} className="text-[#A2461C]">
          {m[1]}
        </span>,
      );
    } else {
      out.push(
        <span key={k++} className="text-blue">
          {m[3]}
        </span>,
      );
    }
    last = re.lastIndex;
  }
  out.push(json.slice(last));
  return out;
}

function compute(active: Set<SourceId>) {
  const ads = ADS.filter((a) => active.has(a.id)).map((a) => ({
    ...a,
    cpa: a.spend / a.conversions,
    ctr: a.clicks / a.impressions,
    roas: a.value === null ? null : a.value / a.spend,
  }));
  const spend = ads.reduce((s, a) => s + a.spend, 0);
  const conversions = ads.reduce((s, a) => s + a.conversions, 0);
  const valued = ads.filter((a) => a.value !== null);
  const valuedSpend = valued.reduce((s, a) => s + a.spend, 0);
  const value = valued.reduce((s, a) => s + (a.value ?? 0), 0);
  const sorted = [...ads].sort((a, b) => a.cpa - b.cpa);

  const checks: string[] = [];
  if (active.has("google")) checks.push("Google cost_micros → dollars");
  if (active.has("meta") || active.has("tiktok")) checks.push("String fields → numbers");
  if (ads.length) checks.push("CPA, CTR and ROAS recomputed from raw counts");
  if (active.has("meta")) checks.push("Meta CPA 7.10 is off by 7.3% → using 6.62");
  if (active.has("tiktok")) checks.push("TikTok sends no conversion value → ROAS left blank");
  if (active.has("klaviyo")) checks.push("Klaviyo merged into email_marketing");
  if (ads.length) checks.push("CTR changes gated by a two-proportion z-test");

  return {
    ads,
    spend,
    conversions,
    cpa: conversions ? spend / conversions : 0,
    roas: valuedSpend ? value / valuedSpend : 0,
    roasExcludesTiktok: active.has("tiktok") && valued.length > 0,
    best: sorted[0],
    worst: sorted.length > 1 ? sorted[sorted.length - 1] : undefined,
    checks,
    email: active.has("klaviyo"),
  };
}

type Report = ReturnType<typeof compute>;

function recommendation(r: Report) {
  if (!r.best) return null;
  if (!r.worst)
    return (
      <>
        Keep {r.best.name} spend steady. It booked appointments at{" "}
        <span className="font-mono text-ink">{usd(r.best.cpa)}</span> each, and no change this week cleared the
        significance gate.
      </>
    );
  return (
    <>
      Move some budget from {r.worst.name} to {r.best.name}. {r.best.name} is booking appointments at{" "}
      <span className="font-mono text-ink">{usd(r.best.cpa)}</span> each, compared with{" "}
      <span className="font-mono text-ink">{usd(r.worst.cpa)}</span> on {r.worst.name}.
    </>
  );
}

/* ------------------------------------------------------------------ pipeline */

function Node({ icon, title, sub, pulseKey }: { icon: ReactNode; title: string; sub: string; pulseKey: string }) {
  return (
    <motion.div
      key={pulseKey}
      initial={{ scale: 0.97 }}
      animate={{ scale: 1 }}
      transition={spring}
      className="relative z-10 flex items-center gap-3 rounded-2xl border border-hairline bg-white px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] md:min-w-0 md:flex-1"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-frame-2 text-ink">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[14px] font-medium text-ink">{title}</span>
        <span className="block truncate text-[12px] text-slate">{sub}</span>
      </span>
    </motion.div>
  );
}

function Connector({ colors, runKey }: { colors: string[]; runKey: string }) {
  return (
    <div aria-hidden className="relative mx-auto h-8 w-px bg-black/[0.1] md:mx-0 md:h-px md:w-auto md:min-w-10 md:flex-[0.5]">
      <div key={runKey} className="absolute inset-0">
        {colors.map((c, i) => (
          <span
            key={i}
            className="packet absolute -ml-[3px] -mt-[3px] size-1.5 rounded-full"
            style={{ background: c, ["--delay" as string]: `${i * (1.6 / Math.max(colors.length, 1))}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ report tabs */

function Kpi({ label, value, format }: { label: string; value: number; format: (v: number) => string }) {
  return (
    <div className="rounded-xl bg-frame-2 px-3 py-2.5">
      <p className="text-[11px] text-slate">{label}</p>
      <RollingNumber value={value} format={format} className="mt-0.5 block text-[17px] font-medium text-ink" />
    </div>
  );
}

function ReportHeader() {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-hairline pb-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#20453A] text-[11px] font-semibold text-white">
          HP
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-ink">Sunrise Dental · Week 46</p>
          <p className="truncate text-[11px] text-slate">Prepared by Harbor &amp; Pine Digital</p>
        </div>
      </div>
      <span className="shrink-0 rounded-full bg-black/[0.05] px-2 py-0.5 text-[11px] text-slate">Sample data</span>
    </div>
  );
}

function Empty() {
  return <p className="py-10 text-center text-[13px] text-slate">Turn on an ad platform to build the report.</p>;
}

function SummaryTab({ r }: { r: Report }) {
  if (!r.ads.length) return <Empty />;
  return (
    <div>
      <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.08em] text-blue">Recommended action</p>
      <p className="mt-1 text-[14px] leading-relaxed text-ink">{recommendation(r)}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Kpi label="Ad spend" value={r.spend} format={usd} />
        <Kpi label="Appointments" value={r.conversions} format={int} />
        <Kpi label="Blended CPA" value={r.cpa} format={usd} />
        <Kpi label={r.roasExcludesTiktok ? "ROAS (excl. TikTok)" : "Blended ROAS"} value={r.roas} format={roasFmt} />
      </div>
      {r.email && (
        <p className="mt-3 text-[13px] leading-relaxed text-slate">
          Email: the recall campaign reached {int(KLAVIYO.recipients)} patients and drove{" "}
          <span className="font-mono text-ink">{usd0(KLAVIYO.revenue)}</span> in attributed revenue.
        </p>
      )}
      <p className="mt-3 text-[12px] text-mute">+ 5 more sections · HTML email · PDF on the agency dashboard</p>
    </div>
  );
}

function RoasTab({ r }: { r: Report }) {
  if (!r.ads.length) return <Empty />;
  const max = 8;
  return (
    <ul className="mt-4 space-y-4">
      {r.ads.map((a) => (
        <motion.li key={a.id} layout transition={spring}>
          <div className="flex items-baseline justify-between gap-3 text-[13px]">
            <span className="text-ink">{a.name}</span>
            <span className="font-mono text-[12px] text-slate">CPA {usd(a.cpa)}</span>
          </div>
          <div className="mt-1.5 flex items-center gap-3">
            <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-black/[0.06]">
              {a.roas !== null ? (
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{ background: a.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(a.roas / max) * 100}%` }}
                  transition={spring}
                />
              ) : (
                <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(0,0,0,0.08)_0_4px,transparent_4px_8px)]" />
              )}
            </div>
            <span className="w-14 text-right font-mono text-[13px] text-ink">
              {a.roas !== null ? roasFmt(a.roas) : "—"}
            </span>
          </div>
          {a.roas === null && <p className="mt-1 text-[11px] text-slate">TikTok&apos;s API sends no conversion value.</p>}
        </motion.li>
      ))}
      {r.email && (
        <motion.li layout transition={spring} className="flex items-baseline justify-between border-t border-hairline pt-3 text-[13px]">
          <span className="text-ink">Klaviyo email</span>
          <span className="font-mono text-[12px] text-slate">{usd0(KLAVIYO.revenue)} attributed · no ad spend</span>
        </motion.li>
      )}
    </ul>
  );
}

function EmailTab({ r }: { r: Report }) {
  if (!r.ads.length) return <Empty />;
  return (
    <div className="mt-4 text-[13px]">
      <dl className="space-y-1 border-b border-hairline pb-3 text-[12px]">
        <div className="flex gap-2">
          <dt className="w-14 shrink-0 text-slate">From</dt>
          <dd className="truncate text-ink">Harbor &amp; Pine Digital &lt;reports@harborpine.co&gt;</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-14 shrink-0 text-slate">Subject</dt>
          <dd className="truncate text-ink">Your week in ads: {int(r.conversions)} appointments</dd>
        </div>
      </dl>
      <p className="mt-3 leading-relaxed text-ink">Hi Dr. Patel,</p>
      <p className="mt-2 leading-relaxed text-slate">
        Last week your ads booked <RollingNumber value={r.conversions} format={int} className="text-ink" /> appointments
        at <RollingNumber value={r.cpa} format={usd} className="text-ink" /> each.
      </p>
      <div className="mt-3 rounded-xl bg-[#0071e3]/[0.06] px-3 py-2.5 leading-relaxed text-ink">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-blue">Recommended action</p>
        <p className="mt-1">{recommendation(r)}</p>
      </div>
      <p className="mt-3 text-[12px] text-mute">
        Sent through SendGrid with the agency&apos;s name, logo and sender address. No NarrateIQ branding.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ widget */

export default function NarrateIqWidget() {
  const [active, setActive] = useState<Set<SourceId>>(() => new Set<SourceId>(["google", "meta"]));
  const [tab, setTab] = useState<TabId>("summary");
  const r = useMemo(() => compute(active), [active]);
  const runKey = [...active].sort().join("-") || "none";
  const colors = SOURCE_PILLS.filter((s) => active.has(s.id)).map((s) => s.color);

  const toggle = (id: SourceId) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const rawBlocks = [
    ...ADS.filter((a) => active.has(a.id)).map((a) => ({ id: a.id, raw: a.raw })),
    ...(active.has("klaviyo") ? [{ id: "klaviyo", raw: KLAVIYO.raw }] : []),
  ];

  return (
    <div>
      {/* Controls */}
      <div>
        <div>
          <p className="text-[13px] text-slate">Sources</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {SOURCE_PILLS.map((s) => {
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
                    "inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-[background-color,color,box-shadow] duration-200",
                    on
                      ? "bg-white text-ink shadow-[0_1px_3px_rgba(0,0,0,0.1),0_0_0_0.5px_rgba(0,0,0,0.06)]"
                      : "bg-black/[0.045] text-slate hover:text-ink",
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
                  {!s.built && <span className="text-[11px] font-normal text-mute">scaffolded</span>}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
      <p className="mt-3 text-[12px] leading-relaxed text-mute">
        Google Ads and Meta connectors are built. TikTok and Klaviyo fetchers are scaffolded and return sample data. Every
        number here is sample data.
      </p>

      {/* Pipeline */}
      <div className="mt-6 flex flex-col md:flex-row md:items-center">
        <Node
          icon={<Plug size={17} aria-hidden />}
          title="Ad APIs"
          sub={`${active.size} source${active.size === 1 ? "" : "s"} · API or CSV`}
          pulseKey={`a-${runKey}`}
        />
        <Connector colors={colors} runKey={`c1-${runKey}`} />
        <Node
          icon={<Cpu size={17} aria-hidden />}
          title="Math engine"
          sub={`${r.checks.length} checks · Python`}
          pulseKey={`b-${runKey}`}
        />
        <Connector colors={colors} runKey={`c2-${runKey}`} />
        <Node icon={<FileText size={17} aria-hidden />} title="White-label report" sub="7 sections · email + PDF" pulseKey={`c-${runKey}`} />
      </div>

      {/* Engine checks */}
      <LayoutGroup>
        <motion.ul layout className="mt-4 flex flex-wrap gap-1.5" aria-label="Engine checks">
          <AnimatePresence initial={false} mode="popLayout">
            {r.checks.map((c) => (
              <motion.li
                key={c}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={spring}
                className="inline-flex items-center gap-1.5 rounded-full bg-frame-2 px-2.5 py-1 font-mono text-[11px] text-ink"
              >
                <Check size={12} strokeWidth={2.6} className="text-pass" aria-hidden />
                {c}
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      {/* Raw → report */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col rounded-[20px] bg-frame-2 p-4">
          <p className="text-[12px] text-slate">Raw API payloads</p>
          <div className="quiet-scroll mt-3 h-[300px] overflow-y-auto lg:h-0 lg:flex-1">
            <LayoutGroup>
              <AnimatePresence initial={false} mode="popLayout">
                {rawBlocks.map((b) => (
                  <motion.pre
                    key={b.id}
                    layout
                    initial={{ opacity: 0, y: -10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 24, scale: 0.98 }}
                    transition={spring}
                    className="mb-3 overflow-x-auto whitespace-pre rounded-xl bg-white p-3 font-mono text-[11.5px] leading-[1.7] text-slate shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                  >
                    <code>{highlight(b.raw)}</code>
                  </motion.pre>
                ))}
              </AnimatePresence>
            </LayoutGroup>
            {!rawBlocks.length && <p className="py-10 text-center text-[13px] text-slate">No sources selected.</p>}
          </div>
        </div>

        <div className="flex min-w-0 flex-col rounded-[20px] border border-hairline bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <Segmented kind="tab" label="Report view" options={TABS} value={tab} onChange={setTab} size="sm" stretch className="mb-4" />
          <ReportHeader />
          <div className="quiet-scroll min-h-[280px] overflow-y-auto lg:h-[330px] lg:min-h-0" role="tabpanel" aria-label={TABS.find((t) => t.value === tab)?.name}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={spring}
              >
                {tab === "summary" && <SummaryTab r={r} />}
                {tab === "roas" && <RoasTab r={r} />}
                {tab === "email" && <EmailTab r={r} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
