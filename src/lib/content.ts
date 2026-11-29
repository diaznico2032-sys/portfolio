/**
 * Single source of truth for portfolio copy.
 *
 * Every number here traces to a source on Nick's machine (as of Nov 2026):
 *  - Resume:     Downloads/Nicolas_Diaz-Bedregal_Resume_Nov2026 (education, roles, JMU figures). The resume wins.
 *  - NarrateIQ:  temp_llc/narrateiq/NARRATEIQ_RESUME_AUDIT.md (2026-11-17), billing/stripe_billing.py, scripts/*_fetcher.py
 *  - BEAM / Signing Brand Impact: LARPING/beam/README.md, data/signing_grades.parquet (2026-11-04 run)
 *  - Scraps:     content/scraps/case-study-source.md + chart-data.json (Scraps Rebuild Model)
 *  - $DIS:       Downloads/DIS_Linear_Regression_Model.pdf (statsmodels output, run Feb 16, 2026)
 *  - World Cup forecaster: LARPING/soccer_forecast.py + run.log + usa_australia_prediction.png (June 2026)
 * Widget data lives next to each widget; copy lives here.
 */

export const site = {
  name: "Nick Diaz",
  legalName: "Nicolas Diaz-Bedregal",
  // Matches the resume so recruiters see one address everywhere.
  email: "nickdiaz.nfd@gmail.com",
  // The resume button links here only when this file exists in /public.
  resumeFile: "Nicolas-Diaz-Bedregal-Resume.pdf",
  githubHref: "https://github.com/diaznico2032-sys",
  linkedinHref: "https://www.linkedin.com/in/nickdiazbedregal/",
  narrateHref: "https://narrate-iq.com",
};

export const hero = {
  headline: "Hi, I'm Nick.",
  sub: "I'm a Marketing and Economics student at James Madison University. I build automated reporting software, econometric models, and go-to-market systems.",
};

export type ProjectId = "narrateiq" | "beam" | "scraps" | "dis" | "worldcup";

/** A number that rolls up when its tile scrolls into view. */
export type Stat = { to: number; decimals?: number; prefix?: string; suffix?: string; label: string };

export type ProjectMeta = {
  id: ProjectId;
  nav: string;
  eyebrow: string;
  title: string;
  summary: string;
  stats: Stat[];
  live?: { href: string; label: string; external: boolean };
};

export const projects: ProjectMeta[] = [
  {
    id: "narrateiq",
    nav: "NarrateIQ",
    eyebrow: "B2B SaaS & Data Pipeline",
    title: "NarrateIQ",
    summary:
      "An automated client-reporting platform built for marketing agencies. It connects to ad APIs, normalizes every metric in a deterministic Python engine, and delivers white-labeled reports.",
    stats: [
      { to: 337, label: "Tests passing" },
      { to: 149, prefix: "$", suffix: "/mo", label: "Starter plan; Growth is $249" },
      { to: 7, label: "Sections per report" },
    ],
    live: { href: site.narrateHref, label: "Live site", external: true },
  },
  {
    id: "beam",
    nav: "BEAM",
    eyebrow: "Sports & Brand Valuation",
    title: "BEAM: Brand Equity Acquisition Model",
    summary:
      "Evaluates soccer transfers like customer acquisition: the transfer fee is the cost, and the return is the lift in the buying club's brand equity, graded across 4,965 signings.",
    stats: [
      { to: 4965, label: "Signings graded since 2016" },
      { to: 12800, suffix: "+", label: "Club × window observations" },
      { to: 150, label: "Club-seasons of revenue data" },
    ],
  },
  {
    id: "scraps",
    nav: "Scraps",
    eyebrow: "D2C Go-To-Market & Unit Economics",
    title: "Scraps",
    summary:
      "Rebuilt the launch of a $24.99 clip-on kitchen scrap bin against 2026 ad and creator benchmarks, replacing a $3.72M Year-1 course forecast with a creator-led plan that reaches $1.41M by Year 3.",
    stats: [
      { to: 1.41, decimals: 2, prefix: "$", suffix: "M", label: "Year-3 revenue, rebuilt" },
      { to: 353, prefix: "$", suffix: "K", label: "Year-3 marketing profit" },
      { to: 325, prefix: "$", suffix: "K", label: "Raise, down from $1.4M" },
    ],
    live: { href: "/scraps", label: "Full case study", external: false },
  },
  {
    id: "dis",
    nav: "$DIS",
    eyebrow: "Econometrics",
    title: "The Walt Disney Company ($DIS)",
    summary:
      "An ordinary least squares regression of five years of Disney's daily share price on the S&P 500, the 10-year Treasury yield and Netflix, its streaming rival. Adjusted R² 0.844.",
    stats: [
      { to: 0.844, decimals: 3, label: "Adjusted R²" },
      { to: 1256, label: "Trading days" },
      { to: 25.87, decimals: 2, prefix: "−$", label: "Per point on the 10-year yield" },
    ],
  },
  {
    id: "worldcup",
    nav: "World Cup",
    eyebrow: "Sports Forecasting",
    title: "World Cup Match Forecaster",
    summary:
      "A Poisson rating model blended with a Random Forest, re-run before every match of the 2026 World Cup using only earlier results. Pick a game, simulate it, and compare the forecast with what happened.",
    // The 2026 World Cup walk-forward (src/lib/data/worldcup-2026.json): every match forecast before kickoff.
    stats: [
      { to: 104, label: "World Cup games forecast before kickoff" },
      { to: 69, label: "Where the favorite came through" },
      { to: 0.482, decimals: 3, label: "Brier score, vs. 0.636 naive" },
    ],
  },
];

export const projectById = (id: ProjectId) => projects.find((p) => p.id === id)!;

/*
 * The Work cards (components/work/WorkCards), in nav order: each project in its own colour, its name, one line
 * saying what it is, and one number. Everything else is in its drawer: the live widget, then the case study.
 * White text passes AA on every colour (4.9:1 on the green, the lowest); Scraps' number is in turmeric.
 */
export type WorkCard = { id: ProjectId; title: string; kicker: string; color: string; accent?: string; stat: Stat };

export const workCards: WorkCard[] = [
  { id: "narrateiq", title: "NarrateIQ", kicker: "B2B SaaS & Data Pipeline", color: "#0066CC", stat: { to: 337, label: "tests passing" } },
  { id: "beam", title: "BEAM", kicker: "Brand Equity Acquisition Model", color: "#12824F", stat: { to: 4965, label: "signings graded since 2016" } },
  {
    id: "scraps",
    title: "Scraps",
    kicker: "D2C Go-To-Market & Unit Economics",
    color: "#245430",
    accent: "#E3A33B",
    stat: { to: 1.41, decimals: 2, prefix: "$", suffix: "M", label: "Year-3 revenue, rebuilt" },
  },
  { id: "dis", title: "$DIS", kicker: "Econometric Model", color: "#4B2A8C", stat: { to: 0.844, decimals: 3, label: "adjusted R²" } },
  {
    id: "worldcup",
    title: "World Cup",
    kicker: "Match Forecaster",
    color: "#C8102E",
    stat: { to: 69, suffix: " of 104", label: "favorites called before kickoff" },
  },
];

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

/* -------------------------------------------------------------------- experience (resume) */

export const experience = [
  {
    id: "narrateiq",
    tab: "NarrateIQ",
    period: "May 2026 – now",
    role: "Founder",
    org: "NarrateIQ",
    points: [
      "Built the product with Claude Code: a Python pipeline backed by 337 passing tests.",
      "Priced three subscription tiers ($149, $249, custom) and built a free-audit offer, a sales call script and an objection-handling guide.",
      "Formed Diaz Strategic Enterprises LLC to run it, and set up the entity, EIN and banking myself.",
    ],
  },
  {
    id: "jmu",
    tab: "JMU Athletics",
    period: "Aug 2024 – now",
    role: "Strategic Marketing & Fan Engagement Intern",
    org: "JMU Athletics",
    points: [
      "Run fan engagement at 20+ home events across 4 varsity sports, in venues up to the 8,500-seat Atlantic Union Bank Center. Staffed giveaway tables that handed out 5,000+ items.",
      "Coordinate live promotions over headset with staff in the press box, sidelines and rafters. When a halftime contestant backed out, I reordered two promotions so both still ran.",
      "Design home-game flyers and graphics in Canva to JMU's brand guidelines.",
    ],
  },
  {
    id: "dicks",
    tab: "Dick's",
    period: "Jul 2023 – now",
    role: "Footwear Sales Associate & Cashier",
    org: "Dick's Sporting Goods",
    points: [
      "Average 1.5x the daily footwear sales goal per shift through one-on-one fittings and product recommendations.",
      "Process high-volume sales, returns and loyalty sign-ups with 100% transaction accuracy.",
      "Build merchandising displays for the footwear department.",
    ],
  },
  {
    id: "ka",
    tab: "Kappa Alpha",
    period: "Now",
    role: "Community Service Chair",
    org: "Kappa Alpha Order",
    points: ["Run the chapter's community service programming.", "Captain my intramural soccer team."],
  },
];

/* ------------------------------------------------------------------------------- toolkit */

export const toolkit = [
  { name: "Data & modeling", items: ["Python", "pandas", "NumPy", "scikit-learn", "scipy", "Monte Carlo simulation"] },
  { name: "Econometrics", items: ["statsmodels", "R", "OLS regression", "Poisson models", "Excel Solver"] },
  { name: "Data storage", items: ["SQL", "DuckDB", "Parquet"] },
  { name: "Marketing", items: ["Google Analytics (GA4)", "Canva", "Gamma", "CPA · CTR · ROAS"] },
  { name: "Product & AI", items: ["Claude Code", "Claude API", "Next.js", "TypeScript", "Git / GitHub", "pytest"] },
];

export const sideBuilds = [
  { name: "ReelForge", body: "Command-line tool that renders 9:16 reels." },
  { name: "FlowScribe", body: "AI voice-dictation Chrome extension." },
];

/* ------------------------------------------------------------------- approach + availability */

export const approach = [
  { label: "Marketing", title: "Start with the customer", body: "Who's the customer, what do they care about, and what is that worth?" },
  { label: "Economics", title: "Test it properly", body: "Regressions, Poisson models and placebo tests separate a real effect from noise." },
  { label: "Building", title: "Ship something usable", body: "I build with Claude Code and make the calls on what counts as a real change." },
];

export const lookingFor = {
  roles: [
    { title: "Brand management", body: "Positioning and go-to-market, ideally in sports, entertainment or consumer brands." },
    { title: "Marketing analytics", body: "Measurement that tells a team what's working and where the next dollar goes." },
    { title: "Commercial strategy", body: "Pricing, partnerships and growth questions with real numbers behind them." },
  ],
  details: ["Summer 2027", "Open to relocating", "Remote works too", "Fluent in Spanish"],
};

/* --------------------------------------------------------------- ⌘K command palette answers */

export const answers = [
  {
    q: "What roles are you looking for?",
    a: "A Summer 2027 internship in brand management, marketing analytics or commercial strategy. Sports, entertainment and consumer brands are my favorite fit.",
  },
  { q: "Are you open to relocating?", a: "Yes. I'll relocate anywhere, and remote works too." },
  {
    q: "What's NarrateIQ's status?",
    a: "Pre-launch. It works end to end on sample data, the marketing site is live at narrate-iq.com, and pricing and a sales kit are built. It hasn't run on a live client account yet.",
  },
  {
    q: "How much of your code is AI-written?",
    a: "A lot of it. I build with Claude Code. I design the rules myself (what counts as a real change, what a report may claim, how a grade is built) and I can walk through every module.",
  },
  {
    q: "What's a miss you learned from?",
    a: "My World Cup model had Paraguay favored against the USA. The USA won 4–1. I kept the miss on the site, because calibration across hundreds of matches matters more than any one call.",
  },
  { q: "Do you speak Spanish?", a: "Yes, fluently." },
];

export const footer = {
  education: "James Madison University ’28 · B.B.A. Marketing, B.S. Economics",
  availability: "Open to Summer 2027 internships in brand management, marketing analytics and commercial strategy.",
};
