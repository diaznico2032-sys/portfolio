/*
 * Every graded signing from the Signing Brand Impact model (Nov 2026 run): public/data/signings.json.
 * Shared by the BEAM widget's search and the full lookup in the BEAM case study; fetched once per page.
 */

export type SigningRow = [
  name: string,
  from: string,
  to: string,
  date: string,
  feeM: number | null,
  brand: string,
  pct: number,
  lo: number,
  hi: number,
  vfm: string | null,
  aware: string,
  loyal: string,
  quality: string,
  assoc: string | null,
  revK: number | null,
  extrap: 0 | 1,
  prov: 0 | 1,
];

export type SigningPayload = { cols: string[]; rows: SigningRow[] };

let cache: Promise<SigningPayload> | null = null;

export const loadSignings = () =>
  (cache ??= fetch("/data/signings.json").then((r) => {
    if (!r.ok) throw new Error(`signings.json: ${r.status}`);
    return r.json() as Promise<SigningPayload>;
  }));

/** Lowercase without accents, so "muller" finds "Müller". */
export const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export const fmtFee = (m: number | null) => (m === null ? "n/a" : m === 0 ? "Free" : `€${m % 1 ? m.toFixed(1) : m}M`);

export const fmtRev = (k: number | null) => (k === null ? "n/a" : k >= 1000 ? `€${(k / 1000).toFixed(1)}M` : `€${k}K`);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2023-07" → "Jul 2023" */
export const fmtWindow = (date: string) => {
  const [y, m] = date.split("-");
  return `${MONTHS[Number(m) - 1] ?? ""} ${y}`.trim();
};

/** "Dortmund → Real Madrid", or "Joined Real Madrid" when the selling club isn't recorded. */
export const fmtMove = (from: string, to: string) => (from ? `${from} → ${to}` : `Joined ${to}`);
