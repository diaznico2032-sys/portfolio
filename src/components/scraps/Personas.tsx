import type { ReactNode } from "react";
import { Code, Section } from "./ui";

type Persona = {
  name: string;
  rank: string;
  segment: ReactNode;
  facts: [string, ReactNode][];
  quote: string;
};

const PERSONAS: Persona[] = [
  {
    name: "Maya & Jordan",
    rank: "Primary · priority 1 · launch 2027",
    segment: (
      <>
        Time-pressed young families <Code>PRIZM F22 · Fast Track Couples</Code>
      </>
    ),
    facts: [
      ["Segment size & growth", "3.93M US households, +3.60%/yr"],
      ["Who", "Young, upwardly mobile suburban couples and families. 90% are under 35, most are married homeowners, two-thirds have children."],
      ["Illustration", "32 and 33, own a starter home, one toddler, both work full time, cook most weeknights"],
      ["Pain points", "Weeknight prep with a kid underfoot; every walk to the trash can interrupts the cook and spreads mess"],
      ["What Scraps solves", "“Keep Cooking. Skip the Trip.”: scraps go off the board in one sweep"],
      ["Buying behavior", "Receptive to new products, compares prices online, buys online"],
      ["Willingness to pay", "$24.99 fits the plan's “purchasing power” description; expect them to price-check against Amazon alternatives"],
      ["Media habits", "Internet radio, addressable TV, mobile display, online shopping"],
      ["Acquisition channels", "Creator videos on TikTok Shop (the core), Spark Ads on proven creator videos, Meta Reels during the test"],
    ],
    quote: "I'm chopping, the toddler's yelling, and I'm walking onion peels across the kitchen.",
  },
  {
    name: "Priya",
    rank: "Secondary · priority 2 · added 2028",
    segment: (
      <>
        Small-kitchen renters <Code>PRIZM K37 · Wired for Success</Code>
      </>
    ),
    facts: [
      ["Segment size & growth", "1.40M US households, +1.84%/yr"],
      ["Who", "Young, mid-income singles and couples, about two-thirds aged 25–45. College-educated, childless, renting apartments."],
      ["Illustration", "28, rents a one-bedroom with a galley kitchen, cooks ambitious recipes on weekends"],
      ["Pain points", "Almost no counter space; a scrap bowl takes the room needed for prep. Can't drill into a rental counter."],
      ["What Scraps solves", "Hangs off the edge, so no counter space is lost. Tool-free and surface-protecting, so it's rental-safe."],
      ["Buying behavior", "Researches purchases online, receptive to new products, enjoys gourmet cooking"],
      ["Willingness to pay", "Has discretionary income but researches first, so reviews and demo video carry the sale at $24.99"],
      ["Media habits", "Streaming TV, mobile messaging, email, mobile display and video"],
      ["Acquisition channels", "Creator demos reposted to YouTube Shorts, Google Search on the brand name, reviews"],
    ],
    quote: "My counter is the size of a cutting board. I don't have room for a scrap bowl too.",
  },
];

export default function Personas() {
  return (
    <Section
      id="personas"
      tone="forest"
      kicker="04 · Personas"
      title="Target buyer personas"
      lede="The launch is built for one buyer: time-pressed young families. Small-kitchen renters come next. Segments lead with plain names; the PRIZM code stays as a small source tag."
    >
      <div className="sc-grid sc-grid-2">
        {PERSONAS.map((p) => (
          <article key={p.name} className="sc-persona" data-reveal>
            <p className="sc-kicker">{p.rank}</p>
            <h3 className="sc-persona-name">{p.name}</h3>
            <p className="sc-persona-seg">{p.segment}</p>
            <blockquote className="sc-persona-quote">&ldquo;{p.quote}&rdquo;</blockquote>
            <dl className="sc-dl">
              {p.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <p className="sc-fine" data-reveal>
        Segment facts come from the original plan. Names, ages, quotes and day-to-day details are illustrations built on those facts. The plan&apos;s media
        habits include radio and addressable TV for young families, but the rebuilt budget funds only digital channels, so the acquisition channels list
        those.
      </p>

      <div className="sc-after" data-reveal>
        <h3 className="sc-h3">After the model: who Campaign 2 adds</h3>
        <p>
          From 2029, &ldquo;Reclaim Your Counter&rdquo; widens to three more segments: affluent young food lovers (Couples with Clout <Code>A05</Code>), busy
          families in smaller cities (Family Fun-tastic <Code>B09</Code>) and singles in city apartments (Urban Edge <Code>G25</Code>). They sit outside the
          three-year model, so they&apos;re a direction, not a forecast.
        </p>
      </div>
    </Section>
  );
}
