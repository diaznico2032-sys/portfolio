import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Bullets, Panel, Prose, Section } from "@/components/work/prose";
import NarrateIqWidget from "@/components/widgets/NarrateIqWidget";
import { site } from "@/lib/content";

// Source: temp_llc/narrateiq/NARRATEIQ_RESUME_AUDIT.md (2026-11-17), billing/stripe_billing.py, sales_assets/.

const STEPS = [
  { k: "Fetch", body: "Google Ads and Meta through their APIs, or CSV exports. TikTok, LinkedIn and Klaviyo fetchers are scaffolded and fall back to sample data." },
  { k: "Check", body: "Python recalculates CPA, CTR and ROAS from raw counts. If a platform's own figure is off by more than 2%, the recomputed number wins and the mismatch is logged." },
  { k: "Gate", body: "A CTR drop becomes an alert only if both weeks had 1,000+ impressions and a two-proportion z-test clears 95%. CPA and ROAS alerts need 5+ conversions in both weeks." },
  { k: "Write", body: "Claude gets the finished numbers and writes a seven-section report that opens with one recommended action. Python checks every section is there and retries if not." },
  { k: "Send", body: "A branded HTML email through SendGrid, and a PDF saved to the agency's dashboard." },
];

// Where each part of the sample report sits on the image (percent of its width and height).
const PINS = [
  { n: 1, x: 97, y: 15, label: "One recommended action, first" },
  { n: 2, x: 97, y: 31, label: "A grade per platform" },
  { n: 3, x: 97, y: 43, label: "Spend and cost per booking against the client's target" },
  { n: 4, x: 97, y: 80, label: "What worked and what needs attention, by campaign" },
];

const SHOTS = [
  { src: "/work/niq-home.webp", caption: "Homepage: founder-led, with a sample report as the hero" },
  { src: "/work/niq-dental.webp", caption: "A niche page that talks in cost per booking, not ROAS" },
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
              <h2 className="text-[28px] font-semibold tracking-[-0.03em] sm:text-[34px]">How it&apos;s made</h2>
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

      <Section title="How the numbers get here">
        <Prose>
          <p>
            Every fetcher returns the same shape: spend, clicks, impressions, conversions and a campaign list. Google reports cost in
            micros and Meta sends numbers as strings, so both are converted before any math runs. Toggle a source to see the merge.
          </p>
        </Prose>
        <Panel className="@container mt-6">
          <NarrateIqWidget />
        </Panel>
      </Section>

      <Section title="Where it stands">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Bullets
              items={[
                "Pre-launch. Every report so far was built on sample and test data; it hasn't run on a live client account.",
                "337 tests passed in the November 2026 audit. The Google and Meta connectors are written, but have no direct tests yet.",
                "Claude still does a little arithmetic on its own, like percent-vs-target. Next: a check that every number in a report matches the input data.",
                "Plans are $149 a month for 3 clients, $249 for 10, and custom above that. Tiers are enforced in code.",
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
