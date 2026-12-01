import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Providers from "@/components/Providers";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/content";
import { SITE_URL } from "@/lib/siteUrl";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Nick Diaz | Marketing & Economics, JMU",
  description:
    "Nick Diaz (Nicolas Diaz-Bedregal), JMU '28 Marketing & Economics. Reporting software, statistical models and go-to-market plans. Open to Summer 2027 internships.",
  openGraph: {
    title: "Nick Diaz | Marketing & Economics, JMU",
    description:
      "NarrateIQ (my pre-launch startup), BEAM (4,965 graded soccer signings), a World Cup forecaster, the Scraps go-to-market plan, and a $DIS regression.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfbfd",
  colorScheme: "light",
};

// Structured data for search engines. No email or phone on purpose.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.legalName,
  alternateName: site.name,
  url: SITE_URL,
  jobTitle: "Founder, NarrateIQ",
  alumniOf: { "@type": "CollegeOrUniversity", name: "James Madison University" },
  knowsLanguage: ["English", "Spanish"],
  sameAs: [site.linkedinHref, site.githubHref, site.narrateHref].filter(Boolean),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-screen antialiased">
        <Script id="reset-scroll-on-refresh" strategy="beforeInteractive">{`
          (() => {
            const navigation = performance.getEntriesByType("navigation")[0];
            if (!navigation || navigation.type !== "reload") return;
            const previous = history.scrollRestoration;
            history.scrollRestoration = "manual";
            if (location.hash) {
              const state = history.state;
              const path = location.pathname + location.search;
              location.replace(path + "#");
              history.replaceState(state, "", path);
            }
            const top = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            top();
            window.addEventListener("pageshow", () => {
              top();
              requestAnimationFrame(() => {
                top();
                history.scrollRestoration = previous;
              });
            }, { once: true });
          })();
        `}</Script>
        <Providers>{children}</Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {/* Only on Vercel: the script is served by their edge, so it would 404 on any other host. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
