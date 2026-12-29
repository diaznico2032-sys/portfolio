import type { ReactNode } from "react";
import { Bullets, Note, Panel, Section } from "@/components/work/prose";
import DisWidget from "@/components/widgets/DisWidget";

// Source: Downloads/DIS_Linear_Regression_Model.pdf (statsmodels OLS summary, run Feb 16, 2026) and the Colab script.

/** A notebook cell: a gutter label like Colab's, then the cell. */
function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 md:grid-cols-[72px_1fr] md:gap-4">
      <p className="pt-4 font-mono text-[12px] text-fg-3 md:text-right">{label}</p>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

const COEFS: [string, string, string, string, string][] = [
  ["Constant", "194.0985", "2.756", "70.43", "[188.69, 199.51]"],
  ["S&P 500", "−0.0040", "0.001", "−4.35", "[−0.006, −0.002]"],
  ["Netflix", "0.4885", "0.026", "18.67", "[0.437, 0.540]"],
  ["10-year yield", "−25.8729", "0.362", "−71.50", "[−26.58, −25.16]"],
];

export default function DisPage() {
  return (
    <>
      <section aria-label="The model" className="site-wrap space-y-5 py-8 sm:py-12">
        <Cell label="In [1]">
          <Panel className="font-mono text-[14px] text-fg sm:text-[15px]">
            DIS<sub>t</sub> = β<sub>0</sub> + β<sub>1</sub>·S&amp;P500<sub>t</sub> + β<sub>2</sub>·NFLX<sub>t</sub> + β<sub>3</sub>·TNX<sub>t</sub> + ε<sub>t</sub>
            <p className="mt-3 font-sans text-[14px] leading-relaxed text-fg-2">
              Daily closes, February 2021 to February 2026, pulled with yfinance and fit by ordinary least squares in statsmodels.
            </p>
          </Panel>
        </Cell>
        <Cell label="Out [1]">
          <div className="overflow-x-auto rounded-[20px] bg-white shadow-[var(--shadow-e2)] ring-1 ring-line">
            <table className="w-full min-w-[560px] text-left font-mono text-[13px]">
              <thead>
                <tr className="border-b border-line text-[12px] text-fg-3">
                  {["Term", "Coefficient", "Std. error", "t", "95% CI"].map((h) => (
                    <th key={h} scope="col" className="px-5 py-3 font-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COEFS.map((r) => (
                  <tr key={r[0]} className="border-b border-line last:border-0">
                    {r.map((c, j) => (
                      <td key={j} className={j === 0 ? "px-5 py-3 font-sans text-[14px] text-fg" : "px-5 py-3 text-fg-2"}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line px-5 py-4 font-mono text-[13px] text-fg-2">
              <span>R² 0.844</span>
              <span>Adj. R² 0.844</span>
              <span>F 2,261 (p &lt; 0.001)</span>
              <span>n = 1,256</span>
            </div>
          </div>
          <Note className="mt-3">
            That R² is inflated. This regresses price levels, and prices that trend together can fit well by coincidence (a spurious
            regression). Read the coefficients as associations over one window, not effects.
          </Note>
        </Cell>
        <Cell label="In [2]">
          <Panel className="@container">
            <DisWidget />
          </Panel>
        </Cell>
      </section>

      <Section title="Reading it">
        <div className="grid gap-8 lg:grid-cols-2">
          <Bullets
            items={[
              "Interest rates had the strongest link. Each point on the 10-year yield goes with −$25.87 on the modeled price. The yield rose from 1.30% to 4.06% over the window, which goes with about −$71 on its own.",
              "Netflix moves with Disney: +$0.49 per dollar of NFLX, consistent with investors pricing streaming as one trade.",
              "The S&P 500 term is small and negative. With rates and Netflix already in the model the drivers overlap; it doesn't mean the market hurts Disney.",
            ]}
          />
          <Bullets
            items={[
              "One reading: investors may price Disney like a long-duration asset, since parks, content and Disney+ pay off over years, so a higher discount rate would weigh on today's price. The regression can't prove that.",
              "An earlier version (January 2026) used CPI and Google search interest instead, to compare the economy's pull with marketing attention.",
            ]}
          />
        </div>
      </Section>

      <Section title="What I'd do differently now">
        <ol className="grid gap-px overflow-hidden rounded-[20px] bg-line ring-1 ring-line md:grid-cols-3">
          {[
            ["Model returns", "Daily returns instead of price levels, which removes the shared trend that inflates R²."],
            ["Hold out a year", "Fit on four years, test on the last one, and check the residuals for autocorrelation."],
            ["Add Disney's own drivers", "Park attendance or Disney+ subscribers, so the model explains Disney rather than the market."],
          ].map(([k, v], i) => (
            <li key={k} className="bg-white px-5 py-5">
              <p className="font-mono text-[12px] text-fg-3">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 text-[16px] font-semibold tracking-[-0.01em]">{k}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-fg-2">{v}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
