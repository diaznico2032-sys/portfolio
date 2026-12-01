import { PdfButton } from "./ui";

const SOURCES: { text: string; href?: string; label?: string }[] = [
  { text: "Scraps original business plan, Exhibits 1–16 (team course plan, Fall 2026): all original-plan figures" },
  { text: "Scraps Rebuild Model: all modeled figures, with every input sourced on its Inputs sheet" },
  {
    text: "Meta Ads benchmarks, Aug 2025–Jul 2026: home & garden CPA, AOV, CTR, conversion; overall CPM",
    href: "https://www.triplewhale.com/blog/facebook-ads-benchmarks",
    label: "Triple Whale",
  },
  { text: "TikTok Ads benchmarks, 2026: TikTok CPM, CTR, conversion", href: "https://lebesgue.io/blog/tiktok-ads-benchmarks", label: "Lebesgue" },
  {
    text: "50 conversions a week to exit learning",
    href: "https://www.tiktok.com/business/blog/tiktok-fundamentals-unlock-full-potential-tiktok-advertising",
    label: "TikTok Business",
  },
  { text: "Meta's learning phase and the 20% budget-change limit", href: "https://lebesgue.io/blog/facebook-ads-learning-phase/", label: "Lebesgue" },
  { text: "Creative fatigue after about 8 days", href: "https://creatify.ai/blog/what-is-a-good-cpc-cpm-and-ctr-for-meta-ads", label: "Creatify" },
  {
    text: "Blended vs. paid CAC by vertical: organic lift",
    href: "https://eightx.co/blog/average-ecommerce-blended-cac-vs-paid-cac-gap-by-vertical-2026",
    label: "Eightx",
  },
  {
    text: "TikTok Shop tier benchmarks: samples, content and ad spend by tier",
    href: "https://amplisell.com/blog-posts/30-samples-won-t-build-a-tiktok-shop-channel",
    label: "AmpliSell",
  },
  { text: "Sales per video by posting count", href: "https://www.affiversemedia.com/?p=110798", label: "Flywheel/Reacher via Affiverse" },
  {
    text: "Creator post rates",
    href: "https://www.helium10.com/es/blog/creator-partnerships-on-tiktok-shop-a-practical-playbook-for-sellers/",
    label: "Helium 10",
  },
  {
    text: "Creator post rates (citing GRIN)",
    href: "https://shortformnation.com/blog/product-seeding-for-tiktok-shop-the-roi-of-free-samples-in-2026",
    label: "ShortFormNation",
  },
  { text: "Affiliate commission rates", href: "https://www.elev8or.io/blog/tiktok-shop-affiliate-earnings-2026", label: "Elev8or" },
  { text: "LIVE vs. video conversion", href: "https://www.hamstergarage.com/article/tiktok-shop-affiliate-statistics-benchmarks-roi", label: "Hamster Garage" },
  { text: "14-day posting window", href: "https://printify.com/blog/how-to-get-free-samples-on-tiktok/", label: "Printify" },
  {
    text: "YouTube ecommerce conversion",
    href: "https://aiadvantageagency.com/youtube-ads-cost-for-ecommerce-cpv-cpm-and-roas-benchmarks-2026/",
    label: "AI Advantage Agency",
  },
  { text: "Q4 CPM premium", href: "https://focus-digital.co/?p=7555", label: "Focus Digital" },
  { text: "Home & furniture conversion rate (citing Dynamic Yield)", href: "https://www.shopify.com/blog/ecommerce-conversion-rate", label: "Shopify" },
  { text: "2026 email benchmarks: flow click rates", href: "https://www.klaviyo.com/blog/email-marketing-data", label: "Klaviyo" },
  { text: "Amazon ads 2026: home & kitchen ad cost of sales", href: "https://eva.guru/research/state-of-amazon-ads-1m-20m-brands-2026/", label: "Eva" },
  { text: "Cost: low-volume injection molding", href: "https://lanpdt.com/low-volume-injection-molding-cost/", label: "LAN PDT" },
  { text: "Cost: molding FAQ", href: "https://www.cascobaymolding.com/faq", label: "Casco Bay Molding" },
  { text: "Cost: 3PL pricing", href: "https://fulfill.com/3pl-pricing", label: "Fulfill.com" },
  { text: "Cost: 3PL fee stack", href: "https://eightx.co/blog/3pl-all-in-cost-per-order", label: "Eightx" },
  { text: "Cost: USPS commercial rates", href: "https://www.ship.com/post/usps-commercial-rates-explained", label: "Ship.com" },
  { text: "Competitor", href: "https://fullcirclehome.com/products/scrap-happy", label: "Full Circle" },
  {
    text: "Competitor",
    href: "https://www.leevalley.com/en-us/shop/kitchen/trash-recycling-and-compost/compost/67384-countertop-collection-bin",
    label: "Lee Valley",
  },
  {
    text: "Competitor",
    href: "https://www.target.com/p/joseph-joseph-compo-4-compost-bin-waste-caddy-4-liters-gray/-/A-79729392",
    label: "Joseph Joseph Compo 4 at Target",
  },
];

export default function Footer() {
  return (
    <footer className="sc-section sc-forest sc-footer">
      <div className="sc-wrap">
        <p className="sc-credit">
          Started as my 8-person COB 300 team&apos;s business plan (JMU, Fall 2026). The revision, the financial model and the go-to-market strategy are my own follow-up work. All financials are
          modeled projections, not operating results. Product images are AI-generated from the team&apos;s CAD renders.
        </p>
        <div className="sc-footer-cta">
          <PdfButton />
        </div>
        <details className="sc-sources">
          <summary>Sources</summary>
          <ul>
            {SOURCES.map((s, i) => (
              <li key={i}>
                {s.href ? (
                  <>
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                    : {s.text}
                  </>
                ) : (
                  s.text
                )}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  );
}
