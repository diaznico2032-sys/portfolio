import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import { site } from "@/lib/content";
import { SITE_URL } from "@/lib/siteUrl";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Nick Diaz | Marketing & Economics, JMU",
  description:
    "Nick Diaz (Nicolas Diaz-Bedregal), JMU '28 Marketing & Economics. Automated reporting software, econometric models and go-to-market systems. Open to Summer 2027 internships.",
  openGraph: {
    title: "Nick Diaz | Marketing & Economics, JMU",
    description:
      "NarrateIQ, BEAM (4,965 graded soccer signings), the Scraps go-to-market rebuild, and a $DIS regression.",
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
    <html lang="en" className={`${geist.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {/* Only on Vercel: the script is served by their edge, so it would 404 on any other host. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
