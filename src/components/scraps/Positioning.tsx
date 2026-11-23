import { Card, Code, Section, Sub, Table } from "./ui";

const link = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noreferrer">
    {label}
  </a>
);

export default function Positioning() {
  return (
    <Section
      id="positioning"
      tone="linen"
      kicker="01 · Positioning"
      title="Executive overview & brand positioning"
      lede="Scraps is a $24.99 clip-on counter bin sold direct to consumers. The rebuilt plan grows it creator-first to about 38,000 customers a year and $1.41M of revenue by Year 3."
    >
      <Sub>Problem and market gap</Sub>
      <p className="sc-body" data-reveal>
        Home cooks carry scraps from the cutting board to the trash can mid-prep, which slows cooking and spreads mess. In a 50-person survey, no
        existing option scored above 4.10 out of 7 on the three jobs that matter.
      </p>
      <Table
        className="sc-numeric"
        head={["Current solution", "Access & convenience", "Workflow efficiency", "Prep-space efficiency"]}
        rows={[
          ["Traditional trash can", "4.10", "3.56", "3.56"],
          ["Countertop container", "3.74", "4.02", "3.46"],
          ["Sink garbage disposal", "3.54", "3.32", "3.80"],
        ]}
      />
      <p className="sc-fine" data-reveal>
        Scale: 1–7. Source: original plan&apos;s Food Preparation Waste Survey, n = 50.
      </p>

      <Sub>Competitive set</Sub>
      <p className="sc-body" data-reveal>
        The original plan named only generic competitors. Direct ones already exist:
      </p>
      <Table
        head={["Product", "How it mounts", "Price"]}
        rows={[
          [link("https://fullcirclehome.com/products/scrap-happy", "Full Circle Counter Catcher"), "Wire rim clips over a cabinet door or drawer", "$15.99–$19.99"],
          [
            link("https://www.leevalley.com/en-us/shop/kitchen/trash-recycling-and-compost/compost/67384-countertop-collection-bin", "Lee Valley Countertop Collection Bin"),
            "Hangs over a cupboard door or drawer front",
            "$26.50",
          ],
          [
            link("https://www.target.com/p/joseph-joseph-compo-4-compost-bin-waste-caddy-4-liters-gray/-/A-79729392", "Joseph Joseph Compo 4"),
            "Screwed-in bracket",
            "$19.99",
          ],
          [<strong key="s">Scraps</strong>, <strong key="m">Clamps to the counter edge itself; basin flips inside out</strong>, <strong key="p">$24.99</strong>],
        ]}
      />
      <p className="sc-body" data-reveal>
        Scraps&apos; price sits inside the $16–$27 range. Its edge is narrower than the original plan claimed but easier to defend: it mounts where the
        knife is, with no cabinet door needed below, and the basin empties by flipping instead of tipping.
      </p>

      <Sub>The solution</Sub>
      <div className="sc-grid sc-grid-4">
        <Card title="Mounts at the counter edge">
          <p>
            Two clips, one at each end of the bin. Each has a flat top arm that rests on the counter and a springy bottom arm that presses up from
            below, so it fits counters 0.75–2.0 in thick. The rim sits level with the counter, it mounts without tools, and it holds up to 3 lbs.
          </p>
        </Card>
        <Card title="Sweep in, flip out">
          <p>The silicone basin flips inside out to empty straight into a trash can or compost bucket.</p>
        </Card>
        <Card title="Reusable">
          <p>Dishwasher-safe and replaces the bin-and-bag combo. The body is molded from recycled (PCR) plastic.</p>
        </Card>
        <Card title="Takes no counter space">
          <p>It hangs off the edge instead of sitting on the prep surface.</p>
        </Card>
      </div>

      <Sub>Positioning statement</Sub>
      <blockquote className="sc-quote" data-reveal>
        For time-pressed home cooks, Scraps is the food-scrap bin that clamps to the counter edge itself, so scraps go from cutting board to bin in one
        sweep. Unlike bins that hang from a cabinet door, it sits right where you cut, then flips inside out to empty.
      </blockquote>
      <details className="sc-details" data-reveal>
        <summary>The original plan&apos;s version</summary>
        <p>
          For home cooks seeking a more convenient and efficient food preparation experience, Scraps provides an accessible, space-saving food waste
          solution that attaches directly to the countertop edge. Unlike traditional kitchen trash cans or sink garbage disposals, Scraps keeps food
          waste disposal within reach without occupying valuable counter space. Its unique mounting clip and flip-to-empty design allow consumers to
          easily collect and dispose of food scraps, reducing unnecessary movement and interruptions while improving workflow efficiency and keeping the
          preparation area organized.
        </p>
      </details>

      <Sub>Key strategic calls</Sub>
      <ol className="sc-calls">
        <li data-reveal>
          <strong>Creators sell, ads amplify.</strong> At benchmark rates a paid-social customer costs $29–$36 against a value of about $14. Screened
          TikTok Shop creators bring that to $2.57.
        </li>
        <li data-reveal>
          <strong>Money follows proof.</strong> A 6-month, $120K test sized to clear each platform&apos;s learning phase. A channel scales only after it
          pays for itself two months running.
        </li>
        <li data-reveal>
          <strong>Segment sequencing.</strong> Launch on time-pressed young families (Fast Track Couples <Code>F22</Code>), the largest and fastest-growing
          segment (3.93M households, +3.6% a year), then add segments as campaigns change.
        </li>
        <li data-reveal>
          <strong>A sub-$25 core plus a repeat product.</strong> $24.99 + $9.99 shipping stays. The spare basin adds a second purchase the original plan
          never modeled.
        </li>
        <li data-reveal>
          <strong>Asset-light until volume is proven.</strong> US contract manufacturing and a 3PL warehouse instead of a $195K molding line and 6 assembly
          staff.
        </li>
      </ol>
    </Section>
  );
}
