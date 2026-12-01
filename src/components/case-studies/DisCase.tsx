"use client";

import { Block, Bullets, CaseBody, CaseHeader, Chips, Section, Stats, Table } from "./parts";

// Source: Downloads/DIS_Linear_Regression_Model.pdf (statsmodels OLS summary, run Feb 16, 2026) and the Colab script.

export default function DisCase() {
  return (
    <CaseBody>
      <CaseHeader
        eyebrow="Class project · Econometrics"
        title="The Walt Disney Company ($DIS)"
        intro="A three-factor regression built for class: how much of Disney's share price can the broad market, a streaming rival and interest rates explain?"
      />
      <Stats
        items={[
          { value: "0.844", label: "R² and adjusted R²" },
          { value: "1,256", label: "Daily observations" },
          { value: "2,261", label: "F-statistic (p < 0.001)" },
          { value: "5 yrs", label: "Feb 2021 to Feb 2026" },
        ]}
      />

      <Section title="Specification">
        <div className="overflow-x-auto rounded-2xl bg-frame-2 px-4 py-3.5 font-mono text-[13.5px] text-ink">
          DIS<sub>t</sub> = β<sub>0</sub> + β<sub>1</sub>·S&amp;P500<sub>t</sub> + β<sub>2</sub>·NFLX<sub>t</sub> + β
          <sub>3</sub>·TNX<sub>t</sub> + ε<sub>t</sub>
        </div>
        <p>
          Five years of daily closes for Disney, the S&amp;P 500, Netflix and the 10-year Treasury yield (^TNX), pulled with
          yfinance and fit by ordinary least squares in statsmodels.
        </p>
      </Section>

      <Section title="Coefficients">
        <Table
          numeric
          head={["Term", "Coefficient", "Std. error", "t", "95% CI"]}
          rows={[
            ["Constant", "194.0985", "2.756", "70.43", "[188.69, 199.51]"],
            ["S&P 500", "−0.0040", "0.001", "−4.35", "[−0.006, −0.002]"],
            ["Netflix", "0.4885", "0.026", "18.67", "[0.437, 0.540]"],
            ["10-year yield", "−25.8729", "0.362", "−71.50", "[−26.58, −25.16]"],
          ]}
        />
      </Section>

      <Section title="Reading it">
        <Bullets
          items={[
            "Rates dominate. Each point on the 10-year yield goes with −$25.87 on the modeled price. The yield rose from 1.30% to 4.06% over the window, worth about −$71 on its own.",
            "Netflix moves with Disney: +$0.49 per dollar of NFLX, consistent with investors pricing streaming as one trade.",
            "The S&P 500 term is small and negative. With rates and Netflix already in the model, the drivers overlap; it doesn't mean the market hurts Disney.",
          ]}
        />
      </Section>

      <Section title="Entertainment takeaways">
        <Bullets
          items={[
            "Disney traded like a long-duration asset: parks, content and Disney+ pay off over years, so a higher discount rate weighs on today's price.",
            "These are associations between price levels over one window, not causal effects. The fixes below are how I'd test them properly.",
          ]}
        />
      </Section>

      <Section title="What I'd do differently now">
        <Bullets
          items={[
            "Model daily returns instead of price levels. Prices that trend together can produce a high R² by coincidence (spurious regression).",
            "Hold out the last year as a test set and check the residuals for autocorrelation.",
            "Add Disney-specific drivers like park attendance or Disney+ subscribers, so the model explains Disney rather than the market.",
          ]}
        />
        <p>A follow-up version swapped in CPI and Google search interest to compare the pull of the economy with marketing attention.</p>
      </Section>

      <Block className="mt-12">
        <Chips items={["Python", "statsmodels", "pandas", "yfinance", "matplotlib", "Google Colab"]} />
      </Block>
    </CaseBody>
  );
}
