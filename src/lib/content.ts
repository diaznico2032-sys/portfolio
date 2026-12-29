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
  line: "Sports and entertainment marketing, checked against real data.",
  facts: [
    { k: "Studying", v: "B.B.A. Marketing and B.S. Economics, James Madison University, class of 2028" },
    { k: "Now", v: "Founder of NarrateIQ (pre-launch). Footwear sales at Dick's Sporting Goods." },
    { k: "Looking for", v: "A summer 2027 internship in marketing, strategy or analytics" },
  ],
};

export type Slug = "on-running" | "scraps" | "narrateiq" | "signing-brand-impact" | "dis";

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
    kicker: "Go-to-market plan",
    line: "Our class plan assumed $4.05 per new customer. Meta's home-brand median: $47.93.",
    intro: "A $24.99 clip-on counter bin. Our class plan didn't hold up against 2026 ad costs, so I rebuilt it.",
    description: "A class business plan for a $24.99 counter bin, rebuilt solo on 2026 benchmarks. Modeled funding need: $1.4M down to $325K.",
    edge: "#E3A33B",
    stat: { value: "$325K", label: "modeled funding need, down from $1.4M" },
    cta: "Read the plan",
    image: { src: "/images/cards/scraps-sweep.webp", width: 752, height: 1344, position: "50% 46%", alt: "AI render of the Scraps bin clipped to a counter, from the team's CAD" },
    meta: [["Type", "Course plan, continued solo"], ["Team", "Team of 8, COB 300"], ["When", "Fall 2026"], ["Status", "Modeled, not launched"]],
  },
  {
    slug: "signing-brand-impact",
    title: "Signing Brand Impact",
    kicker: "Sports brand analytics",
    line: "Does a big signing grow the club's brand? My model graded 4,965.",
    intro: "Does a big signing grow the club's brand? The model grades each one on Wikipedia attention and home attendance, against league peers.",
    description: "A model that grades 4,965 soccer signings since 2016 on their likely brand lift. 75 of 126 signings at €50M+ graded C or lower.",
    edge: "#2FB36B",
    stat: { value: "75 of 126", label: "signings that cost €50M+ graded C or lower" },
    cta: "Look up a signing",
    image: { src: "/images/cards/beam-dashboard.webp", width: 1500, height: 703, position: "0% 0%", fit: "contain", wideCover: true, bg: "#FFFFFF", alt: "The Signing Brand Impact dashboard" },
    meta: [["Type", "Personal project"], ["Latest run", "November 2026"], ["Graded", "4,965 signings since 2016"], ["Built with", "Claude Code"]],
  },
  {
    slug: "on-running",
    title: "On Running",
    kicker: "Brand strategy",
    line: "At Dick's, I rarely recommended On to runners training for a race.",
    intro: "I sell running shoes at Dick's. On is a brand I'd wear to class but rarely recommend for race training.",
    description: "A six-slide brand strategy for On Running from someone who sells it, with a 12-month store pilot judged by repeat buyers.",
    edge: "#C8643C",
    stat: { value: "57.8%", label: "of On's revenue goes through retailers like Dick's" },
    cta: "View the deck",
    image: { src: "/case-studies/on-running/slide-1.webp", width: 2400, height: 1350, position: "78% 50%", fit: "contain", wideCover: true, bg: "#F3EEE6", alt: "Cover slide of the On Running brand strategy deck" },
    meta: [["Type", "Independent concept"], ["When", "2026"], ["Format", "6 slides + PDF"]],
  },
  {
    slug: "narrateiq",
    title: "NarrateIQ",
    kicker: "Pre-launch startup",
    line: "Small agencies rebuild the same ad report every week. NarrateIQ writes it.",
    intro: "Small ad agencies rebuild the same client report by hand every week. NarrateIQ writes it from their Google and Meta data.",
    description: "Weekly plain-English ad reports for small agencies, with metrics rechecked from raw counts. Pre-launch, built with Claude Code.",
    edge: "#F26B1D",
    stat: { value: "2%", label: "the error it tolerates in Google's and Meta's totals" },
    cta: "See the report",
    image: { src: "/images/cards/narrateiq-report.webp", width: 1100, height: 1637, position: "50% 0%", alt: "A NarrateIQ sample client report" },
    meta: [["Role", "Founder"], ["Since", "May 2026"], ["Status", "Pre-launch, sample data only"], ["Built with", "Claude Code"]],
  },
  {
    slug: "dis",
    title: "Disney and Interest Rates",
    kicker: "Class project",
    line: "Rates tracked Disney's stock more closely than Netflix or the S&P 500.",
    intro: "How closely did Disney's share price track the S&P 500, Netflix and interest rates? Rates had the strongest link.",
    description: "A class regression of Disney's share price on the S&P 500, Netflix and the 10-year yield. Rates had the strongest link.",
    edge: "#8B6CFF",
    stat: { value: "−$25.87", label: "modeled price change per point of 10-year yield" },
    cta: "Open the notebook",
    image: { src: "/images/cards/dis-regression.webp", width: 1500, height: 1127, position: "50% 0%", alt: "Colab output: actual vs. predicted Disney price and the regression summary" },
    meta: [["Type", "Class project"], ["Run", "February 16, 2026"], ["Data", "1,256 trading days"]],
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const experience = [
  {
    org: "NarrateIQ",
    role: "Founder",
    period: "May 2026 – now",
    line: "Built it with Claude Code and formed Diaz Strategic Enterprises LLC to run it.",
  },
  {
    org: "Dick's Sporting Goods",
    role: "Footwear Sales Associate",
    period: "Jul 2023 – now",
    line: "Average 1.5× the daily footwear sales goal per shift. Teammate of the month once and of the week twice.",
  },
  {
    org: "JMU Athletics",
    role: "Strategic Marketing & Fan Engagement Intern",
    period: "Aug 2024 – May 2026",
    line: "Fan engagement at 20+ home events across 4 varsity sports, in venues up to 8,500 seats. When a halftime contestant backed out, I reordered two promotions so both still ran.",
  },
  {
    org: "Kappa Alpha Order",
    role: "Historian (Alumni Relations) & Community Service Chair",
    period: "Sep 2026 – now",
    line: "Ran a food drive that donated 1,000+ pounds of food and stream cleanups that collected 150+ bags of trash.",
  },
];

export const about = {
  bio: "Long term, I want to lead marketing at an entertainment company. I'm fluent in Spanish and build these projects between classes and shifts at Dick's.",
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
