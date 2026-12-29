import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Bullets, Numbered, Panel, Prose, Section } from "@/components/work/prose";
import ScrapsWidget from "@/components/widgets/ScrapsWidget";

// Source: content/scraps/case-study-source.md + chart-data.json (Scraps Rebuild Model).

const NUMBERS: [string, string, string][] = [
  ["Year-1 customers", "106,351", "7,432"],
  ["Year-1 revenue", "$3,720,158", "$276,660"],
  ["Year-1 acquisition cost", "$4.05", "$19.44, falling to $3.25 by 2029"],
  ["Year-1 marketing profit", "$1,691,163", "−$43,203 (the test year)"],
  ["Year-3 revenue", "$6,620,350", "$1,408,527"],
  ["Year-3 marketing profit", "$2,660,322", "$352,956"],
  ["Funding needed", "$1.4M", "$325K"],
];

const DECISIONS: [string, string, string][] = [
  ["Demand model", "Survey share × media reach", "Bottom-up funnel per channel: spend → CPM → click → purchase"],
  ["Growth engine", "Paid social", "TikTok Shop creator affiliates; paid ads only amplify proven creator videos"],
  ["Spending rule", "Fixed annual budget", "A 6-month, $120K test, then +20% a month after 2 passing months"],
  ["Repeat revenue", "None", "Spare basin: 15% buy at checkout, 5% later (+$1.06 profit per customer)"],
  ["Manufacturing", "In-house molding, $195K", "US contract manufacturing, $15.5K tooling"],
  ["Fulfillment", "Own warehouse, 6–12 staff", "3PL warehouse, team of 2"],
];

const PALETTE = [
  { name: "Forest", hex: "#245430", use: "Wordmark, headlines, body text" },
  { name: "Moss", hex: "#3C6C48", use: "Subheads, icons, second data series" },
  { name: "Linen", hex: "#F5F3EC", use: "Surfaces" },
  { name: "Turmeric", hex: "#E3A33B", use: "Buttons, one callout per view" },
];

const RENDERS = [
  { src: "/scraps/scraps-img-01-hero.png", alt: "Scraps bin clipped to a kitchen counter" },
  { src: "/scraps/scraps-img-03-sweep.png", alt: "Sweeping vegetable scraps from a cutting board into the bin" },
  { src: "/scraps/scraps-img-06-after.png", alt: "A clear counter with the bin in place" },
];

/** A redline: the course plan's figures struck through, my revision beside them. */
function Redline({ rows, numeric }: { rows: [string, string, string][]; numeric?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[20px] bg-white shadow-[var(--shadow-e2)] ring-1 ring-line">
      <div className="hidden grid-cols-[1.1fr_1fr_1.4fr] gap-6 border-b border-line px-6 py-3 font-mono text-[12px] text-fg-3 md:grid">
        <span />
        <span>Course plan</span>
        <span>My revision</span>
      </div>
      {rows.map(([k, before, after]) => (
        <div key={k} className="grid gap-1 border-b border-line px-6 py-4 last:border-0 md:grid-cols-[1.1fr_1fr_1.4fr] md:gap-6">
          <span className="text-[15px] font-medium text-fg">{k}</span>
          <span className={numeric ? "font-mono text-[14px] text-fg-3 line-through decoration-fail/60" : "text-[14px] text-fg-3 line-through decoration-fail/60"}>
            {before}
          </span>
          <span className={numeric ? "font-mono text-[14px] text-fg" : "text-[14px] leading-relaxed text-fg"}>{after}</span>
        </div>
      ))}
    </div>
  );
}

export default function ScrapsPage() {
  return (
    <>
      <Section title="The course plan, redlined">
        <Prose>
          <p>
            Our team&apos;s plan projected $3.72M of revenue in Year 1 on a $4.05 acquisition cost. Rebuilt on 2026 benchmarks, the same
            product reaches $1.41M by Year 3, and only if creators, not ads, do the selling. Marketing profit is what&apos;s left after
            product, shipping and marketing, before salaries and overhead.
          </p>
        </Prose>
        <div className="mt-8">
          <Redline rows={NUMBERS} numeric />
        </div>
        <div className="mt-6">
          <Redline rows={DECISIONS} />
        </div>
      </Section>

      <Section title="What didn't add up">
        <Numbered
          items={[
            "Acquisition cost: the plan implies $4.05 per customer. Meta's median cost per purchase for home & garden brands is $47.93, about 12× higher.",
            "Order size: an order collects $34.98, 32% of the $110.41 home & garden average. Benchmark ad costs are paid back by orders three times this size.",
            "The plan counted the $9.99 shipping fee as revenue, which lifted gross margin from about 81% to 86%.",
            "The plan contradicts itself, with two ending-cash figures and three different unit costs.",
            "It bought capacity before demand: a $195K molding line and six assembly staff before a single sale.",
          ]}
        />
      </Section>

      <Section title="The test that decides it">
        <div className="grid gap-8 lg:grid-cols-12">
          <Panel className="@container lg:col-span-7">
            <ScrapsWidget />
          </Panel>
          <div className="lg:col-span-5">
            <Prose>
              <p>
                At benchmark rates a paid-social customer costs $29–$36 against a value of about $14. Screened TikTok Shop creators bring
                that to $2.57, so creators sell and ads amplify.
              </p>
            </Prose>
            <div className="mt-6">
              <Bullets
                items={[
                  "$20K a month gives each paid platform about 50 purchases a week, the volume TikTok and Meta say an ad group needs to exit its learning phase.",
                  "Two passing months, not one: one month can be a single viral video, creators have up to 14 days to post, and two months pin acquisition cost within about ±7%.",
                  "Scaling steps are capped at 20% a month, because bigger budget jumps restart the learning phase.",
                  "$325K covers the $274K Year-1 cash need if no gate ever passes, plus two months of fixed costs to wind down.",
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Who it's for">
        <div className="grid gap-4 md:grid-cols-2">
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
            <Panel key={p.name}>
              <p className="text-[20px] font-semibold tracking-[-0.02em]">{p.name}</p>
              <p className="mt-1 font-mono text-[12px] text-fg-3">{p.tag}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-fg-2">{p.pain}</p>
              <p className="mt-4 font-mono text-[13px] text-fg">{p.size}</p>
            </Panel>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-fg-3">Segment facts come from the original plan; the names and day-to-day details are illustrations built on them.</p>
      </Section>

      <Section title="Brand">
        <Prose>
          <p>
            The identity keeps the team&apos;s dark-green logo and adds one warm accent. The brand line comes from the team&apos;s plan:{" "}
            <span className="text-fg">Keep Cooking. Skip the Trip.</span>
          </p>
        </Prose>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {PALETTE.map((c) => (
            <div key={c.hex} className="overflow-hidden rounded-[14px] bg-white ring-1 ring-line">
              <div className="h-20" style={{ background: c.hex }} />
              <div className="px-4 py-3">
                <p className="text-[14px] font-medium">{c.name}</p>
                <p className="font-mono text-[12px] text-fg-3">{c.hex}</p>
                <p className="mt-1 text-[13px] leading-snug text-fg-2">{c.use}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {RENDERS.map((r) => (
            <figure key={r.src} className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-white shadow-[var(--shadow-e2)]">
              <Image src={r.src} alt={r.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </figure>
          ))}
        </div>
        <p className="mt-3 text-[13px] text-fg-3">AI renders made from the team&apos;s CAD model.</p>
        <a
          href="/scraps/Scraps-Case-Study-Nick-Diaz.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[15px] font-medium text-on-fg transition-colors hover:bg-fg/85"
        >
          Read the full case study (PDF) <ArrowUpRight size={16} aria-hidden />
        </a>
      </Section>
    </>
  );
}
