import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { IMG, PdfButton } from "./ui";
import { Metric } from "./motion";

const SUMMARY: { lead: string; body: string }[] = [
  {
    lead: "What it is",
    body: "Scraps, a $24.99 clip-on counter bin, started as my 8-person COB 300 team's business plan (JMU, Fall 2026). I kept working on it on my own: I revised and edited the plan, rebuilt its financial model on 2026 channel benchmarks, and wrote a 0-to-1 go-to-market strategy. Nothing has launched.",
  },
  {
    lead: "What I found",
    body: "the plan implied $4.05 to win a customer; the 2026 median for home & garden brands on Meta is $47.93. It also put $195K into a molding line before a single sale was proven.",
  },
  {
    lead: "What I changed",
    body: "creator-led growth on TikTok Shop, with paid ads gated behind two passing months; US contract tooling ($15.5K) and a 3PL warehouse; a $325K raise instead of $1.4M.",
  },
  {
    lead: "Modeled outcome",
    body: "$277K of revenue in Year 1, $1.41M by Year 3, and $353K of Year-3 marketing profit. Marketing pays for itself from month 7; company cash bottoms out in May 2028.",
  },
  {
    lead: "The risk, stated plainly",
    body: "it works only if creators deliver about 3.3 sales per sample or better. The target is 5.51; the unscreened benchmark is 0.51.",
  },
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="scraps-title" className="sc-section sc-linen sc-hero">
      <div className="sc-wrap">
        <nav className="sc-topbar" aria-label="Scraps">
          <Link href="/#work" className="sc-back">
            <ArrowLeft aria-hidden size={18} /> Back to Nick&apos;s portfolio
          </Link>
          <span className="sc-topbar-meta">COB 300 business plan, continued</span>
        </nav>

        <div className="sc-hero-grid">
          <div className="sc-hero-copy">
            <Image
              src={IMG.logo}
              alt="Scraps logo: a bin clipped to a counter edge with a sprout, above the Scraps wordmark"
              width={654}
              height={513}
              priority
              className="sc-hero-logo"
            />
            <h1 id="scraps-title" className="sc-h1">
              Scraps: my COB 300 business plan, continued
            </h1>
            <p className="sc-hook">A clip-on counter bin that turns food prep into one motion: sweep, flip, done.</p>

            <div className="sc-summary">
              <h2 className="sc-label">The 20-second version</h2>
              <ul>
                {SUMMARY.map((s) => (
                  <li key={s.lead}>
                    <strong>{s.lead}:</strong> {s.body}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sc-hero-cta">
              <PdfButton />
              <p className="sc-fine">26 pages. All financials are modeled projections.</p>
            </div>
          </div>

          <figure className="sc-hero-fig">
            <Image
              src={IMG.hero}
              alt="Scraps food-scrap bin clipped to a butcher-block counter"
              width={896}
              height={1120}
              priority
              sizes="(max-width: 900px) 92vw, 460px"
            />
          </figure>
        </div>

        <ul className="sc-metrics" aria-label="Headline numbers">
          <Metric label="Price" note="single SKU, direct to consumer" parts={[{ prefix: "$", value: 24.99, decimals: 2 }]} />
          <Metric label="Marketing pays for itself" note="right after the test · modeled" parts={[{ prefix: "Month ", value: 7 }]} />
          <Metric
            label="Acquisition cost"
            note="Year 1 → Year 3 · modeled"
            parts={[
              { prefix: "$", value: 19.44, decimals: 2 },
              { text: " → " },
              { prefix: "$", value: 3.25, decimals: 2 },
            ]}
          />
          <Metric label="Year-3 marketing profit" note="on $1.41M of revenue · modeled" parts={[{ prefix: "$", value: 353, suffix: "K" }]} highlight />
        </ul>
      </div>
    </section>
  );
}
