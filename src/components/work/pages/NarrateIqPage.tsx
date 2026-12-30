import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Bullets, Panel, Prose, Section } from "@/components/work/prose";
import NarrateIqWidget from "@/components/widgets/NarrateIqWidget";
import ReportPipeline from "@/components/work/PipelineRail";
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
        <ReportPipeline steps={STEPS} title="How it works">
          <figure>
            {/* The report as a physical sheet: hairline, top highlight and a long contact shadow. */}
            <div className="relative overflow-hidden rounded-[20px] bg-raised shadow-[0_0_0_1px_rgb(12_13_16/0.07),inset_0_1px_0_#fcfcfd,0_2px_6px_rgb(12_13_16/0.06),0_48px_96px_-32px_rgb(12_13_16/0.36)]">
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
                  className="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-fg font-mono text-[12px] text-on-fg shadow-[var(--shadow-e2)] ring-2 ring-[#fcfcfd]"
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
        </ReportPipeline>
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
              className="press inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[15px] font-medium text-on-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(12_13_16/0.2)] hover:bg-fg/85"
            >
              Visit narrate-iq.com <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {SHOTS.map((s) => (
            <figure key={s.src}>
              <div className="card rounded-[20px] p-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-raised">
                  <Image src={s.src} alt={s.caption} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
                </div>
              </div>
              <figcaption className="mt-2 text-[13px] text-fg-3">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
