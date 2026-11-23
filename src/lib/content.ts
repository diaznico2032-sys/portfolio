/**
 * Single source of truth for portfolio copy.
 *
 * Every number here traces to a source on Nick's machine (as of Nov 2026):
 *  - Resume:     Downloads/Nicolas_Diaz-Bedregal_Resume_Nov2026 (education, roles, dates, JMU + Dick's figures)
 *  - NarrateIQ:  temp_llc/narrateiq/NARRATEIQ_RESUME_AUDIT.md (2026-11-17), billing/stripe_billing.py, sales_assets/
 *  - Signing Brand Impact: LARPING/beam/README.md, LOOP.md, data/signing_grades.parquet (2026-11-04 run)
 *  - World Cup forecaster: LARPING/soccer_forecast.py + run.log + usa_australia_prediction.png (June 2026)
 *  - $DIS: Downloads/dis_linear_regression_model.py (Colab)
 * If a project changes, update the number here and nowhere else.
 */

export const site = {
  name: "Nick Diaz",
  legalName: "Nicolas Diaz-Bedregal",
  // Matches the resume so recruiters see one address everywhere.
  email: "nickdiaz.nfd@gmail.com",
  location: "Winchester, VA",
  updated: "November 2026",
  // The resume button appears only when this file exists in /public.
  resumeFile: "Nicolas-Diaz-Bedregal-Resume.pdf",
  productHref: "https://narrate-iq.com",
  productLabel: "narrate-iq.com",
  githubHref: "https://github.com/diaznico2032-sys",
  linkedinHref: "https://www.linkedin.com/in/nickdiazbedregal/",
};

/** Hero + brief positioning. */
export const positioning = {
  headline: "I pair marketing instincts with an economist's toolkit, and I build the tools myself.",
  roles: ["Brand management", "Marketing analytics", "Commercial strategy"],
  rolesLine:
    "Founder of NarrateIQ. Looking for a Summer 2027 internship in brand management, marketing analytics or commercial strategy.",
};

export const heroStats = [
  { value: "1.5x", label: "My average vs. the daily footwear sales goal at Dick's" },
  { value: "20+", label: "JMU home events I've run fan engagement for" },
  { value: "4,965", label: "Football signings graded by my brand model" },
  { value: "EN / ES", label: "Fluent in English and Spanish" },
];

export const now = [
  {
    title: "Building NarrateIQ",
    body: "Pre-launch reporting software for small ad agencies.",
    href: site.productHref,
    hrefLabel: site.productLabel,
  },
  {
    title: "Fan engagement intern, JMU Athletics",
    body: "20+ home events across 4 varsity sports, in venues up to 8,500 seats.",
  },
  {
    title: "Next on the brand model",
    body: "A pre-registered forward test on the summer 2026 signings, scored in February 2027.",
  },
];

/** "Why this combo" — three beats, first person. */
export const story = {
  heading: "Why marketing, economics and building",
  beats: [
    {
      label: "Marketing",
      title: "Start with the customer",
      body: "Every project starts with a commercial question. Who's the customer, what do they care about, and what is that worth?",
    },
    {
      label: "Economics",
      title: "Test it properly",
      body: "Then I test it with real data. Regressions, Poisson models and placebo tests are how I separate a real effect from noise.",
    },
    {
      label: "Building",
      title: "Ship something people can use",
      body: "Then I build the tool. I write code with Claude Code, and I make the calls myself: what counts as a real change, and what a report is allowed to claim.",
    },
  ],
  close:
    "Plenty of people can do one of these. The value is doing all three, so the question, the evidence and the tool come from the same person.",
};

export const lookingFor = {
  heading: "What I'm looking for",
  intro: "A Summer 2027 internship where I can work on real commercial decisions.",
  roles: [
    {
      title: "Brand management",
      body: "Positioning, go-to-market and brand building, ideally in sports, entertainment or consumer brands.",
    },
    {
      title: "Marketing analytics",
      body: "Measurement and modeling that tell a team what's actually working and where the next dollar should go.",
    },
    {
      title: "Commercial strategy",
      body: "Pricing, partnerships and growth questions with real numbers behind them.",
    },
  ],
  details: ["Summer 2027", "Open to relocating anywhere", "Remote works too", "Fluent in Spanish"],
};

/** 60-second brief. */
export const brief = {
  who: "JMU '28: B.B.A. in Marketing and B.S. in Economics, expected May 2028. Founder of NarrateIQ. Fluent in Spanish. Open to relocating or remote.",
  proof: [
    {
      title: "NarrateIQ",
      body: "Founded and built reporting software for small ad agencies. Live marketing site, three pricing tiers, and a full sales kit: free-audit offer, call script and objection handling.",
      href: site.productHref,
      hrefLabel: site.productLabel,
    },
    {
      title: "JMU Athletics",
      body: "Strategic marketing and fan engagement intern. 20+ home events across 4 varsity sports, 5,000+ giveaway items distributed.",
    },
    {
      title: "Dick's Sporting Goods",
      body: "Footwear sales associate averaging 1.5x the daily sales goal per shift.",
    },
    {
      title: "Signing Brand Impact",
      body: "Graded 4,965 football signings on brand impact and value for money, using public data and placebo-corrected effects.",
    },
    {
      title: "World Cup forecaster",
      body: "Beat a naive baseline by 21% on Brier score across 2025–26 holdout matches.",
    },
  ],
  skills: ["Python (pandas, NumPy)", "SQL", "R", "Excel", "GA4", "Canva", "Claude Code"],
};

/** Shareable URLs for each case study, e.g. /#narrateiq */
export const projectSlugs = {
  narrateiq: "narrateiq",
  brand: "brand-impact",
  wc26: "world-cup",
  dis: "disney",
  leadership: "experience",
  stack: "tools",
} as const;

export type ProjectId = keyof typeof projectSlugs;

export type Metric = { label: string; value: string; tone?: "gold" | "azure" };

export type Section =
  | { kind: "text"; heading: string; body: string }
  | { kind: "bullets"; heading: string; items: string[] }
  | { kind: "steps"; heading: string; steps: { label: string; title: string; body: string }[] }
  | {
      kind: "timeline";
      heading: string;
      entries: { period: string; role: string; org: string; points: string[] }[];
    }
  | { kind: "groups"; heading: string; groups: { name: string; items: string[] }[] };

export type ProjectDetail = {
  id: ProjectId;
  kicker: string;
  title: string;
  tagline: string;
  metrics: Metric[];
  sections: Section[];
  stack: string[];
  footnote?: string;
};

/* ---------------------------------------------------------------- NarrateIQ case study */

export const narrateiq = {
  pricing: [
    {
      name: "Starter",
      price: "$149",
      unit: "/mo",
      clients: "3 clients",
      features: ["Weekly narrated reports", "1 on-demand run / month"],
    },
    {
      name: "Growth",
      price: "$249",
      unit: "/mo",
      clients: "10 clients",
      features: ["White-label branding", "PDF export", "Anomaly pre-alerts", "5 on-demand runs / month"],
      highlight: true,
    },
    {
      name: "Agency",
      price: "Custom",
      unit: "",
      clients: "Unlimited clients",
      features: ["Everything in Growth", "LinkedIn + TikTok Ads", "Unlimited on-demand runs"],
    },
  ],
  customer: {
    who: "Agencies of 1–10 people running Google and Meta ads for local businesses: dental practices, home services, law firms and healthcare.",
    buyer: "The agency owner or director, not the analyst.",
    pain: "The same client report, rebuilt by hand every week.",
  },
  positioning: {
    headline: "I'll personally take your reporting off your plate.",
    note: "Founder-led and personal, aimed at owners who want the task gone, not another dashboard to learn.",
  },
  marketing: [
    {
      title: "Dental agency landing page",
      body: "A niche page for agencies that serve dentists. Its pitch: \"Dentists don't understand ROAS. They understand cost per appointment booking.\"",
    },
    { title: "Comparison page", body: "Why NarrateIQ, set against AgencyAnalytics and Whatagraph." },
    { title: "Vertical mini-offers", body: "Tailored offers for dentists, vets, gyms and home services." },
  ],
  sales: [
    { title: "Free-audit offer", body: "A no-cost audit of an agency's current reporting, used as the first conversation." },
    { title: "Audit call script", body: "Discovery questions, the audit pitch, \"what's the catch\" and the move to the paid plan." },
    { title: "Objection handling", body: "Answers for \"we already have a tool\", \"no more subscriptions\", data safety and price pushback." },
  ],
  // Outreach results intentionally omitted until Nick decides how to present them.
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

/* --------------------------------------------------- Signing Brand Impact: real distribution */

export const brandModel = {
  gradeCounts: [
    { grade: "A", n: 485, band: "Top 10%" },
    { grade: "B", n: 993, band: "Next 20%" },
    { grade: "C", n: 1513, band: "Middle 30%" },
    { grade: "D", n: 1254, band: "Next 25%" },
    { grade: "F", n: 720, band: "Bottom 15%" },
  ],
  dataHref: "/data/signings.json",
};

/* ------------------------------------------------------------------------ Project modals */

export const projects: Record<ProjectId, ProjectDetail> = {
  narrateiq: {
    id: "narrateiq",
    kicker: "SaaS I founded · pre-launch",
    title: "NarrateIQ",
    tagline:
      "Software I'm building that turns a week of Google and Meta ad data into a plain-English client report, with one recommended action at the top.",
    metrics: [
      { label: "Tests passing", value: "337", tone: "gold" },
      { label: "Pricing", value: "$149 / $249", tone: "azure" },
      { label: "Status", value: "Pre-launch" },
    ],
    sections: [
      {
        kind: "text",
        heading: "Why I built it",
        body: "Small agencies that run Google and Meta ads for local businesses write the same client report every week. I wanted to see if I could automate all of it without letting an AI make up a single number.",
      },
      {
        kind: "steps",
        heading: "How it works",
        steps: [
          {
            label: "FETCH",
            title: "Pull the week's data",
            body: "Google Ads and Meta through their APIs, or CSV exports for agencies that don't have API access.",
          },
          {
            label: "CHECK",
            title: "Recompute the platform's math",
            body: "Python recalculates CPA, CTR and ROAS from raw counts. If a platform's figure is off by more than 2%, my number wins and the mismatch gets logged.",
          },
          {
            label: "GATE",
            title: "Only flag changes that are real",
            body: "A CTR drop becomes an alert only if both weeks had 1,000+ impressions and a two-proportion z-test clears 95%. CPA and ROAS alerts need 5+ conversions in both weeks. Everything else goes on a low-confidence list the report skips.",
          },
          {
            label: "WRITE",
            title: "Claude writes from finished numbers",
            body: "The model gets the computed metrics and writes a seven-section report that opens with one recommended action. Python checks every section is there and retries if one is missing.",
          },
          {
            label: "SEND",
            title: "Deliver it",
            body: "A branded HTML email goes out through SendGrid, and a PDF is saved to the agency's dashboard.",
          },
        ],
      },
      {
        kind: "bullets",
        heading: "Where it stands",
        items: [
          "Pre-launch. Every report so far was built on sample and test data. It hasn't run on a live client account yet.",
          "Google Ads and Meta connectors are written and CSV import is tested. LinkedIn and TikTok are scaffolded.",
          "Claude still does a little arithmetic on its own, like percent-vs-target. The next thing I'm building is a check that every number in the report matches the input data.",
        ],
      },
    ],
    stack: ["Python", "pytest", "Claude Code", "Claude API", "Google Ads API", "Meta Marketing API", "SendGrid", "Stripe"],
  },

  brand: {
    id: "brand",
    kicker: "Sports economics",
    title: "Signing Brand Impact",
    tagline:
      "A model that grades every notable football signing since 2016 on how much it moved the buying club's brand, and whether it was worth the money.",
    metrics: [
      { label: "Signings graded", value: "4,965", tone: "gold" },
      { label: "Club windows", value: "12,800+", tone: "azure" },
      { label: "Revenue weights", value: "150 seasons" },
    ],
    sections: [
      {
        kind: "text",
        heading: "The question",
        body: "Clubs judge signings on the pitch. I wanted to measure the other half: did the signing get more people paying attention to the club and filling seats, and was that worth the fee? It started as BEAM, a simple fee-as-acquisition-cost idea. I audited my own first version, gave it a D+, and rebuilt it from public data.",
      },
      {
        kind: "bullets",
        heading: "What the evidence says",
        items: [
          "Supported: signings raise club awareness and home attendance, even after correcting for selection.",
          "Not supported: that signings grow a club's audience in new countries.",
          "An F means a small brand contribution, not proven harm.",
          "Next: a pre-registered forward test. I'll grade the summer 2026 signings now and score the predictions in February 2027.",
        ],
      },
    ],
    stack: ["Python", "DuckDB", "pandas", "statsmodels", "scipy", "Streamlit", "Transfermarkt data", "Wikipedia pageviews"],
    footnote:
      "Grades from the November 2026 model run. Revenue figures for clubs outside the Deloitte Money League are extrapolated. Provisional grades are recent signings whose outcome window hasn't closed.",
  },

  dis: {
    id: "dis",
    kicker: "Econometrics coursework",
    title: "Disney ($DIS) Regression",
    tagline:
      "A three-factor regression I built for class to see how much of Disney's stock price the market, a streaming rival and interest rates can explain.",
    metrics: [
      { label: "R²", value: "0.85", tone: "gold" },
      { label: "Method", value: "OLS", tone: "azure" },
      { label: "Data", value: "5 yrs daily" },
    ],
    sections: [
      {
        kind: "text",
        heading: "What I did",
        body: "I pulled five years of daily closing prices for Disney, the S&P 500, Netflix and the 10-year Treasury yield, then fit an ordinary least squares model in Python. The three factors explained about 85% of the variation in Disney's price over that window. A follow-up version swapped in CPI and Google search interest to compare the pull of the economy against marketing attention.",
      },
      {
        kind: "bullets",
        heading: "What I'd do differently now",
        items: [
          "Model daily returns instead of price levels. Prices that trend together can produce a high R² by coincidence, which is called spurious regression.",
          "Hold out the last year as a test set and check the residuals for autocorrelation.",
          "Add Disney-specific drivers like park attendance or Disney+ subscribers, so the model explains Disney rather than the market.",
        ],
      },
    ],
    stack: ["Python", "statsmodels", "pandas", "yfinance", "matplotlib", "Google Colab"],
  },

  wc26: {
    id: "wc26",
    kicker: "Sports forecasting",
    title: "World Cup Match Forecaster",
    tagline:
      "A forecaster for international football that blends a Poisson rating model with a Random Forest, then simulates each match 500,000 times.",
    metrics: [
      { label: "Holdout Brier", value: "0.498", tone: "gold" },
      { label: "Naive baseline", value: "0.630", tone: "azure" },
      { label: "Sims per match", value: "500K" },
    ],
    sections: [
      {
        kind: "steps",
        heading: "How it works",
        steps: [
          {
            label: "RATE",
            title: "Recent, opponent-adjusted ratings",
            body: "A time-decayed Poisson model in the Dixon-Coles tradition. Old matches barely count, and who you played matters as much as the score.",
          },
          {
            label: "STYLE",
            title: "Goal-level traits",
            body: "Penalty dependence and late-goal share from goal-level data, shrunk toward the average when a team's sample is thin.",
          },
          {
            label: "BLEND",
            title: "Add a Random Forest",
            body: "A scikit-learn Random Forest is blended with the Poisson model. The blend weight is the one that minimizes Brier score.",
          },
          {
            label: "SIM",
            title: "500,000 simulations per match",
            body: "Monte Carlo draws give win, draw and loss probabilities plus the full scoreline distribution.",
          },
        ],
      },
      {
        kind: "bullets",
        heading: "The honest miss",
        items: [
          "USA beat Paraguay 4–1 on June 12, 2026. The model had Paraguay as slight favorites, 41% to 31%, and gave the exact 4–1 score less than a 1% chance. It missed, and I left the miss in.",
        ],
      },
    ],
    stack: ["Python", "statsmodels", "scikit-learn", "scipy", "pandas", "matplotlib"],
    footnote: "The tile re-runs the Poisson layer in your browser using the model's expected goals. The full model also blends in the Random Forest.",
  },

  leadership: {
    id: "leadership",
    kicker: "Off the screen",
    title: "Experience",
    tagline: "Where I've learned the commercial side in person: selling on a store floor, running game-day promotions, and starting a company.",
    metrics: [
      { label: "Vs. sales goal", value: "1.5x", tone: "gold" },
      { label: "Home events", value: "20+", tone: "azure" },
      { label: "Languages", value: "EN / ES" },
    ],
    sections: [
      {
        kind: "timeline",
        heading: "Roles",
        entries: [
          {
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
            period: "Now",
            role: "Community Service Chair",
            org: "Kappa Alpha Order",
            points: ["Run the chapter's community service programming.", "Captain my intramural soccer team."],
          },
        ],
      },
    ],
    stack: ["Sales", "Event marketing", "Canva", "Fluent Spanish"],
  },

  stack: {
    id: "stack",
    kicker: "Toolkit",
    title: "What I Work With",
    tagline: "The tools behind the projects above, plus a couple of side builds.",
    metrics: [
      { label: "Main language", value: "Python", tone: "gold" },
      { label: "Data", value: "SQL · DuckDB", tone: "azure" },
      { label: "Marketing", value: "GA4 · Canva" },
    ],
    sections: [
      {
        kind: "groups",
        heading: "By job",
        groups: [
          { name: "Data & modeling", items: ["Python", "pandas", "NumPy", "scikit-learn", "scipy", "Monte Carlo simulation"] },
          { name: "Stats & econometrics", items: ["statsmodels", "R", "OLS regression", "Poisson models", "Excel Solver"] },
          { name: "Data storage", items: ["SQL", "DuckDB", "Parquet"] },
          { name: "Marketing", items: ["Google Analytics (GA4)", "Canva", "Gamma", "Paid media metrics (CPA, CTR, ROAS)"] },
          { name: "Product & AI", items: ["Claude Code", "Claude API", "Next.js", "TypeScript", "Git / GitHub", "pytest"] },
          {
            name: "Side builds",
            items: ["ReelForge: CLI that renders 9:16 reels", "FlowScribe: AI voice-dictation Chrome extension"],
          },
        ],
      },
    ],
    stack: [],
  },
};

export const stackPills: { name: string; group: "Data" | "Stats" | "Marketing" | "Product" }[] = [
  { name: "Python", group: "Data" },
  { name: "pandas", group: "Data" },
  { name: "SQL / DuckDB", group: "Data" },
  { name: "statsmodels", group: "Stats" },
  { name: "R", group: "Stats" },
  { name: "Google Analytics (GA4)", group: "Marketing" },
  { name: "Claude Code", group: "Product" },
  { name: "scikit-learn", group: "Stats" },
  { name: "Canva", group: "Marketing" },
  { name: "Excel Solver", group: "Stats" },
  { name: "Next.js / TypeScript", group: "Product" },
  { name: "Git / GitHub", group: "Product" },
  { name: "Paid media metrics", group: "Marketing" },
  { name: "Monte Carlo", group: "Stats" },
];

/* --------------------------------------------------------------- ⌘K command palette answers */

export const answers = [
  {
    q: "Why marketing, economics and building?",
    a: "Marketing tells me which question matters, economics tells me whether the answer is real, and building turns it into something a team can use. Most people stop after one. I like owning all three.",
  },
  {
    q: "What roles are you looking for?",
    a: "A Summer 2027 internship in brand management, marketing analytics or commercial strategy. Sports, entertainment and consumer brands are my favorite fit, but I care most about working on real decisions.",
  },
  {
    q: "Are you open to relocating?",
    a: "Yes. I'll relocate anywhere, and remote works too.",
  },
  {
    q: "What's NarrateIQ's status?",
    a: "Pre-launch. The product works end to end on sample data, the marketing site is live at narrate-iq.com, and pricing and a sales kit are built. It hasn't run on a live client account yet.",
  },
  {
    q: "How much of your code is AI-written?",
    a: "A lot of it. I build with Claude Code. I design the rules myself (what counts as a real change, what a report may claim, how a grade is built) and I can walk through every module.",
  },
  {
    q: "What's a miss you learned from?",
    a: "My World Cup model had Paraguay favored against the USA. The USA won 4–1. I kept the miss on the site, because calibration across hundreds of matches matters more than any one call.",
  },
  {
    q: "Do you speak Spanish?",
    a: "Yes, fluently.",
  },
];
