/**
 * Single source of truth for portfolio copy.
 *
 * Every number here traces to a source on Nick's machine (as of Nov 2026):
 *  - Resume:     Downloads/Nicolas_Diaz-Bedregal_Resume_Nov2026 (education, roles, JMU figures). The resume wins.
 *  - NarrateIQ:  temp_llc/narrateiq/NARRATEIQ_RESUME_AUDIT.md (2026-11-17), billing/stripe_billing.py, scripts/*_fetcher.py
 *  - BEAM / Signing Brand Impact: LARPING/beam/README.md, data/signing_grades.parquet (2026-11-04 run)
 *  - Scraps:     content/scraps/case-study-source.md + chart-data.json (Scraps Rebuild Model)
 *  - $DIS:       Downloads/DIS_Linear_Regression_Model.pdf (statsmodels output, run Feb 16, 2026)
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

export type ProjectId = "narrateiq" | "beam" | "scraps" | "dis";

export type ProjectMeta = {
  id: ProjectId;
  nav: string;
  eyebrow: string;
  title: string;
  summary: string;
  live?: { href: string; label: string; external: boolean };
};

export const projects: ProjectMeta[] = [
  {
    id: "narrateiq",
    nav: "NarrateIQ",
    eyebrow: "B2B SaaS & Data Pipeline",
    title: "NarrateIQ",
    summary:
      "An automated client-reporting platform for small marketing agencies. It pulls ad-platform data, recomputes every metric in a deterministic Python engine, and delivers a white-labeled weekly report.",
    live: { href: site.narrateHref, label: "Live site", external: true },
  },
  {
    id: "beam",
    nav: "BEAM",
    eyebrow: "Sports & Brand Valuation",
    title: "BEAM: Brand Equity Acquisition Model",
    summary:
      "A model that evaluates soccer transfers like customer acquisition: the fee is the cost, and the return is the lift in the buying club's brand. It grades 4,965 signings made since 2016.",
  },
  {
    id: "scraps",
    nav: "Scraps",
    eyebrow: "Brand & GTM Strategy",
    title: "Scraps",
    summary:
      "A commercial rebuild of a $24.99 clip-on kitchen scrap bin. I stress-tested a $3.72M Year-1 course forecast against 2026 ad and creator benchmarks and rebuilt it as a creator-led plan reaching $1.41M by Year 3.",
    live: { href: "/scraps", label: "Full case study", external: false },
  },
  {
    id: "dis",
    nav: "$DIS Model",
    eyebrow: "Econometrics",
    title: "The Walt Disney Company ($DIS)",
    summary:
      "An ordinary least squares regression of five years of Disney's daily share price on the S&P 500, the 10-year Treasury yield and Netflix, a streaming rival.",
  },
];

export const footer = {
  education: "James Madison University ’28 · B.B.A. Marketing, B.S. Economics",
  roles: [
    {
      role: "Strategic Marketing & Fan Engagement Intern",
      org: "JMU Athletics",
      detail: "20+ home events across 4 varsity sports",
    },
    { role: "Footwear Sales Associate", org: "Dick's Sporting Goods", detail: "1.5x the daily sales goal on average" },
    { role: "Community Service Chair", org: "Kappa Alpha Order", detail: "" },
  ],
  availability: "Open to Summer 2027 internships in brand management, marketing analytics and commercial strategy.",
};
