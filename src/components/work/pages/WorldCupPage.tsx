import { Numbered, Panel, Prose, Section } from "@/components/work/prose";
import { CalibrationChart, HoldoutChart, ScorelineHeatmap } from "@/components/work/WorldCupCharts";
import WorldCupWidget from "@/components/widgets/WorldCupWidget";
import data from "@/lib/data/worldcup-2026.json";

// Source: LARPING/soccer_forecast.py and run.log (June 2026); the walk-forward re-run over the 2026 World Cup in
// src/lib/data/worldcup-2026.json (results: martj42/international_results, November 2026).

type WcMatch = { d: string; st: string; h: string; a: string; hs: number; as: number; b: number[] };
const matches = data.matches as unknown as WcMatch[];
const s = data.summary;

const result = (m: WcMatch) => (m.hs > m.as ? 0 : m.hs === m.as ? 1 : 2);
const fav = (m: WcMatch) => m.b.indexOf(Math.max(...m.b));
const said = (m: WcMatch, i: number) => (i === 0 ? `${m.h} win` : i === 1 ? "a draw" : `${m.a} win`);
const day = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const pct = (v: number) => `${(v * 100).toFixed(0)}%`;
const RED = "#E5484D";

const graded = matches.map((m) => ({ m, p: m.b[result(m)], f: fav(m), hit: fav(m) === result(m) }));
const misses = [...graded].sort((x, y) => x.p - y.p).slice(0, 5);
const calls = graded.filter((g) => g.hit).sort((x, y) => y.p - x.p).slice(0, 5);

function MatchList({ title, sub, items }: { title: string; sub: string; items: typeof graded }) {
  return (
    <Panel>
      <p className="text-[15px] font-semibold">{title}</p>
      <p className="mt-0.5 text-[13px] text-fg-3">{sub}</p>
      <ul className="mt-3">
        {items.map((g) => (
          <li key={`${g.m.d}${g.m.h}`} className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 text-[14px] last:border-0">
            <span className="min-w-0">
              <span className="text-fg">
                {g.m.h} {g.m.hs}–{g.m.as} {g.m.a}
              </span>
              <span className="block text-[12px] text-fg-3">
                {g.m.st} · {day(g.m.d)} · model favored {said(g.m, g.f)}
              </span>
            </span>
            <span className="shrink-0 font-mono text-[13px] text-fg">{pct(g.p)}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/** Match centre: all 104 matches at a glance, then any single match, then how well-calibrated the whole thing was. */
export default function WorldCupPage() {
  const bars = [
    { name: "Naive base rate", v: s.brier_naive },
    { name: "Poisson ratings alone", v: s.brier_poisson },
    { name: "Blended (Poisson + Random Forest)", v: s.brier_blend },
  ];

  return (
    <>
      <section aria-label="All 104 matches" className="site-wrap py-8 sm:py-12">
        <Panel>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-[15px] font-semibold">Every match of the 2026 World Cup</p>
            <p className="flex items-center gap-4 text-[13px] text-fg-3">
              <span className="flex items-center gap-1.5">
                <span aria-hidden className="size-3 rounded-[3px]" style={{ background: RED }} /> favorite won ({s.favorite_hits})
              </span>
              <span className="flex items-center gap-1.5">
                <span aria-hidden className="size-3 rounded-[3px] ring-1 ring-inset ring-line-2" /> it didn&apos;t ({s.matches - s.favorite_hits})
              </span>
            </p>
          </div>
          <ol className="mt-5 grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1.5 sm:gap-2 lg:grid-cols-[repeat(26,minmax(0,1fr))]" aria-label={`${s.favorite_hits} of ${s.matches} favorites won`}>
            {graded.map((g, i) => (
              <li
                key={i}
                title={`${day(g.m.d)}: ${g.m.h} ${g.m.hs}–${g.m.as} ${g.m.a}. Model favored ${said(g.m, g.f)} (${pct(g.m.b[g.f])}).`}
                className="aspect-square rounded-[4px]"
                style={g.hit ? { background: RED, opacity: 0.35 + g.p * 0.65 } : { boxShadow: "inset 0 0 0 1px var(--line-2)" }}
              >
                <span className="sr-only">
                  {g.m.h} {g.m.hs}–{g.m.as} {g.m.a}: {g.hit ? "favorite won" : "favorite did not win"}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[13px] text-fg-3">In order of kickoff. Darker means the model was more confident in the result that happened.</p>
        </Panel>
      </section>

      <Section title="Pick a match">
        <Prose>
          <p>
            Each forecast was made walk-forward: the model was refit for every match day using only results from before that day. Pick
            a game to see the pre-match odds, run your own 10,000 simulations, and compare with what happened.
          </p>
        </Prose>
        <Panel className="@container mt-6">
          <WorldCupWidget />
        </Panel>
      </Section>

      <Section title="How good was it?">
        <div className="grid gap-4 lg:grid-cols-3">
          <figure className="rounded-[20px] bg-white p-5 shadow-[var(--shadow-e2)] ring-1 ring-line sm:p-6">
            <figcaption className="text-[15px] font-semibold">Brier score over the tournament</figcaption>
            <p className="mt-0.5 text-[13px] text-fg-3">Lower is better · all {s.matches} matches</p>
            <ul className="mt-5 space-y-3">
              {bars.map((b, i) => (
                <li key={b.name}>
                  <div className="flex items-baseline justify-between gap-3 text-[13px]">
                    <span className={i === 2 ? "font-medium text-fg" : "text-fg-2"}>{b.name}</span>
                    <span className="font-mono text-fg">{b.v.toFixed(4)}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-track">
                    <div className="h-full rounded-full" style={{ width: `${((b.v - 0.45) / (0.7 - 0.45)) * 100}%`, background: i === 0 ? "var(--fg-3)" : RED, opacity: i === 0 ? 0.5 : i === 1 ? 0.45 : 1 }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] leading-relaxed text-fg-3">
              Honest read: in this test the blend scored the same as Poisson alone (0.482 vs. 0.482). The Random Forest didn&apos;t add
              anything here. Both beat the naive baseline by about 24%.
            </p>
          </figure>
          <HoldoutChart />
          <CalibrationChart />
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <MatchList title="Biggest misses" sub="The result, and the chance the model gave it" items={misses} />
          <MatchList title="Most confident correct calls" sub="Favorites that won, by pre-match probability" items={calls} />
        </div>
      </Section>

      <Section title="The miss I kept">
        <div className="grid gap-8 lg:grid-cols-12">
          <Prose className="lg:col-span-6">
            <p>
              USA beat Paraguay 4–1 on June 12, 2026. The model had Paraguay as slight favorites, 40% to 32%, and gave the exact 4–1
              score less than a 1% chance. I left it in, because calibration across hundreds of matches matters more than any one call.
            </p>
            <p>
              A week later it favored Australia over the USA, 42% to 30%. The USA won 2–0. The scoreline grid here is the original pre-tournament version of that forecast.
            </p>
          </Prose>
          <div className="lg:col-span-6 lg:max-w-[520px]">
            <ScorelineHeatmap />
          </div>
        </div>
      </Section>

      <Section title="How it works">
        <Numbered
          items={[
            "Ratings: a time-decayed Poisson model in the Dixon-Coles tradition. Old matches barely count, and who you played matters as much as the score.",
            "Style: penalty dependence and late-goal share from goal-level data, shrunk toward the average when a team's sample is thin.",
            "Blend: a scikit-learn Random Forest, mixed with the Poisson model at the weight that minimizes Brier score on the holdout.",
            "Simulation: each match's scoreline grid is sampled to get win, draw and loss odds (10,000 draws per match here; the published USA–Australia figure used 500,000).",
          ]}
        />
      </Section>
    </>
  );
}
