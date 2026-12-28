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
  sub: "I'm a Marketing and Economics student at James Madison University. I'm currently looking for internships in brand management, marketing analytics, or commercial strategy for summer 2027.",
};

export type ProjectId = "narrateiq" | "beam" | "scraps" | "dis" | "worldcup" | "reelforge" | "onrunning";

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

export const onRunning = {
  id: "onrunning",
  nav: "On Running",
  eyebrow: "Brand Strategy · Retail Audit · 2026",
  title: "On Running — Would you actually run in them?",
  summary: "A 6-slide brand audit examining how On converts casual style buyers into everyday training runners.",
  stats: [],
  live: { href: "/case-studies/On-Running-Brand-Audit-Nicolas-Diaz-Bedregal.pdf", label: "Open / Download PDF", external: true },
} satisfies ProjectMeta;

export const projects: ProjectMeta[] = [
  onRunning,
  {
    id: "reelforge",
    nav: "ReelForge",
    eyebrow: "Passion project · Just starting",
    title: "ReelForge",
    summary: "A little passion project I'm starting: a tool for making short vertical videos with voiceovers and captions. I'll update this as it progresses.",
    stats: [],
  },
  {
    id: "narrateiq",
    nav: "NarrateIQ",
    eyebrow: "My startup · Pre-launch",
    title: "NarrateIQ",
    summary:
      "A reporting tool I'm building for small marketing agencies. It pulls Google and Meta ad data, recomputes every metric in Python, and has Claude write the weekly client report from those numbers. Pre-launch: it has only run on sample data.",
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
    eyebrow: "Personal project · Sports analytics",
    title: "BEAM: Brand Equity Acquisition Model",
    summary:
      "My own model for grading soccer transfers on what they did for the buying club's brand, not on the pitch: the fee is the cost, and the return is the lift in attention and attendance. 4,965 signings graded since 2016.",
    stats: [
      { to: 4965, label: "Signings graded since 2016" },
      { to: 12800, suffix: "+", label: "Club × window observations" },
      { to: 150, label: "Club-seasons of revenue data" },
    ],
  },
  {
    id: "scraps",
    nav: "Scraps",
    eyebrow: "COB 300 plan, continued · Go-to-market",
    title: "Scraps",
    summary:
      "Scraps, a $24.99 clip-on kitchen scrap bin, started as my COB 300 team's business plan (JMU, Fall 2026). I kept going on my own: I revised the plan, rebuilt its financial model on 2026 benchmarks, and wrote a 0-to-1 go-to-market strategy. Nothing has launched; every figure is a modeled projection.",
    stats: [
      { to: 1.41, decimals: 2, prefix: "$", suffix: "M", label: "Modeled Year-3 revenue" },
      { to: 353, prefix: "$", suffix: "K", label: "Modeled Year-3 marketing profit" },
      { to: 325, prefix: "$", suffix: "K", label: "Funding the plan needs, down from $1.4M" },
    ],
    live: { href: "/scraps/Scraps-Case-Study-Nick-Diaz.pdf", label: "Read the full case study", external: true },
  },
  {
    id: "dis",
    nav: "$DIS",
    eyebrow: "Class project · Econometrics",
    title: "The Walt Disney Company ($DIS)",
    summary:
      "A regression I built for class: five years of Disney's daily share price against the S&P 500, the 10-year Treasury yield and Netflix, fit by ordinary least squares. Adjusted R² 0.844.",
    stats: [
      { to: 0.844, decimals: 3, label: "Adjusted R²" },
      { to: 1256, label: "Trading days" },
      { to: 25.87, decimals: 2, prefix: "−$", label: "Per point on the 10-year yield" },
    ],
  },
  {
    id: "worldcup",
    nav: "World Cup",
    eyebrow: "Personal project · Forecasting",
    title: "World Cup Match Forecaster",
    summary:
      "My forecasting model for international soccer: a Poisson rating model blended with a Random Forest. I tested it on all 104 matches of the 2026 World Cup, refitting it for each match day on earlier results only. Pick a game, simulate it, and compare the forecast with what happened.",
    // The walk-forward test (src/lib/data/worldcup-2026.json), run after the tournament on pre-match data only
    stats: [
      { to: 104, label: "2026 World Cup matches tested" },
      { to: 69, label: "Where the model's pick came true" },
      { to: 0.482, decimals: 3, label: "Brier score, vs. 0.636 naive" },
    ],
  },
];

export const projectById = (id: ProjectId) => projects.find((p) => p.id === id)!;

/*
 * The Work cards (components/work/WorkCards), in nav order. Each says plainly what the project is (type), what it
 * does (line), one number, and what its picture is (caption). The live widget and the write-up are in its drawer.
 * White text passes AA on every colour (4.9:1 on the green, the lowest); Scraps' number is in turmeric.
 */
export type WorkCard = {
  id: ProjectId;
  title: string;
  type: string;
  line: string;
  caption: string;
  color: string;
  accent?: string;
  stat?: Stat;
};

export const workCards: WorkCard[] = [
  {
    id: "narrateiq",
    title: "NarrateIQ",
    type: "My startup · Pre-launch",
    line: "Weekly ad reports for small agencies, written from numbers Python checks first. Sample data only so far.",
    caption: "Sample report · narrate-iq.com",
    color: "#0066CC",
    stat: { to: 337, label: "tests passing" },
  },
  {
    id: "beam",
    title: "BEAM",
    type: "Personal project",
    line: "Grades soccer transfers on what they did for the buying club's brand, not on the pitch.",
    caption: "The BEAM dashboard",
    color: "#12824F",
    stat: { to: 4965, label: "signings graded since 2016" },
  },
  {
    id: "scraps",
    title: "Scraps",
    type: "COB 300 plan, continued",
    line: "A clip-on counter bin. I revised my team's course plan, rebuilt its model, and wrote the go-to-market.",
    caption: "AI render from the team's CAD",
    color: "#245430",
    accent: "#E3A33B",
    stat: { to: 1.41, decimals: 2, prefix: "$", suffix: "M", label: "modeled Year-3 revenue" },
  },
  {
    id: onRunning.id,
    title: onRunning.nav,
    type: onRunning.eyebrow,
    line: onRunning.summary,
    caption: "Brand audit",
    color: "#10151C",
  },
  {
    id: "dis",
    title: "$DIS",
    type: "Class project",
    line: "Disney's share price regressed on the S&P 500, Netflix and the 10-year Treasury yield.",
    caption: "My Colab output · Feb 2026",
    color: "#4B2A8C",
    stat: { to: 0.844, decimals: 3, label: "adjusted R²" },
  },
  {
    id: "worldcup",
    title: "World Cup",
    type: "Personal project",
    line: "Forecasts international matches. Tested on all 104 games of the 2026 World Cup.",
    caption: "Model output · USA vs. Australia",
    color: "#C8102E",
    stat: { to: 69, suffix: " of 104", label: "picks that came true" },
  },
  {
    id: "reelforge",
    title: "ReelForge",
    type: "Passion project · Just starting",
    line: "A tool for making short vertical videos with voiceovers and captions. I'll update this as it progresses.",
    caption: "Work in progress",
    color: "#85431E",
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

export const footer = {
  education: "James Madison University ’28 · B.B.A. Marketing, B.S. Economics",
  availability: "Open to Summer 2027 internships in brand management, marketing analytics and commercial strategy.",
};
