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
 *
 * Voice: write it the way Nick would explain it across a table. No hook questions, no slogan fragments,
 * and each honesty note (pre-launch, modeled, sample data) appears once per page.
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
  // Degrees: B.B.A. in Marketing and B.S. in Economics, class of 2028 (confirmed by Nick 2026-12-29).
  intro:
    "I'm a marketing and economics student at James Madison University, class of 2028. I work on brand strategy and the data behind it, mostly in sports and entertainment. I'm looking for a summer 2027 internship in marketing, strategy or analytics.",
  /** Short line for the home page link preview. */
  og: "Looking for a summer 2027 internship in marketing, strategy or analytics.",
};

export type Slug = "on-running" | "scraps" | "narrateiq" | "signing-brand-impact" | "dis";

export type Project = {
  slug: Slug;
  title: string;
  /** Type · date, in plain words. */
  kicker: string;
  /** One or two plain sentences for the Work rail: what it is, then the main finding or outcome. */
  line: string;
  /** The page summary under the title. */
  intro: string;
  /** Search and link-preview description. */
  description: string;
  /** The project's colour: a 2px edge and its chart series, never a fill. */
  edge: string;
  cta: string;
  image: { src: string; width: number; height: number; position?: string; fit?: "contain"; wideCover?: boolean; bg?: string; alt: string };
  /** Three items at most. Don't repeat the kicker. */
  meta: [string, string][];
};

/** Display order: the strongest judgment and brand work first, the class model last. */
export const projects: Project[] = [
  {
    slug: "scraps",
    title: "Scraps",
    kicker: "Go-to-market plan · Fall 2026",
    line: "A business plan for a $24.99 clip-on counter bin that started as my COB 300 team's class project. I rebuilt the financial model on 2026 ad benchmarks, which cut the modeled funding need from $1.4M to $325K.",
    intro:
      "A business plan for a $24.99 clip-on counter bin. My COB 300 team wrote the original in fall 2026, and I rebuilt the financial model and launch plan on my own afterward.",
    description: "A business plan for a $24.99 clip-on counter bin, rebuilt on 2026 ad benchmarks. The modeled funding need fell from $1.4M to $325K.",
    edge: "#E3A33B",
    cta: "View project",
    image: { src: "/images/cards/scraps-sweep.webp", width: 752, height: 1344, position: "50% 46%", alt: "AI render of the Scraps bin clipped to a counter, from the team's CAD" },
    meta: [["Team", "8 people, COB 300"], ["Role", "Rebuilt the plan solo"], ["Status", "Modeled, not launched"]],
  },
  {
    slug: "signing-brand-impact",
    title: "Signing Brand Impact",
    kicker: "Personal project · 2026",
    line: "A model that grades 4,965 soccer transfers since 2016 on how much each one likely lifted the buying club's brand. A high fee didn't guarantee a lift, and 75 of the 126 signings that cost €50M or more graded C or lower.",
    intro:
      "A model that grades 4,965 soccer signings since 2016 on their likely lift to the buying club's brand. It measures the club's Wikipedia attention in 8 languages and its home attendance, each against league peers.",
    description: "A model that grades 4,965 soccer signings since 2016 on their likely brand lift. 75 of 126 signings at €50M or more graded C or lower.",
    edge: "#2FB36B",
    cta: "View project",
    image: { src: "/images/cards/beam-dashboard.webp", width: 1500, height: 703, position: "0% 0%", fit: "contain", wideCover: true, bg: "#FFFFFF", alt: "The Signing Brand Impact dashboard" },
    meta: [["When", "Oct–Nov 2026"], ["Data", "4,965 signings, 2016 to 2026"], ["Status", "853 recent grades provisional"]],
  },
  {
    slug: "on-running",
    title: "On Running",
    kicker: "Brand strategy · 2026",
    line: "A six-slide brand strategy for On Running, based on selling running shoes at Dick's. It covers why I rarely recommended On to runners training for a race, and a 12-month store pilot to change that, judged by repeat buyers.",
    intro:
      "A six-slide brand strategy for On Running. At Dick's I'd recommend On for everyday wear but rarely to someone training for a race, and this deck is my plan to change that.",
    description: "A six-slide brand strategy for On Running from someone who sells it, with a 12-month store pilot judged by repeat buyers.",
    edge: "#C8643C",
    cta: "View project",
    image: { src: "/case-studies/on-running/slide-1.webp", width: 2400, height: 1350, position: "78% 50%", fit: "contain", wideCover: true, bg: "#F3EEE6", alt: "Cover slide of the On Running brand strategy deck" },
    meta: [["Type", "Independent concept"], ["Format", "6 slides + PDF"]],
  },
  {
    slug: "narrateiq",
    title: "NarrateIQ",
    kicker: "Startup · Since May 2026",
    line: "A tool I'm building that turns an agency's weekly Google and Meta ad data into a plain-English client report. It recalculates the key metrics from raw counts before the report is written.",
    intro:
      "A reporting tool for small ad agencies. It pulls a client's weekly Google and Meta ad data, rechecks the numbers and writes the client report in plain English.",
    description: "A reporting tool for small ad agencies that turns weekly Google and Meta ad data into a plain-English client report. Pre-launch.",
    edge: "#F26B1D",
    cta: "View project",
    image: { src: "/images/cards/narrateiq-report.webp", width: 1100, height: 1637, position: "50% 0%", alt: "A NarrateIQ sample client report" },
    meta: [["Role", "Founder"], ["Status", "Pre-launch, sample data"]],
  },
  {
    slug: "dis",
    title: "Disney and Interest Rates",
    kicker: "Class project · Feb 2026",
    line: "A class regression of five years of Disney's daily share price against the S&P 500, Netflix and the 10-year Treasury yield. Interest rates had the strongest link of the three.",
    intro:
      "A regression I built for a class on five years of Disney's daily share price, using the S&P 500, Netflix and the 10-year Treasury yield. Interest rates had the strongest link.",
    description: "A class regression of Disney's share price on the S&P 500, Netflix and the 10-year yield. Interest rates had the strongest link.",
    edge: "#8B6CFF",
    cta: "View project",
    image: { src: "/images/cards/dis-regression.webp", width: 1500, height: 1127, position: "50% 0%", alt: "Colab output: actual vs. predicted Disney price and the regression summary" },
    meta: [["Data", "1,256 trading days"], ["Method", "OLS regression in Python"]],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const experience = [
  {
    org: "NarrateIQ",
    role: "Founder",
    period: "May 2026 – now",
    line: "Building a reporting tool for small ad agencies. I formed Diaz Strategic Enterprises LLC to run it, set the pricing and wrote the sales materials.",
  },
  {
    org: "Dick's Sporting Goods",
    role: "Footwear Sales Associate",
    period: "Jul 2023 – now",
    line: "I average 1.5× the daily footwear sales goal per shift through one-on-one fittings. I also train coworkers and I'm the go-to for Spanish-speaking customers.",
  },
  {
    org: "JMU Athletics",
    role: "Strategic Marketing & Fan Engagement Intern",
    period: "Aug 2024 – May 2026",
    line: "Ran fan engagement at 20+ home events across 4 varsity sports, in venues up to 8,500 seats. Coordinated live promotions over headset with the marketing staff and designed game-day flyers and graphics in Canva.",
  },
  {
    org: "Kappa Alpha Order",
    // Community Service Chair since Sep 2026, Historian since Dec 2026. Nick wants one entry dated Sep 2026.
    role: "Historian (Alumni Relations) & Community Service Chair",
    period: "Sep 2026 – now",
    line: "Ran a food drive that donated 1,000+ pounds of food and stream cleanups that collected 150+ bags of trash. As historian, I'm building the chapter's alumni website and newsletter.",
  },
];

export const about = {
  bio: "Outside class, I sell running shoes at Dick's and build projects like the ones above. I'm fluent in Spanish, and long term I want to lead marketing at an entertainment company.",
  interests:
    "I captain my intramural soccer team and I'm training for a marathon by fall 2027. I follow PSG, JMU football, the Hawks and, for better or worse, the Falcons.",
};

/* ------------------------------------------------------- World Cup forecaster: real outputs */
// The World Cup project was cut from the site on 2026-12-29. Its page, charts and widget stay in the repo unlinked;
// to restore it, add its project entry back from git history (commit bab4a6d) and re-add it to BODIES.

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
