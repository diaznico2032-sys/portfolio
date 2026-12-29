/**
 * Single source of truth for site copy and project facts.
 *
 * Every number traces to a source on Nick's machine (checked 2026-12-28, see AUDIT_REPORT.md):
 *  - Resume:      Downloads/Nicolas-Diaz-Bedregal-Resume.pdf (roles, JMU figures). The resume wins.
 *  - On Running:  public/case-studies/on-running/slide-*.webp and the PDF beside them.
 *  - Scraps:      content/scraps/case-study-source.md + chart-data.json (Scraps Rebuild Model)
 *  - NarrateIQ:   temp_llc/narrateiq/NARRATEIQ_RESUME_AUDIT.md (2026-11-17), billing/stripe_billing.py
 *  - Signings:    LARPING/beam/README.md, AUDIT.md, public/data/signings.json (4,965 rows)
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
  line: "I test marketing ideas against real data before I trust them.",
  facts: [
    { k: "Studying", v: "B.B.A. Marketing and B.S. Economics, James Madison University, class of 2028" },
    { k: "Now", v: "Founder of NarrateIQ (pre-launch). Footwear sales at Dick's Sporting Goods." },
    { k: "Looking for", v: "A summer 2027 internship in marketing, strategy or analytics, ideally in sports, media or entertainment" },
  ],
};

export type Slug = "on-running" | "scraps" | "narrateiq" | "signing-brand-impact" | "world-cup" | "dis";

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

/** Display order: the strongest judgment and brand work first, the class and forecasting models last. */
export const projects: Project[] = [
  {
    slug: "scraps",
    title: "Scraps",
    kicker: "Go-to-market plan · Fall 2026",
    line: "My course team's plan assumed it could win a customer for $4.05. Meta's median for home brands is $47.93, so I rebuilt the plan.",
    intro:
      "Scraps is a $24.99 clip-on counter bin. It started as my eight-person team's business plan for COB 300 at JMU in fall 2026. That plan assumed $4.05 to win each customer. Meta's median for home and garden brands is $47.93. After the class I kept going on my own: I rebuilt the financial model on 2026 benchmarks and built the launch around TikTok Shop creators. Nothing has launched, and every figure here is modeled.",
    description: "Scraps: a class business plan for a $24.99 counter bin, rebuilt solo. Modeled funding need fell from $1.4M to $325K, with a TikTok Shop creator launch and a $120K test.",
    edge: "#E3A33B",
    stat: { value: "$325K", label: "modeled funding need, down from $1.4M" },
    cta: "Read the plan",
    image: { src: "/images/cards/scraps-sweep.webp", width: 752, height: 1344, position: "50% 46%", alt: "AI render of the Scraps bin clipped to a counter, from the team's CAD" },
    meta: [["Type", "Course plan, continued solo"], ["Team", "8 classmates, COB 300"], ["When", "Fall 2026"], ["Status", "Modeled, not launched"]],
  },
  {
    slug: "signing-brand-impact",
    title: "Signing Brand Impact",
    kicker: "Sports brand analytics · Personal project",
    line: "Does a big signing grow the buying club's brand? My model grades 4,965 transfers since 2016 to answer that.",
    intro:
      "Clubs spend record fees partly to grow their brand. I wanted to know if it works. With Claude Code I built a Python model that grades every notable signing since 2016 on its likely lift to the buying club's brand, using Wikipedia attention in 8 languages and home attendance, each compared with league peers. Search any signing below.",
    description: "Signing Brand Impact: a model that grades 4,965 soccer signings since 2016 on their likely lift to the buying club's brand. 75 of 126 signings over €50M graded C or lower.",
    edge: "#2FB36B",
    stat: { value: "75 of 126", label: "signings that cost €50M+ graded C or lower" },
    cta: "Look up a signing",
    image: { src: "/images/cards/beam-dashboard.webp", width: 1500, height: 703, position: "0% 0%", fit: "contain", wideCover: true, bg: "#FFFFFF", alt: "The Signing Brand Impact dashboard" },
    meta: [["Type", "Personal project"], ["Latest run", "November 2026"], ["Graded", "4,965 signings, 2016 to 2026"]],
  },
  {
    slug: "on-running",
    title: "On Running",
    kicker: "Brand strategy · Independent, 2026",
    line: "At Dick's, I rarely recommended On to anyone training for a race. Six slides on how On could change that.",
    intro:
      "I sell running shoes at Dick's. On is one of the brands I'd wear to class and one of the last I'd recommend to someone training for a race. This deck is my plan to change that, and how I'd know it worked: by who comes back for a second pair.",
    description: "A six-slide brand strategy for On Running from someone who sells it: why runners pass on On, a Cloudmonster 3 campaign, and a 12-month store pilot judged by repeat buyers.",
    edge: "#C8643C",
    stat: { value: "57.8%", label: "of On's revenue comes through retailers, so I'd count second pairs there" },
    cta: "View the deck",
    image: { src: "/case-studies/on-running/slide-1.webp", width: 2400, height: 1350, position: "78% 50%", fit: "contain", wideCover: true, bg: "#F3EEE6", alt: "Cover slide of the On Running brand strategy deck" },
    meta: [["Type", "Independent brand strategy"], ["When", "2026"], ["Format", "6 slides + PDF"]],
  },
  {
    slug: "narrateiq",
    title: "NarrateIQ",
    kicker: "Founder · Pre-launch",
    line: "Small ad agencies rebuild the same client report by hand every week. NarrateIQ writes it for them from their Google and Meta data.",
    intro:
      "Small agencies that run Google and Meta ads for local businesses rebuild the same client report by hand every week. NarrateIQ pulls the week's data, recalculates CPA, CTR and ROAS from raw counts, and has Claude write a plain-English report that opens with one recommendation. I built it with Claude Code. It's pre-launch and has only run on sample data.",
    description: "NarrateIQ: weekly plain-English ad reports for small agencies. Core metrics are rechecked from raw counts before Claude writes. Pre-launch, built with Claude Code.",
    edge: "#F26B1D",
    stat: { value: "2%", label: "the gap at which it overrules Google's or Meta's own totals" },
    cta: "See the report",
    image: { src: "/images/cards/narrateiq-report.webp", width: 1100, height: 1637, position: "50% 0%", alt: "A NarrateIQ sample client report" },
    meta: [["Role", "Founder"], ["Since", "May 2026"], ["Status", "Pre-launch, sample data only"]],
  },
  {
    slug: "dis",
    title: "Disney and Interest Rates",
    kicker: "Econometrics · Class project, Feb 2026",
    line: "Over five years of daily prices, interest rates had a stronger link to Disney's share price than the S&P 500 or Netflix did. A class regression, with my own critique.",
    intro:
      "A three-factor regression I built for class in February 2026: how closely does Disney's share price move with the broad market, a streaming rival and interest rates? Rates had the strongest link. The fit looks excellent, and below I explain why that's misleading and what I'd change.",
    description: "A class regression of Disney's share price on the S&P 500, Netflix and the 10-year Treasury yield. Interest rates had the strongest link. Includes a critique of the method.",
    edge: "#8B6CFF",
    stat: { value: "−$25.87", label: "in Disney's modeled price per point on the 10-year yield" },
    cta: "Open the notebook",
    image: { src: "/images/cards/dis-regression.webp", width: 1500, height: 1127, position: "50% 0%", alt: "Colab output: actual vs. predicted Disney price and the regression summary" },
    meta: [["Type", "Class project"], ["Run", "February 16, 2026"], ["Data", "1,256 trading days"]],
  },
  {
    slug: "world-cup",
    title: "World Cup Forecaster",
    kicker: "Sports forecasting · Personal project",
    line: "A match forecaster back-tested on all 104 games of the 2026 World Cup, refit each match day on earlier results only.",
    intro:
      "A forecasting model for international soccer: a Poisson rating model blended with a Random Forest. After the 2026 World Cup I back-tested it on all 104 matches, refitting it each match day on earlier results only. Its favorite won 69 times, and the Random Forest added nothing over the simpler model.",
    description: "A World Cup match forecaster back-tested on all 104 matches of the 2026 World Cup: its favorite won 69, with a Brier score 24% better than a naive baseline.",
    edge: "#E5484D",
    stat: { value: "69 of 104", label: "matches where its favorite won" },
    cta: "Open the match center",
    image: { src: "/images/cards/worldcup-usa-australia.webp", width: 1100, height: 998, position: "50% 0%", alt: "Scoreline probability grid for USA vs. Australia" },
    meta: [["Type", "Personal project"], ["Model", "June 2026"], ["Back-test", "November 2026"]],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const experience = [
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
    line: "Average 1.5× the daily footwear sales goal per shift through one-on-one fittings. Teammate of the month once, of the week twice, and the go-to for soccer questions and Spanish-speaking customers.",
  },
  {
    org: "Kappa Alpha Order",
    role: "Historian (Alumni Relations) & Community Service Chair",
    period: "Sep 2026 – now",
    line: "Ran a food drive that donated 1,000+ pounds of food and stream cleanups that collected 150+ bags of trash. Now building the chapter's alumni website and monthly newsletter.",
  },
  {
    org: "JMU Athletics",
    role: "Strategic Marketing & Fan Engagement Intern",
    period: "Aug 2024 – May 2026",
    line: "Ran fan engagement at 20+ home events across 4 varsity sports, in venues up to the 8,500-seat Atlantic Union Bank Center. When a halftime contestant backed out, I reordered two promotions so both still ran.",
  },
];

export const about = {
  bio: "I study marketing and economics at James Madison University, class of 2028. I sell footwear at Dick's Sporting Goods, spent two years on game-day fan engagement for JMU Athletics, and build these projects in between. I'm fluent in Spanish. Long term, I want to lead marketing at an entertainment company.",
  interests:
    "I captain my intramural soccer team at JMU and follow Paris Saint-Germain. I'm training for a marathon by fall 2027 and root for JMU football, the Hawks and the Falcons, for better or worse.",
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
