"use client";

import { Block, Bullets, CaseBody, CaseHeader, Chips, Section, Stats, Steps, Table } from "./parts";
import SigningLookup from "./SigningLookup";

// Source: LARPING/beam/README.md, AUDIT.md, data/signing_grades.parquet (Nov 2026 run).

export default function BeamCase() {
  return (
    <CaseBody>
      <CaseHeader
        eyebrow="Personal project · Sports analytics"
        title="BEAM: Brand Equity Acquisition Model"
        intro="Clubs judge signings on the pitch. BEAM measures the commercial half: did a signing get more people paying attention to the club and filling its seats, and was that worth the fee?"
      />
      <Stats
        items={[
          { value: "4,965", label: "Signings graded, 2016 onward" },
          { value: "12,800+", label: "Club × transfer-window observations" },
          { value: "150", label: "Club-seasons of revenue data" },
          { value: "8", label: "Wikipedia languages tracked" },
        ]}
      />

      <Section title="The idea">
        <p>
          A transfer fee is a customer-acquisition cost. The return is the lift in the buying club&apos;s brand. I first
          specified the model that way as BEAM, then audited my own first version, graded it a D+, and rebuilt it on public
          data. The current engine grades four brand-equity dimensions from Aaker&apos;s framework and runs internally as
          Signing Brand Impact.
        </p>
        <p>Each signing gets a brand-impact grade (A–F) with a likely range, a value-for-money grade, and a grade per dimension.</p>
      </Section>

      <Section title="Data">
        <Table
          head={["Dimension", "Evidence", "Drives the grade"]}
          rows={[
            ["Awareness", "Club's Wikipedia attention in 8 languages after the window, vs. league peers", "Yes"],
            ["Loyalty", "Home league attendance vs. league peers, capacity-aware", "Yes"],
            ["Perceived quality", "Club Elo computed from 89k results, plus the player's market-value trend", "Shown, weight 0"],
            ["Associations", "Wikipedia clickstream between club and player articles", "Pre-registered rule"],
          ]}
        />
        <p>
          Transfers, fees and market values come from Transfermarkt, mapped to clubs through Wikidata. Revenue weights come
          from the Deloitte Money League. Everything is cached in DuckDB so the panel can be rebuilt from scratch.
        </p>
      </Section>

      <Section title="Method">
        <Steps
          steps={[
            {
              label: "EFFECT",
              title: "Measure each dimension",
              body: "A club × transfer-window panel compares each club's outcome against league peers, with controls fixed before the window.",
            },
            {
              label: "PLACEBO",
              title: "Remove selection",
              body: "A placebo pairs each outcome with signings made one or two years later. Whatever those “explain” is selection (ambitious clubs buy big), and it's subtracted.",
            },
            {
              label: "SHRINK",
              title: "Weigh signal against noise",
              body: "A signing's realized outcome counts only as far as such outcomes carry signal (empirical Bayes). For awareness and loyalty that share is zero, so those grade the selection-corrected expected effect.",
            },
            {
              label: "WEIGHT",
              title: "Tie it to revenue",
              body: "Each dimension is weighted by its measured effect on next-season club revenue, validated out of sample.",
            },
            {
              label: "GRADE",
              title: "Percentile grades with a range",
              body: "A top 10%, B next 20%, C middle 30%, D next 25%, F bottom 15%. Each signing is re-scored 200 times with measurement and coefficient noise to give its likely range.",
            },
          ]}
        />
        <p>
          An LLM appears in one place: an optional wage estimate on a single-player report, used only for a cost-coverage
          line. It never touches the grades.
        </p>
      </Section>

      <Section title="What the evidence shows">
        <Bullets
          tone="pass"
          items={[
            "Signings raise club awareness (placebo-corrected) and home attendance.",
            "High-market-value signings raise on-pitch quality.",
          ]}
        />
        <Bullets
          tone="fail"
          items={[
            "No support for wider geographic reach: signings don't measurably grow new-language audiences.",
            "Too little data to link signings to Forbes club valuations.",
          ]}
        />
        <p>
          Measured awareness and loyalty effects are non-negative on average, so an F means a small brand contribution, not
          proven harm.
        </p>
      </Section>

      <Section title="Commercial reading">
        <Bullets
          items={[
            "The fee barely predicts the brand return. Messi's free move to Inter Miami tops all 4,965 signings; Declan Rice at €116.6M grades C.",
            "Paying more can still pay off: Harry Kane at €95M lands in the top 5% for brand impact and grades B for value.",
            "Perceived quality and brand impact are different assets. Bellingham and Rice both grade A on quality, but B and C on brand.",
          ]}
        />
      </Section>

      <Section title="Look up any signing">
        <p>All 4,965 graded signings from the November 2026 run. Search a player or club, filter by grade, and open a row for the detail.</p>
        <div id="signing-lookup" className="scroll-mt-6">
          <SigningLookup />
        </div>
      </Section>

      <Section title="Next">
        <p>
          A pre-registered forward test: grade the summer 2026 signings now, then score the predictions in February 2027.
        </p>
      </Section>

      <Block className="mt-12">
        <Chips items={["Python", "DuckDB", "pandas", "statsmodels", "scipy", "Streamlit", "Transfermarkt", "Wikipedia pageviews"]} />
      </Block>
    </CaseBody>
  );
}
