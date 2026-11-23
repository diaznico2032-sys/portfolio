import data from "../../../content/scraps/chart-data.json";
import { BridgeChart, CashChart, GateChart, SensitivityChart, SensitivityGrid } from "./charts";
import { Note, Section, Sub, Table } from "./ui";

/** $ with a real minus sign. */
const usd = (n: number, d = 0) => {
  const s = Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  return `${n < 0 ? "−" : ""}$${s}`;
};
const int = (n: number) => n.toLocaleString("en-US");

const ty = data.three_year;
const pct0 = (n: number | null) => (n === null ? "—" : `${Math.round(n * 100)}%`);

export default function Economics() {
  return (
    <Section
      id="economics"
      tone="linen"
      kicker="03 · Unit economics"
      title="Pricing architecture & unit economics"
      lede="A website order keeps $13.83 before marketing, so a customer is worth about $14. At benchmark rates, paid ads cost $29–$36 to win one. Only screened creators clear that bar, so the plan is built around them."
    >
      <Sub>Pricing architecture</Sub>
      <Table
        head={["Offer", "Price", "Status", "Note"]}
        rows={[
          ["Scraps bin, single SKU", "$24.99 + $9.99 shipping", "Launch", "Kept from the original plan"],
          ["Spare basin, at checkout", "$9.99, ships in the same box", "Launch", ""],
          ["Spare basin, on its own", "$14.99, free shipping", "Launch", "Raised from $12.99 so it earns $1.01 an order"],
          ["Amazon listing", "$34.99, shipped", "From 2028", <>Same $34.98 collected <Note>modeled</Note></>],
        ]}
      />
      <Table
        head={["Channel", "Launch", "Fees"]}
        rows={[
          ["Website", "2027", "2.9% + $0.30"],
          ["TikTok Shop", "2027", "6% referral + 10% creator commission on affiliate sales"],
          ["Amazon", "2028", "15% referral"],
        ]}
      />

      <Sub>
        Per-order economics <Note>modeled</Note>
      </Sub>
      <p className="sc-body" data-reveal>
        Shipping is the largest cost. The $9.99 fee covers it, and everything else fits inside $24.99. Adding the expected spare-basin profit ($1.06), a
        new customer is worth $14.88 on the website, $14.10 on TikTok Shop and $11.60 through a creator, after that creator&apos;s commission.
      </p>
      <BridgeChart />

      <Sub>The gate: what a customer costs vs. what it&apos;s worth</Sub>
      <p className="sc-body" data-reveal>
        A channel scales only when it wins customers for less than they&apos;re worth, two months in a row. At public 2026 medians, no channel passes.
      </p>
      <GateChart />

      <Sub>
        What has to be true <Note>modeled</Note>
      </Sub>
      <ul className="sc-list" data-reveal>
        <li>
          <strong>TikTok ads</strong> must run 2.1× better than median (CTR × click-to-purchase): $19.74 or less per purchase vs. the $40.98 benchmark.
        </li>
        <li>
          <strong>Meta ads</strong> must run 2.4× better: $20.84 or less vs. $51.03.
        </li>
        <li>
          <strong>Creators</strong> need at least 1.22 sales per sample sent, e.g. a 72% post rate at benchmark output. The plan targets screened creators
          who post 90% of the time and make about 6 videos each. Six videos at $25.52 is 6.13 sales per posting creator; at a 90% post rate, that&apos;s
          5.51 per sample sent.
        </li>
      </ul>
      <p className="sc-body" data-reveal>
        That makes the creator program the whole plan, and it makes the plan testable: post rate and videos per creator show up in TikTok&apos;s Affiliate
        Center within weeks.
      </p>

      <Sub>
        Where the plan breaks <Note>modeled</Note>
      </Sub>
      <Table
        className="sc-numeric"
        head={["Creator case", "Post rate", "Videos", "Sales per video", "Sales per sample", "Cost per customer", "Result"]}
        rows={data.creator_sensitivity.map((r) => [
          r.case,
          pct0(r.post_rate),
          r.videos === null ? "—" : String(r.videos),
          r.sales_per_video === null ? "—" : usd(r.sales_per_video, 2),
          r.sales_per_sample.toFixed(2),
          usd(r.cost_per_customer, 2),
          r.result,
        ])}
      />
      <p className="sc-body" data-reveal>
        Passing the gate isn&apos;t enough. In the middle case, creators clear it, but marketing only breaks even by 2029 ({usd(data.middle_case_vs_plan.marketing_profit[2])} of
        marketing profit), the two salaries go uncovered, and the $325K raise runs out in April 2028. The business needs about 3.3 sales per sample, 60%
        of the plan&apos;s target and about 6× the unscreened benchmark, for the raise to last. That&apos;s the number the first 90 days of creator data have
        to point toward.
      </p>
      <SensitivityChart />
      <SensitivityGrid />

      <Sub>Runway rule</Sub>
      <p className="sc-body" data-reveal>
        The gate decides whether a channel earns more budget; this rule decides whether the company can afford to keep going. Scaling continues only if
        the model, re-run on actual creator numbers, keeps cash above two months of fixed costs (about $27K) for the next 12 months. Otherwise paid ads
        drop to their floor and seeding holds flat. The first scheduled check is month 4: if creators are delivering under about 3.3 sales per sample,
        stop scaling and use the two-month buffer to raise a bridge or wind down. In the Plan, cash never falls below 4.5 months of fixed costs{" "}
        <Note>modeled</Note>.
      </p>

      <Sub>Why a $120K test, and why two months</Sub>
      <ul className="sc-list" data-reveal>
        <li>
          <strong>$20K a month</strong> gives each paid platform about 50 purchases a week, the volume both TikTok and Meta say an ad group needs to exit
          its learning phase: $9,000 on TikTok at about $41 a purchase, $10,700 on Meta at about $51, plus $300 on brand-name search. That&apos;s paid
          media; creator samples add about $3.6K.
        </li>
        <li>
          <strong>$60K would leave both platforms stuck in learning</strong>, so the test would measure the algorithm warming up, not the creative.{" "}
          <strong>$200K spends past the point of proof</strong> before the gate has said anything.
        </li>
        <li>
          <strong>Two passing months, not one,</strong> for three reasons. One month can be a single viral video; two months spans several creative
          refreshes, since ad fatigue sets in after about 8 days on average. Creators have up to 14 days to post after a sample arrives, so month one
          judges them on half their output. And two months of test-level spend (~860 paid purchases) pins acquisition cost within about ±7%, vs. ±9.5%
          for one month.
        </li>
        <li>
          <strong>Scaling steps are capped at 20% a month,</strong> because larger budget jumps restart the platform&apos;s learning phase.
        </li>
      </ul>

      <Sub>
        Three-year outlook <Note>modeled</Note>
      </Sub>
      <Table
        className="sc-numeric"
        head={["", ...ty.columns]}
        rows={[
          ["New customers", ...ty.new_customers.map(int)],
          ["Revenue", ...ty.revenue.map((n) => usd(n))],
          ["Marketing spend", ...ty.marketing_spend.map((n) => usd(n))],
          [<strong key="mp">Marketing profit</strong>, ...ty.marketing_profit.map((n) => <strong key={n}>{usd(n)}</strong>)],
          ["Acquisition cost", ...ty.acquisition_cost.map((n) => usd(n, 2))],
        ]}
      />
      <p className="sc-body" data-reveal>
        Marketing profit turns positive in July 2027, the first month after the test, and every month after. The company as a whole keeps drawing cash
        until May 2028, because two salaries ($13.3K a month) outweigh it until volume grows. The test itself costs about $56K of marketing losses over its
        six months. Growth flattens in 2029 because creator seeding hits its 400-samples-a-month cap, the level TikTok&apos;s own data ties to about $100K
        of monthly sales. At TikTok&apos;s next tier, about 1,000 samples a month, Year-3 revenue would be about $3.4M. That&apos;s shown as upside, not plan.
      </p>

      <Sub>Company view: salaries, funding and operations</Sub>
      <p className="sc-body" data-reveal>
        This is the full-company picture, kept short because it sits outside the marketing strategy. After two salaries ($160K a year) and overhead,
        company operating profit is −$206,792 in 2027, $49,537 in 2028 and $189,367 in 2029 <Note>modeled</Note>. Most of the Year-1 loss is salaries, not
        marketing.
      </p>
      <p className="sc-body" data-reveal>
        <strong>Funding: $325K</strong> <Note>modeled</Note>. That&apos;s the $274K Year-1 cash need if no gate ever passes, plus two months of fixed costs
        to wind down or pivot, rounded up. The Plan&apos;s own low point is $263K, so the raise covers both outcomes, and about $327K is left at the end of
        2029.
      </p>
      <CashChart />

      <Sub>Operations, briefly</Sub>
      <ul className="sc-list" data-reveal>
        <li>
          <strong>US contract manufacturing.</strong> Molded body, silicone basin and clip from US contract shops: $15.5K of tooling instead of a $195K
          molding line, and about $7.35 landed per unit, $1.70 of which is still an estimate awaiting quotes. Overseas manufacturing would probably be
          cheaper per unit. It wasn&apos;t modeled because tariffs, minimum order sizes and shipping disruptions change fast enough that a cost assumption
          made today could be wrong by launch. For a model meant to be defended, a domestic quote holds still. Revisit once volume justifies the risk.
        </li>
        <li>
          <strong>3PL fulfillment and a team of two.</strong> A third-party warehouse picks and packs at $3.20 an order. The team is an operations
          manager and a marketing specialist, at the original plan&apos;s salary costs.
        </li>
        <li>
          <strong>Amazon from 2028, as a defensive listing.</strong> At the 27.4% home &amp; kitchen ad cost of sales, each ad-driven Amazon order nets
          $0.31, so the model books no Amazon profit.
        </li>
      </ul>

      <Sub>Assumptions I&apos;d still stress-test</Sub>
      <ol className="sc-calls">
        <li data-reveal>
          <strong>The creator targets are the whole plan.</strong> A 90% post rate and 6 videos per creator are achievable benchmarks for screened
          creators, not averages. Unscreened, the channel fails like the others.
        </li>
        <li data-reveal>
          <strong>$1.70 of unit cost is estimated:</strong> clip hardware, assembly, inbound freight. Every $1 above estimate takes $1 off every order.
        </li>
        <li data-reveal>
          <strong>Organic lift (1.4×) is synthesized, not measured.</strong> At 1.2×, every channel&apos;s acquisition cost rises about 17%.
        </li>
        <li data-reveal>
          <strong>The standalone spare basin is a thin-margin product.</strong> At $14.99 with free shipping it earns $1.01 an order, so a shipping-rate
          increase would wipe that out. No 2-pack: one basin in use and one in the dishwasher is the full rotation.
        </li>
        <li data-reveal>
          <strong>Shipping is $9.99 on a $24.99 item.</strong> The conversion benchmarks behind the model come from typical stores, not ones charging 40%
          of the price in shipping, so real conversion could run lower. The fee stays because it covers postage; it&apos;s the first thing to test if
          conversion lags.
        </li>
        <li data-reveal>
          <strong>No returns are modeled,</strong> though the quality plan promises replacements or refunds.
        </li>
        <li data-reveal>
          <strong>The design isn&apos;t patented,</strong> and the competitive set shows how easily the category is copied.
        </li>
      </ol>

      <Sub>What we&apos;d validate first</Sub>
      <ol className="sc-calls">
        <li data-reveal>
          <strong>Clip fit:</strong> mount it on several counter types from 0.75 to 2.0 in thick, loaded to 3 lbs.
        </li>
        <li data-reveal>
          <strong>Unit cost:</strong> get real quotes for the $1.70 still estimated. Every $1 over cuts about $7.4K of 2027 contribution and about $38K by
          2029 <Note>modeled</Note>.
        </li>
        <li data-reveal>
          <strong>Shipping fee:</strong> A/B test $24.99 + $9.99 against an all-in price, measuring conversion against the 1.29% benchmark.
        </li>
        <li data-reveal>
          <strong>Returns:</strong> track the return and replacement rate from the first orders and add it to the model.
        </li>
      </ol>
    </Section>
  );
}
