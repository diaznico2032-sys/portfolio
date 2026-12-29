/**
 * Single source of truth for site copy and project facts.
 *
 * Every number traces to a source on Nick's machine (checked 2026-12-28, see AUDIT_REPORT.md):
 *  - Resume:      Downloads/Nicolas-Diaz-Bedregal-Resume.pdf (roles, JMU figures). The resume wins.
 *  - On Running:  public/case-studies/on-running/slide-*.webp and the PDF beside them.
 *  - Scraps:      content/scraps/case-study-source.md + chart-data.json (Scraps Rebuild Model)
 *  - NarrateIQ:   temp_llc/narrateiq/NARRATEIQ_RESUME_AUDIT.md (2026-11-17), billing/stripe_billing.py
 *  - BEAM:        LARPING/beam/README.md, AUDIT.md, public/data/signings.json (4,965 rows)
 *  - World Cup:   LARPING/soccer_forecast.py, run.log, src/lib/data/worldcup-2026.json
 *  - $DIS:        Downloads/DIS_Linear_Regression_Model.pdf (statsmodels OLS, run Feb 16, 2026)
 */

export const site = {
  name: "Nicolas Diaz",
  // Only for search engines (JSON-LD alternateName) and documents that already carry it.
  legalName: "Nicolas Diaz-Bedregal",
  email: "nickdiaz.nfd@gmail.com",
  resumeFile: "Nicolas-Diaz-Bedregal-Resume.pdf",
  githubHref: "https://github.com/diaznico2032-sys",
  linkedinHref: "https://www.linkedin.com/in/nickdiazbedregal/",
  narrateHref: "https://narrate-iq.com",
  updated: "December 2026",
};

export const hero = {
  line: "Brand and go-to-market strategy, backed by models and tools I build myself.",
  facts: [
    { k: "Studying", v: "B.B.A. Marketing and B.S. Economics, James Madison University, class of 2028" },
    { k: "Now", v: "Strategic Marketing & Fan Engagement Intern, JMU Athletics. Founder of NarrateIQ (pre-launch)." },
    { k: "Looking for", v: "A summer 2027 internship in brand management, marketing analytics or commercial strategy" },
  ],
};

export type Slug = "on-running" | "scraps" | "narrateiq" | "beam" | "world-cup" | "dis";

export type Project = {
  slug: Slug;
  title: string;
  /** What kind of work it is, in plain words. */
  kicker: string;
  /** One line for the Work rail. */
  line: string;
  /** The page intro. */
  intro: string;
  /** Search and link-preview description. */
  description: string;
  /** The project's colour: a 2px edge and its chart series, never a fill. */
  edge: string;
  stat: { value: string; label: string };
  cta: string;
  image: { src: string; width: number; height: number; position?: string; fit?: "contain"; wideCover?: boolean; bg?: string; alt: string };
  meta: [string, string][];
};

/** Display order: brand and strategy first, then the models. */
export const projects: Project[] = [
  {
    slug: "on-running",
    title: "On Running",
    kicker: "Brand audit · 2026",
    line: "I sell running shoes at Dick's. On is a brand people wear to class and rarely train in. Six slides on how On could turn those buyers into runners.",
    intro:
      "I sell running shoes at Dick's. On is one of the brands people wear to class and one of the last I'd recommend to someone training for a race. This six-slide audit is about closing that gap, and how I'd measure whether it worked: by who buys a second pair.",
    description: "A six-slide brand audit of On Running: how On could turn style buyers into everyday runners, and how to measure it.",
    edge: "#C8643C",
    stat: { value: "30 pairs", label: "a store event has to sell to break even (modeled)" },
    cta: "View the deck",
    image: { src: "/case-studies/on-running/slide-1.webp", width: 2400, height: 1350, position: "78% 50%", fit: "contain", wideCover: true, bg: "#F3EEE6", alt: "Cover slide of the On Running brand audit" },
    meta: [["Type", "Independent brand audit"], ["When", "2026"], ["Format", "6 slides + PDF"]],
  },
  {
    slug: "scraps",
    title: "Scraps",
    kicker: "Go-to-market plan · COB 300, continued",
    line: "A $24.99 clip-on counter bin. I took my team's course plan further on my own: revised it, rebuilt the model on 2026 benchmarks, and wrote the go-to-market.",
    intro:
      "Scraps is a $24.99 clip-on counter bin. It started as my eight-person COB 300 team's business plan at JMU in fall 2026. I kept going on my own: I revised the plan, rebuilt its financial model on 2026 benchmarks, and wrote a creator-led go-to-market strategy. Nothing has launched; every figure here is a modeled projection.",
    description: "Scraps: a course business plan rebuilt on 2026 benchmarks, with a creator-led TikTok Shop go-to-market and a $120K test gate.",
    edge: "#E3A33B",
    stat: { value: "$1.41M", label: "modeled Year-3 revenue" },
    cta: "Read the plan",
    image: { src: "/images/cards/scraps-sweep.webp", width: 752, height: 1344, position: "50% 46%", alt: "AI render of the Scraps bin clipped to a counter, from the team's CAD" },
    meta: [["Type", "Course plan, continued solo"], ["Team", "8 classmates, COB 300"], ["When", "Fall 2026"], ["Status", "Modeled, not launched"]],
  },
  {
    slug: "narrateiq",
    title: "NarrateIQ",
    kicker: "My startup · Pre-launch",
    line: "Weekly ad reports for small agencies. Python checks every number before Claude writes the report. Sample data only so far.",
    intro:
      "Small agencies that run Google and Meta ads for local businesses rebuild the same client report by hand every week. NarrateIQ pulls the week's data, recomputes CPA, CTR and ROAS in Python, and has Claude write the report from those numbers.",
    description: "NarrateIQ: weekly ad reports for small agencies, with every metric recomputed in Python before an LLM writes the report. Pre-launch.",
    edge: "#F26B1D",
    stat: { value: "337", label: "tests passing (Nov 2026 audit)" },
    cta: "See the report",
    image: { src: "/images/cards/narrateiq-report.webp", width: 1100, height: 1637, position: "50% 0%", alt: "A NarrateIQ sample client report" },
    meta: [["Type", "My startup"], ["Since", "May 2026"], ["Status", "Pre-launch, sample data only"]],
  },
  {
    slug: "beam",
    title: "Signing Brand Impact",
    kicker: "Sports analytics · formerly BEAM",
    line: "Grades 4,965 soccer transfers since 2016 by how much they lifted the buying club's attention and attendance, against the fee.",
    intro:
      "A transfer fee is a customer-acquisition cost. This model grades every notable signing since 2016 on the return: did it get more people paying attention to the club and filling its seats, and was that worth the fee?",
    description: "Signing Brand Impact (formerly BEAM): a model that grades 4,965 soccer transfers on their brand return to the buying club.",
    edge: "#2FB36B",
    stat: { value: "4,965", label: "signings graded since 2016" },
    cta: "Look up a signing",
    image: { src: "/images/cards/beam-dashboard.webp", width: 1500, height: 703, position: "0% 0%", fit: "contain", wideCover: true, bg: "#FFFFFF", alt: "The Signing Brand Impact dashboard" },
    meta: [["Type", "Personal project"], ["Latest run", "November 2026"], ["Built with", "Python, DuckDB, statsmodels"]],
  },
  {
    slug: "world-cup",
    title: "World Cup Forecaster",
    kicker: "Forecasting · Personal project",
    line: "Forecasts international matches. Tested on all 104 games of the 2026 World Cup using only data from before each match day.",
    intro:
      "A forecasting model for international soccer: a Poisson rating model blended with a Random Forest. After the 2026 World Cup I tested it walk-forward, refitting it for each match day on earlier results only, across all 104 matches.",
    description: "A World Cup match forecaster tested walk-forward on all 104 matches of the 2026 World Cup.",
    edge: "#E5484D",
    stat: { value: "69 of 104", label: "favorites that won" },
    cta: "Open the match centre",
    image: { src: "/images/cards/worldcup-usa-australia.webp", width: 1100, height: 998, position: "50% 0%", alt: "Scoreline probability grid for USA vs. Australia" },
    meta: [["Type", "Personal project"], ["Model", "June 2026"], ["Tournament test", "November 2026"]],
  },
  {
    slug: "dis",
    title: "$DIS Regression",
    kicker: "Econometrics · Class project",
    line: "Disney's share price against the S&P 500, Netflix and the 10-year Treasury yield, over five years of daily data.",
    intro:
      "A three-factor regression I built for class: how much of Disney's share price can the broad market, a streaming rival and interest rates explain? And what would I change now that I know what's wrong with it?",
    description: "An OLS regression of Disney's share price on the S&P 500, Netflix and the 10-year Treasury yield, with an honest critique.",
    edge: "#8B6CFF",
    stat: { value: "−$25.87", label: "per point on the 10-year yield" },
    cta: "Open the notebook",
    image: { src: "/images/cards/dis-regression.webp", width: 1500, height: 1127, position: "50% 0%", alt: "Colab output: actual vs. predicted Disney price and the regression summary" },
    meta: [["Type", "Class project"], ["Run", "February 16, 2026"], ["Data", "1,256 trading days"]],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const experience = [
  {
    org: "JMU Athletics",
    role: "Strategic Marketing & Fan Engagement Intern",
    period: "Aug 2024 – now",
    line: "Fan engagement at 20+ home events across 4 varsity sports, in venues up to the 8,500-seat Atlantic Union Bank Center. Giveaway tables that handed out 5,000+ items.",
  },
  {
    org: "NarrateIQ",
    role: "Founder",
    period: "May 2026 – now",
    line: "Built the product with Claude Code, priced three plans ($149, $249, custom), and formed Diaz Strategic Enterprises LLC to run it.",
  },
  {
    org: "Dick's Sporting Goods",
    role: "Footwear Sales Associate",
    period: "Jul 2023 – now",
    line: "Average 1.5× the daily footwear sales goal per shift through one-on-one fittings.",
  },
  {
    org: "Kappa Alpha Order",
    role: "Community Service Chair",
    period: "Now",
    line: "Run the chapter's community service programming.",
  },
];

export const about = {
  bio: "I study marketing and economics at James Madison University, class of 2028. I work game days for JMU Athletics, sell running shoes at Dick's, and build the projects above in between. I speak English and Spanish.",
  interests:
    "I captain my intramural soccer team and follow Paris Saint-Germain. I'm training for a marathon by fall 2027, picked up golf recently, and root for JMU football and Atlanta: the Hawks, and the Falcons, for better or worse.",
};

/* ------------------------------------------------------- World Cup forecaster: real outputs */

export const forecaster = {
  // run.log: time-separated holdout (train < 2025, test 2025–26)
  holdout: [
    { model: "Naive base rate", brier: 0.6299, logloss: 1.0456 },
    { model: "Poisson ratings", brier: 0.4986, logloss: 0.8513 },
    { model: "Random Forest", brier: 0.5031, logloss: 0.8601 },
    { model: "Blended", brier: 0.4979, logloss: 0.8495 },
  ],
  // run.log: predicted vs actual home-win rate (blended)
  calibration: [
    { bin: "0–20%", n: 240, pred: 0.1, actual: 0.12 },
    { bin: "20–40%", n: 340, pred: 0.3, actual: 0.34 },
    { bin: "40–60%", n: 308, pred: 0.5, actual: 0.48 },
    { bin: "60–80%", n: 264, pred: 0.69, actual: 0.71 },
    { bin: "80–100%", n: 177, pred: 0.88, actual: 0.93 },
  ],
  // usa_australia_prediction.png: Dixon-Coles adjusted scoreline probabilities (%), rows = USA goals 0–6, cols = AUS goals 0–6
  usaAus: [
    [8.0, 10.5, 8.0, 3.9, 1.4, 0.4, 0.1],
    [7.9, 12.9, 9.1, 4.4, 1.6, 0.5, 0.1],
    [4.8, 7.0, 5.1, 2.5, 0.9, 0.3, 0.1],
    [1.8, 2.6, 1.9, 0.9, 0.3, 0.1, 0.0],
    [0.5, 0.7, 0.5, 0.3, 0.1, 0.0, 0.0],
    [0.1, 0.2, 0.1, 0.1, 0.0, 0.0, 0.0],
    [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  ],
  figureHref: "/work/usa-australia-prediction.png",
};
