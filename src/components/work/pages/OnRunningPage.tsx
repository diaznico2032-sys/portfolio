import { ArrowUpRight } from "lucide-react";
import DeckViewer from "@/components/work/DeckViewer";
import { Prose, Section } from "@/components/work/prose";

const SLIDES = ["Would you actually run in them?", "Retail diagnosis", "Competitive positioning", "Repositioning strategy", "Campaign concepts", "Commercial targets"];
const PDF = "/case-studies/On-Running-Brand-Audit-Nicolas-Diaz-Bedregal.pdf";

/** Theater mode: the deck is the page. */
export default function OnRunningPage() {
  return (
    <>
      <section data-nav-dark aria-label="The deck" className="surface-dark bg-inv pb-16 sm:pb-20">
        <div className="site-wrap">
          <DeckViewer slides={SLIDES} base="/case-studies/on-running" />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-[#0c0d10] transition-colors hover:bg-white/90"
            >
              Open the PDF <ArrowUpRight size={16} aria-hidden />
            </a>
            <p className="text-[14px] text-fg-3">Use ← → to move through the slides.</p>
          </div>
        </div>
      </section>

      <Section title="How I'd know it worked">
        <div className="grid gap-8 lg:grid-cols-12">
          <Prose className="lg:col-span-7">
            <p>
              A runner who buys a second pair at the same shop never shows up in On&apos;s direct-to-consumer repeat rate, so the
              deck tracks store and online purchases separately and judges the campaign by repeat buyers.
            </p>
            <p>
              The pilot runs 12 months in matched stores: record a baseline and survey at least 100 shoppers, launch 5Ks and wear
              tests, compare the two groups, then check incremental contribution before expanding.
            </p>
            <p>
              No survey has run yet. The argument comes from On&apos;s public filings and what I see on the sales floor at Dick&apos;s. The
              targets in the deck are illustrative, and the deck says so.
            </p>
          </Prose>
          <dl className="grid gap-px self-start overflow-hidden rounded-[20px] bg-line ring-1 ring-line lg:col-span-5">
            {[
              ["+8%", "year-over-year sell-through in pilot stores"],
              ["+3 pp", "direct-to-consumer repeat rate after 12 months"],
              ["3:1", "contribution LTV:CAC for trial-program customers"],
              ["30 pairs", "one store event must add to break even ($1,500 ÷ $50 contribution)"],
            ].map(([v, k]) => (
              <div key={v} className="flex items-baseline gap-4 bg-white px-5 py-4">
                <dt className="w-24 shrink-0 text-[22px] font-semibold tracking-[-0.03em]">{v}</dt>
                <dd className="text-[14px] leading-snug text-fg-2">{k}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  );
}
