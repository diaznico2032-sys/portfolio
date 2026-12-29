import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Bullets, Panel, Prose, Section } from "@/components/work/prose";
import NarrateIqWidget from "@/components/widgets/NarrateIqWidget";
import { site } from "@/lib/content";

// Source: temp_llc/narrateiq/NARRATEIQ_RESUME_AUDIT.md (2026-11-17), billing/stripe_billing.py, sales_assets/.

const STEPS = [
  { k: "Pull", body: "It pulls the week's Google Ads and Meta data through their APIs, or from a CSV export." },
  { k: "Check", body: "It recalculates CPA, CTR and ROAS from raw counts. If a platform's own total is off by more than 2%, the recalculated number is used." },
  { k: "Alerts", body: "A drop in click-through rate only triggers an alert if both weeks had 1,000+ impressions and the change is significant at 95%. Cost and return alerts need at least 5 conversions each week." },
  { k: "Write", body: "Claude writes a seven-section report from the checked numbers, starting with one recommended action." },
  { k: "Send", body: "The report goes out as a branded email, and a PDF copy is saved to the agency's dashboard." },
];

// Where each part of the sample report sits on the image (percent of its width and height).
const PINS = [
  { n: 1, x: 97, y: 15, label: "One recommended action, first" },
  { n: 2, x: 97, y: 31, label: "A grade per platform" },
  { n: 3, x: 97, y: 43, label: "Spend and cost per booking against the client's target" },
  { n: 4, x: 97, y: 80, label: "What worked and what needs attention, by campaign" },
];

const SHOTS = [
  { src: "/work/niq-home.webp", caption: "Homepage, with a sample report as the hero" },
  { src: "/work/niq-dental.webp", caption: "A page for dental agencies, written in cost per booking" },
  { src: "/work/niq-compare.webp", caption: "The case against dashboard tools" },
];

/** The report is the page: the sample report large, the pipeline that produced it beside it. */
export default function NarrateIqPage() {
  return (
    <>
      <section aria-label="Sample report" className="site-wrap py-8 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[20px] bg-white shadow-[var(--shadow-e4)] ring-1 ring-line">
              <Image
                src="/images/cards/narrateiq-report.webp"
                alt="NarrateIQ sample weekly report for a dental practice: recommended action, platform grades, spend and cost per booking, and campaign notes"
                width={1100}
                height={1637}
                sizes="(min-width: 1024px) 720px, 100vw"
                priority
                className="block h-auto w-full"
              />
              {PINS.map((p) => (
                <span
                  key={p.n}
                  aria-hidden
                  className="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-fg font-mono text-[12px] text-on-fg shadow-[var(--shadow-e2)] ring-2 ring-white"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  {p.n}
                </span>
              ))}
            </div>
            <figcaption className="mt-4 grid gap-2 sm:grid-cols-2">
              {PINS.map((p) => (
                <span key={p.n} className="flex gap-3 text-[14px] text-fg-2">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-fg font-mono text-[11px] text-on-fg">{p.n}</span>
                  {p.label}
                </span>
              ))}
              <span className="text-[13px] text-fg-3 sm:col-span-2">Sample client and sample data, from narrate-iq.com.</span>
            </figcaption>
          </figure>

          <aside aria-label="How a report is made" className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-[28px] font-semibold tracking-[-0.03em] sm:text-[34px]">How it works</h2>
              <ol className="mt-6 space-y-px overflow-hidden rounded-[20px] bg-line ring-1 ring-line">
                {STEPS.map((s, i) => (
                  <li key={s.k} className="bg-white px-5 py-4">
                    <p className="flex items-baseline gap-3">
                      <span className="font-mono text-[12px] text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[16px] font-semibold tracking-[-0.01em]">{s.k}</span>
                    </p>
                    <p className="mt-1 pl-8 text-[14px] leading-relaxed text-fg-2">{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <Section title="Combining Google and Meta data">
        <Prose>
          <p>
            Google and Meta report the same week in different formats, so both are converted to the same fields before any math
            runs. Toggle a platform to see how the totals change.
          </p>
        </Prose>
        <Panel className="@container mt-6">
          <NarrateIqWidget />
        </Panel>
      </Section>

      <Section title="Pricing and sales">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Bullets
              items={[
                "Plans are $149 a month for up to 3 clients and $249 a month for up to 10.",
                "I wrote the sales materials: a free-audit offer, a call script and an objection-handling guide.",
              ]}
            />
          </div>
          <div className="lg:col-span-5">
            <a
              href={site.narrateHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[15px] font-medium text-on-fg transition-colors hover:bg-fg/85"
            >
              Visit narrate-iq.com <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {SHOTS.map((s) => (
            <figure key={s.src}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-white shadow-[var(--shadow-e2)] ring-1 ring-line">
                <Image src={s.src} alt={s.caption} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
              </div>
              <figcaption className="mt-2 text-[13px] text-fg-3">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
