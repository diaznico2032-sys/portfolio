import { Download } from "lucide-react";
import type { ReactNode } from "react";

export const PDF_HREF = "/scraps/Scraps-Case-Study-Nick-Diaz.pdf";
export const IMG = {
  hero: "/scraps/scraps-img-01-hero.png",
  scoop: "/scraps/scraps-img-02-scoop.png",
  sweep: "/scraps/scraps-img-03-sweep.png",
  flip: "/scraps/scraps-img-04-flip.png",
  before: "/scraps/scraps-img-05-before.png",
  after: "/scraps/scraps-img-06-after.png",
  logo: "/scraps/scraps-logo.png",
} as const;

export const money = (n: number, decimals = 2) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Section wrapper. Alternates Linen and Forest; the tone is the only thing that changes colors. */
export function Section({
  id,
  tone,
  kicker,
  title,
  lede,
  children,
  className = "",
}: {
  id: string;
  tone: "linen" | "forest";
  kicker?: string;
  title: ReactNode;
  lede?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`sc-section sc-${tone} ${className}`}>
      <div className="sc-wrap">
        <header className="sc-section-head" data-reveal>
          {kicker && <p className="sc-kicker">{kicker}</p>}
          <h2 id={`${id}-h`} className="sc-h2">
            {title}
          </h2>
          {lede && <p className="sc-lede">{lede}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function Sub({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h3 id={id} className="sc-h3" data-reveal>
      {children}
    </h3>
  );
}

/** Small "modeled" / "estimate" note that replaces the working doc's source tags. */
export function Note({ children }: { children: ReactNode }) {
  return <span className="sc-note">{children}</span>;
}

/** PRIZM codes live here, as small source tags next to the plain segment name. */
export function Code({ children }: { children: ReactNode }) {
  return <span className="sc-code">{children}</span>;
}

export function PdfButton({ label = "Download the full case study (PDF)" }: { label?: string }) {
  return (
    <a className="sc-btn" href={PDF_HREF} download>
      <Download aria-hidden size={20} strokeWidth={2.25} />
      {label}
    </a>
  );
}

export function Table({
  caption,
  head,
  rows,
  className = "",
  rowHeaders = true,
}: {
  caption?: string;
  head: ReactNode[];
  rows: ReactNode[][];
  className?: string;
  rowHeaders?: boolean;
}) {
  return (
    <div className={`sc-table-wrap ${className}`} data-reveal>
      <table className="sc-table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (j === 0 && rowHeaders ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Card({ title, children, className = "" }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`sc-card ${className}`} data-reveal>
      {title && <h4 className="sc-card-title">{title}</h4>}
      {children}
    </div>
  );
}
