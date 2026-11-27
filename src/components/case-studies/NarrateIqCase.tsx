"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Segmented from "@/components/ui/Segmented";
import { PillLink } from "@/components/ui/Pill";
import { site } from "@/lib/content";
import { spring } from "@/lib/utils";
import { Block, Bullets, CaseBody, CaseHeader, Chips, LinkRow, Section, Stats, Steps, Table } from "./parts";

// Source: temp_llc/narrateiq/NARRATEIQ_RESUME_AUDIT.md (2026-11-17), billing/stripe_billing.py, sales_assets/.

const SHOTS = [
  { id: "home", src: "/work/niq-home.webp", label: "Homepage", caption: "Founder-led positioning, with a sample report as the hero." },
  { id: "dental", src: "/work/niq-dental.webp", label: "Dental page", caption: "A niche landing page that talks in cost per booking, not ROAS." },
  { id: "compare", src: "/work/niq-compare.webp", label: "Comparison", caption: "The case against dashboard tools like AgencyAnalytics and Whatagraph." },
] as const;

type ShotId = (typeof SHOTS)[number]["id"];

export default function NarrateIqCase() {
  const [shot, setShot] = useState<ShotId>("home");
  const s = SHOTS.find((x) => x.id === shot)!;

  return (
    <CaseBody>
      <CaseHeader
        eyebrow="B2B SaaS & Data Pipeline · Pre-launch"
        title="NarrateIQ"
        intro="Small agencies that run Google and Meta ads for local businesses rebuild the same client report by hand every week. NarrateIQ automates it end to end, and every core metric is computed in Python before the language model writes a word."
      />
      <Stats
        items={[
          { value: "337", label: "Tests passing across 18 files" },
          { value: "5", label: "Pipeline stages, fetch to send" },
          { value: "$149–249", label: "Monthly plans, plus custom" },
          { value: "7", label: "Sections in every report" },
        ]}
      />

      <Section title="Architecture">
        <Steps
          steps={[
            {
              label: "FETCH",
              title: "Pull the week's data",
              body: "Google Ads and Meta through their APIs, or CSV exports for agencies without API access. TikTok, LinkedIn and Klaviyo fetchers are scaffolded and fall back to sample data.",
            },
            {
              label: "CHECK",
              title: "Recompute the platform's math",
              body: "Python recalculates CPA, CTR and ROAS from raw counts. If a platform's own figure is off by more than 2%, the recomputed number wins and the mismatch is logged.",
            },
            {
              label: "GATE",
              title: "Only flag changes that are real",
              body: "A CTR drop becomes an alert only if both weeks had 1,000+ impressions and a two-proportion z-test clears 95%. CPA and ROAS alerts need 5+ conversions in both weeks. Everything else goes on a low-confidence list the report skips.",
            },
            {
              label: "WRITE",
              title: "Claude writes from finished numbers",
              body: "The model receives the computed metrics and writes a seven-section report that opens with one recommended action. Python checks every section is present and retries if one is missing.",
            },
            {
              label: "SEND",
              title: "Deliver it under the agency's brand",
              body: "A branded HTML email goes out through SendGrid, and a PDF is saved to the agency's dashboard.",
            },
          ]}
        />
      </Section>

      <Section title="Multi-API normalization">
        <p>
          Every fetcher, and the CSV importer, returns the same platform shape: total spend, clicks, impressions and
          conversions, the derived CPA, CTR and ROAS, and a campaign list. The normalizer merges these into one JSON
          document with a block per platform and cross-channel totals. Email data from Klaviyo or Mailchimp merges into a
          separate email block, so it never inflates ad spend.
        </p>
        <Bullets
          items={[
            "Google reports cost in micros and Meta reports numbers as strings; both are converted before any math runs.",
            "TikTok and LinkedIn don't send conversion value, so the engine leaves their ROAS blank instead of estimating it.",
            "Blended CPA and ROAS are computed in Python and passed to the model, which is told to use them rather than calculate its own.",
          ]}
        />
      </Section>

      <Section title="Go-to-market">
        <Table
          head={["", "Decision"]}
          rows={[
            ["Customer", "Agencies of 1–10 people running Google and Meta ads for dental practices, home services, law firms and healthcare"],
            ["Buyer", "The agency owner or director, not the analyst"],
            ["Pain", "The same client report, rebuilt by hand every week"],
            ["Positioning", "Founder-led: “I'll personally take your reporting off your plate.” Aimed at owners who want the task gone, not another dashboard"],
          ]}
        />
        <Table
          head={["Plan", "Price", "Clients", "Includes"]}
          rows={[
            ["Starter", "$149 / mo", "3", "Weekly narrated reports, 1 on-demand run a month"],
            ["Growth", "$249 / mo", "10", "White-label branding, PDF export, anomaly pre-alerts, 5 on-demand runs"],
            ["Agency", "Custom", "Unlimited", "Everything in Growth, LinkedIn and TikTok, unlimited runs"],
          ]}
        />
        <p>
          Tiers are enforced in code: each plan switches white-label branding, PDF export, premium platforms and on-demand
          limits on or off. The sales kit is a free-audit offer, an audit call script and an objection-handling guide.
        </p>
      </Section>

      <Section title="Marketing site">
        <Segmented label="Screenshot" options={SHOTS.map((x) => ({ value: x.id, label: x.label }))} value={shot} onChange={setShot} size="sm" />
        <div className="relative overflow-hidden rounded-2xl border border-hairline bg-white shadow-[var(--shadow-stage)]">
          <div className="relative aspect-[16/10] w-full">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={s.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={spring}
              >
                <Image src={s.src} alt={`NarrateIQ ${s.label.toLowerCase()} screenshot`} fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover object-top" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="text-[13px]">{s.caption}</p>
      </Section>

      <Section title="Where it stands">
        <Bullets
          items={[
            "Pre-launch. Every report so far was built on sample and test data; it hasn't run on a live client account.",
            "Google Ads and Meta connectors are written and CSV import is tested. The connectors themselves have no direct tests yet.",
            "Claude still does a little arithmetic on its own, like percent-vs-target. Next: a check that every number in a report matches the input data.",
          ]}
        />
      </Section>

      <Block className="mt-12">
        <Chips items={["Python", "pytest", "Claude API", "Claude Code", "Google Ads API", "Meta Marketing API", "SendGrid", "Stripe"]} />
      </Block>

      <LinkRow>
        <PillLink href={site.narrateHref} external variant="primary">
          Visit narrate-iq.com <ArrowUpRight size={15} aria-hidden />
        </PillLink>
      </LinkRow>
    </CaseBody>
  );
}
