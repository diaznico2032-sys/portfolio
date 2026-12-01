"use client";

import { ArrowRight, FileText } from "lucide-react";
import { PillLink } from "@/components/ui/Pill";
import { Bullets, CaseBody, CaseHeader, LinkRow, Section, Stats, Table } from "./parts";

// Source: content/scraps/case-study-source.md + chart-data.json (Scraps Rebuild Model).

const PALETTE = [
  { name: "Forest", hex: "#245430", use: "Wordmark, headlines, body text" },
  { name: "Moss", hex: "#3C6C48", use: "Subheads, icons, second data series" },
  { name: "Linen", hex: "#F5F3EC", use: "Surfaces" },
  { name: "Turmeric", hex: "#E3A33B", use: "CTA fill, one callout per view" },
];

export default function ScrapsCase() {
  return (
    <CaseBody>
      <CaseHeader
        eyebrow="COB 300 plan, continued · Go-to-market"
        title="Scraps"
        intro="Scraps is a $24.99 clip-on counter bin. It started as my COB 300 team's business plan (JMU, Fall 2026), and I kept working on it on my own: I revised and edited the plan, rebuilt its financial model on 2026 benchmarks, and wrote a 0-to-1 go-to-market strategy. Nothing has launched; every figure here is a modeled projection."
      />
      <Stats
        items={[
          { value: "$3.72M", label: "The course plan's Year-1 forecast" },
          { value: "$1.41M", label: "My model: Year-3 revenue" },
          { value: "$353K", label: "My model: Year-3 marketing profit" },
          { value: "$325K", label: "Funding it needs, down from $1.4M" },
        ]}
      />

      <Section title="What I found in the course plan">
        <Bullets
          items={[
            "Acquisition cost: the plan implies $4.05 per customer. Meta's median cost per purchase for home & garden brands is $47.93, about 12× higher.",
            "Order size: an order collects $34.98, 32% of the $110.41 home & garden average. Benchmark ad costs are paid back by orders three times this size.",
            "The shipping fee was booked as revenue, lifting gross margin from about 81% to 86%.",
            "The plan contradicts itself, with two ending-cash figures and three different unit costs.",
            "It bought capacity before demand: a $195K molding line and six assembly staff before a single sale.",
          ]}
        />
      </Section>

      <Section title="The course plan vs. my revision">
        <Table
          head={["Area", "Course plan", "My revision"]}
          rows={[
            ["Demand model", "Survey share × media reach", "Bottom-up funnel per channel: spend → CPM → click → purchase"],
            ["Growth engine", "Paid social", "TikTok Shop creator affiliates; paid ads only amplify proven creator videos"],
            ["Spending rule", "Fixed annual budget", "6-month, $120K test, then +20% a month after 2 passing months"],
            ["Repeat revenue", "None", "Spare basin: 15% buy at checkout, 5% later (+$1.06 profit per customer)"],
            ["Manufacturing", "In-house molding, $195K", "US contract manufacturing, $15.5K tooling"],
            ["Fulfillment", "Own warehouse, 6–12 staff", "3PL warehouse, team of 2"],
            ["Funding", "$1.4M", "$325K"],
          ]}
        />
        <Table
          numeric
          head={["", "Course plan", "My revision"]}
          rows={[
            ["Year-1 customers", "106,351", "7,432"],
            ["Year-1 revenue", "$3,720,158", "$276,660"],
            ["Year-1 acquisition cost", "$4.05", "$19.44 → $3.25 by 2029"],
            ["Year-1 marketing profit", "$1,691,163", "−$43,203 (the test)"],
            ["Year-3 revenue", "$6,620,350", "$1,408,527"],
            ["Year-3 marketing profit", "$2,660,322", "$352,956"],
          ]}
        />
        <p>Marketing profit is what&apos;s left after product, shipping and marketing, before salaries and overhead.</p>
      </Section>

      <Section title="The $120K test">
        <Bullets
          items={[
            "$20K a month gives each paid platform about 50 purchases a week, the volume TikTok and Meta say an ad group needs to exit its learning phase.",
            "Two passing months, not one: one month can be a single viral video, creators have up to 14 days to post, and two months pin acquisition cost within about ±7%.",
            "Scaling steps are capped at 20% a month, because bigger budget jumps restart the learning phase.",
            "$325K covers the $274K Year-1 cash need if no gate ever passes, plus two months of fixed costs to wind down.",
          ]}
        />
      </Section>

      <Section title="Who it's for">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              name: "Maya & Jordan",
              tag: "Time-pressed young families · PRIZM F22 · launch 2027",
              size: "3.93M US households, +3.6% a year",
              pain: "Weeknight prep with a toddler underfoot; every trip to the trash interrupts the cook.",
            },
            {
              name: "Priya",
              tag: "Small-kitchen renters · PRIZM K37 · added 2028",
              size: "1.40M US households, +1.8% a year",
              pain: "Almost no counter space, and she can't drill into a rental counter.",
            },
          ].map((p) => (
            <div key={p.name} className="rounded-2xl border border-hairline bg-white p-4">
              <p className="text-[16px] font-medium text-ink">{p.name}</p>
              <p className="mt-0.5 text-[12px] text-mute">{p.tag}</p>
              <p className="mt-3 text-[14px]">{p.pain}</p>
              <p className="mt-2 font-mono text-[12px] text-ink">{p.size}</p>
            </div>
          ))}
        </div>
        <p className="text-[13px]">Segment facts come from the original plan; names and day-to-day details are illustrations built on them.</p>
      </Section>

      <Section title="Brand">
        <p>
          The identity keeps the plan&apos;s dark-green logo and adds one warm accent. Brand line:{" "}
          <span className="text-ink">Keep Cooking. Skip the Trip.</span>
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PALETTE.map((c) => (
            <div key={c.hex} className="overflow-hidden rounded-2xl border border-hairline bg-white">
              <div className="h-16" style={{ background: c.hex }} />
              <div className="px-3 py-2.5">
                <p className="text-[13px] font-medium text-ink">{c.name}</p>
                <p className="font-mono text-[11.5px] text-slate">{c.hex}</p>
                <p className="mt-1 text-[11.5px] leading-snug text-mute">{c.use}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Creator-led TikTok Shop strategy">
        <p>
          At benchmark rates a paid-social customer costs $29–$36 against a value of about $14. Screened TikTok Shop creators
          bring that to $2.57, so creators sell and ads amplify.
        </p>
        <Table
          head={["Channel", "Role", "During the test"]}
          rows={[
            ["TikTok Shop creators", "The engine: shoppable videos at 10% commission", "30 samples a month"],
            ["TikTok ads", "Spark Ads on the best creator videos", "$9,000 a month"],
            ["Instagram Reels", "Small-kitchen cut; scales only if it passes the gate", "$10,700 a month"],
            ["Google Search", "Brand-name search", "$300 a month"],
            ["YouTube Shorts", "Free reposts of creator videos", "$0"],
          ]}
        />
        <p>
          Two creator numbers decide the outcome: post rate and videos per creator. Both show up in TikTok&apos;s Affiliate
          Center within weeks, so the plan can be checked against reality by month 4.
        </p>
      </Section>

      <LinkRow>
        <PillLink href="/scraps" variant="primary">
          Read the full write-up <ArrowRight size={15} aria-hidden />
        </PillLink>
        <PillLink href="/scraps/Scraps-Case-Study-Nick-Diaz.pdf" external>
          <FileText size={15} aria-hidden /> PDF
        </PillLink>
      </LinkRow>
    </CaseBody>
  );
}
