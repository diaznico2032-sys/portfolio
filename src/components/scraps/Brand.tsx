import Image from "next/image";
import { IMG, Note, Section, Sub, Table } from "./ui";

const SWATCHES = [
  { role: "Primary", name: "Forest", hex: "#245430", use: "Wordmark, headlines, body text", contrast: "7.9:1 on Linen", light: false },
  { role: "Secondary", name: "Moss", hex: "#3C6C48", use: "Subheads, icons, second data series", contrast: "5.5:1 on Linen", light: false },
  { role: "Surface", name: "Linen", hex: "#F5F3EC", use: "Page and card background", contrast: "", light: true },
  { role: "Accent", name: "Turmeric", hex: "#E3A33B", use: "CTA fill, highlight markers, one data callout per view", contrast: "4.0:1 with Forest text", light: true },
];

const TYPE = [
  { style: "H1 (case study title)", font: "Fraunces", spec: "600 · 48 / 52 px", cls: "sc-spec-h1", sample: "Keep Cooking." },
  { style: "H2 (module titles)", font: "Fraunces", spec: "600 · 32 / 38 px", cls: "sc-spec-h2", sample: "Brand identity system" },
  { style: "Pull quote / campaign line", font: "Fraunces Italic", spec: "400 · 24 / 32 px", cls: "sc-spec-quote", sample: "A Little Less Clutter. A Lot More Counter." },
  { style: "H3", font: "Instrument Sans", spec: "600 · 20 / 28 px", cls: "sc-spec-h3", sample: "Per-order economics" },
  { style: "Body", font: "Instrument Sans", spec: "400 · 16 / 26 px", cls: "sc-spec-body", sample: "Sweep the scraps in, flip the basin, rinse." },
  { style: "Metric numbers", font: "Instrument Sans", spec: "600 · 40 / 44 px", cls: "sc-spec-metric", sample: "$24.99" },
  { style: "Labels, captions, tags", font: "Instrument Sans", spec: "500 · +0.04em · 12 / 16 px", cls: "sc-spec-label", sample: "Modeled projection" },
];

const CALLOUTS = [
  { n: 1, text: "Holds up to 3 lbs", x: 81, y: 32 },
  { n: 2, text: "Tool-free mount", x: 15, y: 44 },
  { n: 3, text: "Flips inside out to empty", x: 58, y: 71 },
  { n: 4, text: "Dishwasher safe", x: 32, y: 76 },
  { n: 5, text: "Recycled plastic body", x: 66, y: 52 },
];

export default function Brand() {
  return (
    <Section
      id="brand"
      tone="forest"
      kicker="02 · Brand"
      title="Brand identity system"
      lede="The identity keeps the plan's dark-green logo and two campaign lines. It adds one warm accent, a serif-and-sans type pairing, and a technical diagram style so the case study reads as product work, not a template."
    >
      <Sub>Name, logo, lines</Sub>
      <div className="sc-brand-top">
        <div className="sc-logo-card" data-reveal>
          <Image src={IMG.logo} alt="Scraps logo: a bin clipped to a counter edge with a sprout, above the Scraps wordmark" width={654} height={513} />
        </div>
        <ul className="sc-list" data-reveal>
          <li>
            <strong>Name:</strong> Scraps. Short, literal, and the plan&apos;s stated rationale is that it says what the product does.
          </li>
          <li>
            <strong>Logo, unchanged:</strong> bold dark-green wordmark with a leaf in the &ldquo;a&rdquo;, above a mark of the bin clipped to a counter
            edge with a sprout.
          </li>
          <li>
            <strong>Lines:</strong> one brand line, two campaign hooks. A small brand builds recognition by repeating the same assets, so the Campaign 1
            line never retires and signs off every ad and email in both campaigns. Both of the plan&apos;s lines stay.
          </li>
        </ul>
      </div>

      <div className="sc-lines">
        <figure className="sc-line-card" data-reveal>
          <figcaption>Brand line · launched with Campaign 1, &ldquo;The Kitchen Detour&rdquo;</figcaption>
          <p className="sc-campaign-line">Keep Cooking. Skip the Trip.</p>
        </figure>
        <figure className="sc-line-card" data-reveal>
          <figcaption>Campaign 2 hook · &ldquo;Reclaim Your Counter,&rdquo; from 2029</figcaption>
          <p className="sc-campaign-line">A Little Less Clutter. A Lot More Counter.</p>
        </figure>
      </div>

      <p className="sc-body" data-reveal>
        <strong>Message hierarchy:</strong> lead with the job (sweep, flip, done) and the counter space it saves. &ldquo;Recycled plastic&rdquo; and
        &ldquo;reusable&rdquo; are supporting proof points, never the headline. &ldquo;No bags, ever&rdquo; works as a secondary line.
      </p>

      <Sub>Color palette</Sub>
      <div className="sc-swatches">
        {SWATCHES.map((s) => (
          <div key={s.name} className="sc-swatch" data-reveal>
            <div className="sc-chip" style={{ background: s.hex }} aria-hidden />
            <p className="sc-swatch-name">
              {s.name} <span>{s.hex}</span>
            </p>
            <p className="sc-swatch-role">{s.role}</p>
            <p>{s.use}</p>
            {s.contrast && <p className="sc-fine">{s.contrast}</p>}
          </div>
        ))}
      </div>
      <p className="sc-body" data-reveal>
        Rules: never set Turmeric text on Linen (2.0:1). Turmeric buttons use bold Forest labels at 18px or larger. Use one accent per viewport. Forest and
        Moss are sampled from the logo image, so they are approximate.
      </p>

      <Sub>Typography</Sub>
      <p className="sc-body" data-reveal>
        Both are free on Google Fonts. Fraunces carries the warmth of the kitchen and the sans keeps the numbers clean. Fraunces is never set below 20px.
      </p>
      <div className="sc-type" data-reveal>
        {TYPE.map((t) => (
          <div key={t.style} className="sc-type-row">
            <div className="sc-type-meta">
              <p>{t.style}</p>
              <p className="sc-fine">
                {t.font} · {t.spec}
              </p>
            </div>
            <p className={t.cls}>{t.sample}</p>
          </div>
        ))}
      </div>

      <Sub>Art direction</Sub>
      <p className="sc-body" data-reveal>
        <strong>Case study visuals: technical diagrams.</strong> Thin Forest line work (1.5px) on Linen, with Turmeric only on callout dots. No gradients,
        drop shadows, or 3D-render gloss. Ad creative uses the in-use look instead: phone-shot, mid-prep, imperfect. That matches the plan&apos;s TikTok
        and Reels channels.
      </p>

      <div className="sc-product" data-reveal>
        <figure className="sc-product-fig">
          <Image
            src={IMG.hero}
            alt="Scraps food-scrap bin clipped to a butcher-block counter, with five numbered callouts"
            width={896}
            height={1120}
            sizes="(max-width: 900px) 92vw, 440px"
          />
          {CALLOUTS.map((c) => (
            <span key={c.n} className="sc-dot" style={{ left: `${c.x}%`, top: `${c.y}%` }} aria-hidden>
              {c.n}
            </span>
          ))}
        </figure>
        <div>
          <h4 className="sc-card-title">Callouts</h4>
          <ol className="sc-callouts">
            {CALLOUTS.map((c) => (
              <li key={c.n}>
                <span aria-hidden>{c.n}</span>
                {c.text}
              </li>
            ))}
          </ol>
          <h4 className="sc-card-title">Five parts, top to bottom</h4>
          <ol className="sc-parts" type="A">
            <li>Two black clips: a flat top arm rests on the counter</li>
            <li>Springy bottom arm on each clip: presses up under the counter, fits 0.75–2.0 in</li>
            <li>Clip pockets: each clip bolts to the body with one screw</li>
            <li>Recycled-plastic (PCR) body: molded by a US contract shop</li>
            <li>Silicone catch basin: flips inside out</li>
          </ol>
        </div>
      </div>

      <Sub>Colorway and size</Sub>
      <Table
        className="sc-on-forest"
        head={["Choice", "What", "Why"]}
        rows={[
          ["Body and basin", "Forest body, Linen basin", "Keeps the whole product in the brand palette. A Linen basin also makes the removable part visible in every shot. Staining from carrots and turmeric is cosmetic and only on the inside; a darker spare basin is the obvious line extension if reviews or returns call for it."],
          ["Clips", "Black", "Matches the CAD, makes the clip (the main feature) easy to spot in ads, avoids a near-miss green between two different plastics, and hides grease."],
          [
            "Size",
            <>
              About 10 × 5.5 × 3.25 in, roughly 2 quarts <Note>estimate</Note>
            </>,
            "Neither the plan nor the CAD sheet gives dimensions, so this is read from the CAD section drawing and checked against the 0.885 lb body weight and the plan's 3 lb load.",
          ],
        ]}
      />
      <p className="sc-fine" data-reveal>
        Product images are AI-generated from the team&apos;s CAD renders, in the colorway above.
      </p>
    </Section>
  );
}
