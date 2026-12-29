import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import Providers from "@/components/Providers";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/content";
import { SITE_URL } from "@/lib/siteUrl";
import "./globals.css";

const description =
  "Nicolas Diaz, Marketing and Economics at James Madison University ('28). Brand and go-to-market strategy, backed by models and tools he builds himself. Open to summer 2027 internships.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Nicolas Diaz | Marketing & Economics, JMU", template: "%s | Nicolas Diaz" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title: "Nicolas Diaz | Marketing & Economics, JMU", description, type: "website", siteName: "Nicolas Diaz" },
  // Paste the token from Google Search Console here (Settings → Ownership verification → HTML tag).
  verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#eef0f3",
  colorScheme: "light",
};

// Structured data for search engines. No email or phone on purpose.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: [site.legalName, "Nick Diaz"],
  url: SITE_URL,
  jobTitle: "Founder, NarrateIQ",
  alumniOf: { "@type": "CollegeOrUniversity", name: "James Madison University" },
  knowsLanguage: ["English", "Spanish"],
  sameAs: [site.linkedinHref, site.githubHref, site.narrateHref],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="min-h-screen antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {/* Only on Vercel: the script is served by their edge, so it would 404 on any other host. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
