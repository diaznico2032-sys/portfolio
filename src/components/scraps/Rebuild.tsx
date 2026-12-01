import { Section, Sub, Table, Note } from "./ui";
import { Count, PinSteps } from "./motion";

const BROKE: { title: string; body: string }[] = [
  {
    title: "Acquisition cost",
    body: "The plan implies $4.05 per customer. Meta's median cost per purchase for home & garden brands is $47.93, about 12× higher.",
  },
  {
    title: "Order size",
    body: "A Scraps order collects $34.98, 32% of the $110.41 home & garden average order. Benchmark ad costs are paid back by orders three times this size.",
  },
  {
    title: "The shipping fee was booked as revenue",
    body: "That lifted gross margin from about 81% to 86%.",
  },
  {
    title: "The plan contradicts itself",
    body: "It gives two ending-cash figures and three different unit costs.",
  },
  {
    title: "It bought capacity before demand",
    body: "A $195K molding line and six assembly staff come before a single sale is proven.",
  },
];

export default function Rebuild() {
  return (
    <Section
      id="rebuild"
      tone="forest"
      kicker="The story"
      title="From the course plan to my revision: what I found, what I changed"
      lede="The course plan projected $3.72M of revenue in Year 1 on a $4.05 acquisition cost. Remodeled on 2026 benchmarks, the same product reaches $1.41M by Year 3, and only if creators, not ads, do the selling."
      className="sc-rebuild"
    >
      <div className="sc-split" data-reveal>
        <div>
          <Sub>The course plan</Sub>
          <p className="sc-body">
            Built in a team course on a prescribed demand model: 70 survey answers (24.29% trial, 18.57% intent) × modeled media reach gave a
            2.71% share of target households. That produced 106,351 units in Year 1, an 86% gross margin and $1.49M of operating profit, funded by
            $1.4M of founder equity and a $195K molding line.
          </p>
        </div>
        <p className="sc-bignum">
          <span>
            <Count value={12} suffix="×" />
          </span>
          <small>the plan&apos;s acquisition cost vs. the 2026 benchmark</small>
        </p>
      </div>

      <PinSteps
        heading={<Sub>What I found</Sub>}
        steps={BROKE.map((b, i) => (
          <div key={b.title} className="sc-broke">
            <span className="sc-broke-n" aria-hidden>
              {i + 1}
            </span>
            <h4>{b.title}</h4>
            <p>{b.body}</p>
          </div>
        ))}
      />

      <Sub>What I changed</Sub>
      <Table
        className="sc-on-forest"
        head={["Area", "Course plan", "My revision", "Why"]}
        rows={[
          ["Demand model", "Survey share × media reach", "Bottom-up funnel per channel: spend → CPM → click → purchase", "Each input is sourced in the model: benchmarks, plan figures and labeled estimates"],
          ["Growth engine", "Paid social", "TikTok Shop creator affiliates; paid ads only amplify proven creator videos", "Paid ads cost 2–2.5× what a customer is worth; screened creators cost $2.57"],
          ["Spending rule", "Fixed annual budget", "6-month, $120K test, then +20% a month only after 2 passing months", "Money follows proof, not a forecast"],
          ["Repeat revenue", "None", "Spare basin: 15% buy at checkout, 5% later", "Adds $1.06 of profit per customer"],
          ["Manufacturing", "In-house molding, $195K", "US contract manufacturing, $15.5K tooling", "Cash goes to marketing until volume justifies a line"],
          ["Fulfillment and team", "Own warehouse, 6–12 staff", "3PL warehouse, team of 2", "Fixed costs stay small while demand is unproven"],
          ["Funding", "$1.4M", "$325K", "Covers Year 1 even if nothing works, plus 2 months to wind down"],
        ]}
      />

      <Sub>The result</Sub>
      <Table
        className="sc-on-forest sc-numeric"
        head={["", "Course plan", "My revision"]}
        rows={[
          ["Year-1 customers", "106,351", "7,432"],
          ["Year-1 revenue", "$3,720,158", "$276,660"],
          ["Year-1 marketing", "$430,672", "$144,464"],
          ["Year-1 acquisition cost", "$4.05", "$19.44, falling to $3.25 by 2029"],
          ["Year-1 marketing profit", "$1,691,163", "−$43,203 (the cost of the test)"],
          ["Year-3 marketing profit", "$2,660,322", "$352,956"],
          ["Year-3 revenue", "$6,620,350", "$1,408,527"],
        ]}
      />
      <p className="sc-fine" data-reveal>
        <strong>Marketing profit</strong> is what&apos;s left after product, shipping and marketing, before salaries and overhead. It&apos;s the number
        this plan is judged on, because it measures the strategy and nothing else. The course plan&apos;s figure is calculated the same way from its
        income statement. My figures are the Plan scenario <Note>modeled</Note>. Company-level results, after salaries, are in section 03&apos;s
        company view.
      </p>

      <p className="sc-pull" data-reveal>
        My version is smaller and slower. Two creator numbers, post rate and videos per creator, decide most of the outcome, and both can be measured
        in the first 90 days. The other risks are in section 03.
      </p>
    </Section>
  );
}
