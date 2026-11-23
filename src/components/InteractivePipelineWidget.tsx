"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cpu, FileText, Plug } from "lucide-react";
import { Fragment, useId, useState, type ReactNode } from "react";
import { cn, springs } from "@/lib/utils";

type StageId = 0 | 1 | 2;

const STAGES: { id: StageId; label: string; title: string; short: string; sub: string; icon: typeof Plug }[] = [
  { id: 0, label: "FETCH", title: "Google Ads + Meta", short: "Fetch", sub: "API or CSV export", icon: Plug },
  { id: 1, label: "CHECK", title: "Python does the math", short: "Check", sub: "Recompute · z-test gate", icon: Cpu },
  { id: 2, label: "SEND", title: "Claude writes, SendGrid sends", short: "Send", sub: "7-section report", icon: FileText },
];

const SOURCES: { name: string; live: boolean }[] = [
  { name: "Google Ads", live: true },
  { name: "Meta", live: true },
  { name: "CSV import", live: true },
  { name: "LinkedIn", live: false },
  { name: "TikTok", live: false },
];

// Sample data. Numbers reconcile across all three stages: Meta's reported CPA is off by >2%,
// so the CHECK stage overrides it, and a CTR dip that fails the z-test stays out of the report.
const RAW = `{
  "google_ads": {
    "cost_micros": 1284500000,
    "conversions": 212,
    "impressions": 30410, "clicks": 1520
  },
  "meta": {
    "spend": "1310.42",
    "conversions": 198,
    "avg_cpa": "7.10",
    "impressions": 1100, "clicks": 44
  }
}`;

const CHECKED = `{
  "google_ads": { "spend": 1284.50, "conv": 212, "cpa": 6.06 },
  "meta_ads":   { "spend": 1310.42, "conv": 198, "cpa": 6.62 },
  "data_quality": [
    "meta avg_cpa 7.10 off by >2%, using 6.62"
  ],
  "alerts": [],
  "low_confidence_signals": [
    "meta CTR -20% (z = -1.15, not significant)"
  ],
  "blended": { "spend": 2594.92, "conv": 410, "cpa": 6.33 }
}`;

/** Tiny JSON tokenizer for syntax colour: keys, strings, numbers, punctuation. */
function highlight(json: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?)|([{}[\],])/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(json))) {
    if (m.index > last) out.push(json.slice(last, m.index));
    if (m[1] && m[2]) {
      out.push(
        <span key={k++} className="text-zinc-400">
          {m[1]}
        </span>,
        m[2],
      );
    } else if (m[1]) {
      out.push(
        <span key={k++} className="text-gold">
          {m[1]}
        </span>,
      );
    } else if (m[3]) {
      out.push(
        <span key={k++} className="text-azure">
          {m[3]}
        </span>,
      );
    } else if (m[4]) {
      out.push(
        <span key={k++} className="text-zinc-600">
          {m[4]}
        </span>,
      );
    }
    last = re.lastIndex;
  }
  if (last < json.length) out.push(json.slice(last));
  return out;
}

function CodePreview({ code, caption }: { code: string; caption: string }) {
  return (
    <div>
      <p className="mb-2 text-xs text-zinc-500">{caption}</p>
      <pre className="quiet-scroll overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-[11px] leading-[1.65] text-zinc-300 max-sm:whitespace-pre-wrap max-sm:[overflow-wrap:anywhere]">
        <code>{highlight(code)}</code>
      </pre>
    </div>
  );
}

function ReportPreview() {
  return (
    <div>
      <p className="mb-2 text-xs text-zinc-500">The client&apos;s email · sample data</p>
      <div className="rounded-lg border border-hairline bg-black/40 p-4">
        <div className="flex items-center justify-between gap-3 border-b border-hairline pb-3">
          <p className="truncate text-sm font-medium text-zinc-100">Sunrise Dental · Week 46</p>
          <span className="shrink-0 rounded-full bg-gold/10 px-2 py-0.5 font-mono text-[10px] text-gold">sample</span>
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">Recommended action</p>
        <p className="mt-1 text-[13px] leading-relaxed text-zinc-200">
          Move some budget from Meta to Google Search. Google is bringing in leads at{" "}
          <span className="font-mono text-azure">$6.06</span> each, compared with{" "}
          <span className="font-mono text-azure">$6.62</span> on Meta.
        </p>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">The week in one sentence</p>
        <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">
          <span className="font-mono text-azure">410</span> new leads at{" "}
          <span className="font-mono text-azure">$6.33</span> each, with no real changes worth worrying about.
        </p>
        <p className="mt-3 font-mono text-[10px] text-zinc-600">+ 5 more sections · HTML email via SendGrid · PDF to dashboard</p>
      </div>
    </div>
  );
}

export default function InteractivePipelineWidget() {
  const [active, setActive] = useState<StageId>(1);
  const glowId = useId();

  return (
    <div data-no-open className="flex h-full flex-col gap-4">
      {/* Flow */}
      <div className="flex items-center" role="tablist" aria-label="NarrateIQ pipeline stages">
        {STAGES.map((s, i) => {
          const Icon = s.icon;
          const isActive = active === s.id;
          return (
            <Fragment key={s.id}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(s.id)}
                onMouseEnter={() => setActive(s.id)}
                onFocus={() => setActive(s.id)}
                className={cn(
                  "group relative min-w-0 flex-1 self-stretch rounded-xl border px-2.5 py-2.5 text-left transition-colors duration-300 sm:px-3 sm:py-3",
                  isActive ? "border-gold/40 bg-gold/[0.06]" : "border-hairline bg-obsidian/50 hover:border-hairline-strong",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={`pipe-glow-${glowId}`}
                    transition={springs.snappy}
                    className="pointer-events-none absolute inset-0 rounded-xl shadow-[0_0_0_1px_rgba(251,191,22,0.35),0_0_28px_-6px_rgba(251,191,22,0.4)]"
                  />
                )}
                <div className="flex items-center gap-2">
                  <Icon className={cn("size-3.5 shrink-0", isActive ? "text-gold" : "text-zinc-500")} />
                  <span
                    className={cn(
                      "hidden truncate font-mono text-[10px] tracking-[0.16em] sm:inline",
                      isActive ? "text-gold" : "text-zinc-500",
                    )}
                  >
                    {s.label}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] font-medium leading-snug text-zinc-100">
                  <span className="sm:hidden">{s.short}</span>
                  <span className="hidden sm:inline">{s.title}</span>
                </p>
                <p className="mt-0.5 hidden text-[11px] text-zinc-500 md:block">{s.sub}</p>
              </button>
              {i < STAGES.length - 1 && <Connector lit={active > i} />}
            </Fragment>
          );
        })}
      </div>

      {/* Output preview */}
      <div className="relative min-h-[220px] flex-1" role="tabpanel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {active === 0 && <CodePreview code={RAW} caption="What the platforms send · different shapes" />}
            {active === 1 && <CodePreview code={CHECKED} caption="After Python checks it · sample data" />}
            {active === 2 && <ReportPreview />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Connector status strip */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-hairline pt-3 font-mono text-[10px] text-zinc-500">
        {SOURCES.map((s) => (
          <span key={s.name} className={cn("flex items-center gap-1.5", !s.live && "text-zinc-600")}>
            <span
              className={cn(
                "size-1.5 rounded-full",
                s.live ? "bg-gold shadow-[0_0_6px_rgba(251,191,22,0.7)]" : "border border-zinc-600",
              )}
            />
            {s.name}
          </span>
        ))}
        <span className="ml-auto text-zinc-600">○ scaffolded</span>
      </div>
    </div>
  );
}

function Connector({ lit }: { lit: boolean }) {
  return (
    <div aria-hidden className="relative h-px w-3 shrink-0 sm:w-8">
      <div className={cn("absolute inset-0 transition-colors duration-500", lit ? "bg-gold/50" : "bg-hairline-strong")} />
      <span className="absolute top-1/2 size-1 -translate-y-1/2 animate-flow-x rounded-full bg-azure shadow-[0_0_8px_rgba(79,123,255,0.9)] motion-reduce:hidden" />
    </div>
  );
}
