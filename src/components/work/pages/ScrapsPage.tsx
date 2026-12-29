import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Bullets, Numbered, Panel, Prose, Section } from "@/components/work/prose";
import ScrapsWidget from "@/components/widgets/ScrapsWidget";
import { cn } from "@/lib/utils";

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

const RENDERS = [
  { src: "/scraps/scraps-img-01-hero.png", alt: "Scraps bin clipped to a kitchen counter" },
  { src: "/scraps/scraps-img-03-sweep.png", alt: "Sweeping vegetable scraps from a cutting board into the bin" },
  { src: "/scraps/scraps-img-06-after.png", alt: "A clear counter with the bin in place" },
];

/**
 * A redline in two layers: the course plan sits recessed in a well, struck through; my revision sits on the raised
 * sheet beside it. On wide screens the well is one continuous column; on phones each row stacks.
 */
function Redline({ rows, numeric }: { rows: [string, string, string][]; numeric?: boolean }) {
  const cell = "md:px-6 md:py-4";
  const sunk = "md:bg-well md:shadow-[inset_1px_0_0_rgb(12_13_16/0.05),inset_-1px_0_0_rgb(12_13_16/0.05)]";
  return (
    <div className="card overflow-hidden rounded-[24px]">
      <div className="md:grid md:grid-cols-[1.1fr_1fr_1.4fr]">
        <div aria-hidden className={cn("hidden md:block", cell)} />
        <div className={cn("hidden md:block", cell, sunk, "font-mono text-[12px] text-fg-3 md:pb-3")}>Course plan</div>
        <div className={cn("hidden md:block", cell, "font-mono text-[12px] text-fg-3 md:pb-3")}>My revision</div>
        {rows.map(([k, before, after], i) => {
          const last = i === rows.length - 1;
          return (
            <div key={k} className={cn("grid gap-1 border-t border-line px-5 py-4 md:contents", i === 0 && "max-md:border-t-0")}>
              <span className={cn(cell, "text-[15px] font-medium text-fg md:border-t md:border-line")}>{k}</span>
              <span
                className={cn(
                  cell,
                  "text-[14px] text-fg-3 line-through decoration-fail/60 md:border-t md:border-line",
                  sunk,
                  numeric && "font-mono",
                  last && "md:pb-5",
                )}
              >
                {before}
              </span>
              <span className={cn(cell, "text-[14px] text-fg md:border-t md:border-line", numeric ? "font-mono" : "leading-relaxed")}>{after}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ScrapsPage() {
  return (
    <>
      <Section title="Class plan vs. my revision">
        <Redline rows={NUMBERS} numeric />
        <p className="mt-3 text-[13px] text-fg-3">Marketing profit: revenue minus product, shipping and marketing, before overhead.</p>
        <div className="mt-6">
          <Redline rows={DECISIONS} />
        </div>
      </Section>

      <Section title="Issues in the class plan">
        <Numbered
          items={[
            "The plan assumed it would cost $4.05 to win a customer. Meta's median cost per purchase for home and garden brands is $47.93.",
            "The average order was $34.98, about a third of the $110.41 home and garden average. Benchmark ad costs are usually paid back by orders about three times that size.",
            "The plan counted the $9.99 shipping fee as revenue, which raised gross margin from about 81% to 86%.",
            "It had two different ending-cash figures and three different unit costs.",
          ]}
        />
      </Section>

      <Section title="Channel comparison">
        <div className="grid gap-8 lg:grid-cols-12">
          <Panel className="@container lg:col-span-7">
            <ScrapsWidget />
          </Panel>
          <div className="lg:col-span-5">
            <Prose>
              <p>
                At benchmark rates, a customer from paid social ads costs $29 to $36, and that customer is worth about $14. Screened
                TikTok Shop creators bring the cost down to $2.57, so my plan sells through creators and uses paid ads to boost videos
                that already work.
              </p>
            </Prose>
            <div className="mt-6">
              <Bullets
                items={[
                  "Spending only goes up after two months in a row hit the cost target, because one good month can come from a single viral video.",
                  "Monthly increases are capped at 20%, since bigger jumps reset the ad platforms' learning phase.",
                  "The $325K raise covers the $274K first-year cash need even if no month hits the target, plus two months to wind down.",
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Target customers">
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
        <p className="mt-4 text-[13px] text-fg-3">Names are illustrative.</p>
      </Section>

      <Section title="Brand">
        <Prose>
          <p>
            The logo and the brand line, <span className="text-fg">Keep Cooking. Skip the Trip.</span>, come from the team&apos;s
            original plan.
          </p>
        </Prose>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {RENDERS.map((r) => (
            <figure key={r.src} className="card rounded-[24px] p-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[16px]">
                <Image src={r.src} alt={r.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-[13px] text-fg-3">AI renders from the team&apos;s CAD.</p>
        <a
          href="/scraps/Scraps-Case-Study-Nick-Diaz.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="press mt-10 inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[15px] font-medium text-on-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(12_13_16/0.2)] hover:bg-fg/85"
        >
          Read the full case study (PDF) <ArrowUpRight size={16} aria-hidden />
        </a>
      </Section>
    </>
  );
}
