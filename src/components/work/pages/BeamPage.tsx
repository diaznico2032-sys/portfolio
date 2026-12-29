import { Bullets, Panel, Prose, Section, Table } from "@/components/work/prose";
import SigningLookup from "@/components/work/SigningLookup";
import BeamWidget from "@/components/widgets/BeamWidget";

// Source: LARPING/beam/README.md, AUDIT.md (§1, the v1 verdict), public/data/signings.json (November 2026 run).

const V2 = [
  ["Effect", "Each club's outcome vs. league peers, across 12,800+ transfer windows."],
  ["Placebo", "Signings made one or two years later can't cause this year's lift, so what they “explain” is subtracted."],
  ["Shrink", "Noisy single-signing results are pulled toward the average (empirical Bayes)."],
  ["Weight", "Each measure is weighted by its link to next-season club revenue (150 club-seasons), checked out of sample."],
  ["Grade", "Percentiles: A top 10%, B next 20%, C middle 30%, D next 25%, F bottom 15%."],
];

/** Search is the hero; the method follows for anyone who wants to check it. */
export default function BeamPage() {
  return (
    <>
      {/* Search-first: the lookup is a floating console, one tier above every other panel on the page. */}
      <section aria-label="Look up a signing" className="site-wrap py-8 sm:py-12">
        <div className="@container card rounded-[28px] p-5 sm:p-8" style={{ boxShadow: "var(--elev-card), var(--elev-lift)" }}>
          <BeamWidget />
        </div>
      </section>

      <Section title="How v2 changed">
        <div className="grid gap-4 lg:grid-cols-2">
          <Panel>
            <p className="font-mono text-[12px] text-fg-3">Version 1</p>
            <pre className="mt-4 overflow-x-auto rounded-[8px] bg-well p-4 font-mono text-[12.5px] leading-relaxed text-fg">
{`Book cost  = fee / min(years, 5) + wage
Brand lift = followers × engagement
           + market-tier bonus (€)
Score      = Brand lift / Book cost`}
            </pre>
            <div className="mt-5">
              <Bullets
                tone="fail"
                items={[
                  "It added a headcount (followers × engagement) to a euro amount (the tier bonus).",
                  "Nothing turned attention into revenue.",
                  "Every input was an LLM estimate, never checked against a real outcome.",
                ]}
              />
            </div>
          </Panel>
          <Panel>
            <p className="font-mono text-[12px] text-fg-3">Version 2, rebuilt on public data</p>
            <ol className="mt-4 space-y-3">
              {V2.map(([k, v], i) => (
                <li key={k} className="grid grid-cols-[28px_1fr] gap-2">
                  <span className="font-mono text-[12px] leading-6 text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-[14px] leading-relaxed text-fg-2">
                    <span className="font-semibold text-fg">{k}.</span> {v}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[13px] text-fg-3">No LLM touches the grades.</p>
          </Panel>
        </div>
      </Section>

      <Section title="Placebo check">
        <div className="grid gap-8 lg:grid-cols-12">
          <Prose className="lg:col-span-5">
            <p>
              Clubs that spend big often grow anyway, so a simple model would credit the signing for growth that was already
              happening. Signings made a year or two later can&apos;t have caused this year&apos;s lift, so whatever they seem to
              explain gets subtracted.
            </p>
          </Prose>
          <Panel className="lg:col-span-7">
            <svg viewBox="0 0 560 180" role="img" aria-label="Timeline: the real signing at year 0, placebo signings at years 1 and 2, all compared against the same lift in year 0" className="w-full">
              <line x1="30" y1="120" x2="530" y2="120" stroke="var(--line-2)" strokeWidth="1.5" />
              {[
                { x: 110, label: "Signing", sub: "year 0", main: true },
                { x: 290, label: "Placebo", sub: "year +1", main: false },
                { x: 450, label: "Placebo", sub: "year +2", main: false },
              ].map((d) => (
                <g key={d.sub}>
                  <circle cx={d.x} cy="120" r="7" fill={d.main ? "#2FB36B" : "var(--surface)"} stroke={d.main ? "#2FB36B" : "var(--fg-3)"} strokeWidth="2" />
                  <text x={d.x} y="150" textAnchor="middle" className="fill-fg text-[13px] font-semibold">{d.label}</text>
                  <text x={d.x} y="168" textAnchor="middle" className="fill-fg-3 font-mono text-[11px]">{d.sub}</text>
                </g>
              ))}
              <rect x="60" y="30" width="100" height="40" rx="8" fill="#2FB36B" fillOpacity="0.12" stroke="#2FB36B" strokeOpacity="0.5" />
              <text x="110" y="55" textAnchor="middle" className="fill-fg text-[12px]">lift in year 0</text>
              <path d="M110 70 V110" stroke="#2FB36B" strokeWidth="1.5" />
              <path d="M290 110 C290 70 220 50 162 50" fill="none" stroke="var(--fg-3)" strokeDasharray="4 4" strokeWidth="1.5" />
              <path d="M450 110 C450 40 260 30 162 44" fill="none" stroke="var(--fg-3)" strokeDasharray="4 4" strokeWidth="1.5" />
              <text x="380" y="30" className="fill-fg-3 text-[11px]">can&apos;t cause it → selection</text>
            </svg>
          </Panel>
        </div>
      </Section>

      <Section title="Evidence">
        <div className="grid gap-4 md:grid-cols-2">
          <Panel>
            <p className="font-mono text-[12px] text-fg-3">Supported</p>
            <div className="mt-4">
              <Bullets tone="pass" items={["Signings raise club awareness (placebo-corrected) and home attendance.", "High-market-value signings raise on-pitch quality."]} />
            </div>
          </Panel>
          <Panel>
            <p className="font-mono text-[12px] text-fg-3">Not supported</p>
            <div className="mt-4">
              <Bullets
                tone="fail"
                items={["Signings don't measurably grow new-language audiences.", "Too little data to link signings to Forbes club valuations."]}
              />
            </div>
          </Panel>
        </div>
        <div className="mt-8">
          <Table
            head={["Dimension", "Evidence", "Drives the grade"]}
            rows={[
              ["Awareness", "Club's Wikipedia attention in 8 languages after the window, vs. league peers", "Yes"],
              ["Loyalty", "Home league attendance vs. league peers, capacity-aware", "Yes"],
              ["Perceived quality", "A club rating built from 89,000 match results, plus the player's market-value trend", "Shown, weight 0"],
              ["Associations", "How often readers click between the club's and player's Wikipedia articles", "Shown, weight 0"],
            ]}
          />
        </div>
        <p className="mt-4 max-w-[68ch] text-[13px] leading-relaxed text-fg-3">
          Method note: an F means a small lift, not harm. The weights beat a simple baseline by 1.7% on unseen seasons, and the
          attention forecast beat its baseline in all 8 test years.
        </p>
      </Section>

      <Section title="Findings">
        <Bullets
          items={[
            "A high fee didn't guarantee a brand lift. 75 of the 126 signings that cost €50M or more graded C or lower. Declan Rice (€116.6M) grades C, while Messi's free move to Inter Miami grades A.",
            "Price still helps a little. 40% of €50M+ signings grade A or B, compared with 30% of all signings. Harry Kane (€95M) grades A.",
            "On-pitch quality and brand impact are separate. Bellingham and Rice both grade A on quality, but B and C on brand.",
          ]}
        />
      </Section>

      <Section title="All signings" id="signing-lookup">
        <Panel>
          <SigningLookup />
        </Panel>
      </Section>
    </>
  );
}
