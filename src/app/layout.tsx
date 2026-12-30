import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import Providers from "@/components/Providers";
import { GlassFilter } from "@/components/ui/liquid-glass";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/content";
import { SITE_URL } from "@/lib/siteUrl";
import "./globals.css";

const description =
  "Nicolas Diaz is a marketing and economics student at James Madison University, class of 2028, looking for a summer 2027 marketing, strategy or analytics internship.";

const title = "Nicolas Diaz | Marketing & Economics, James Madison University";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | Nicolas Diaz" },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", siteName: "Nicolas Diaz" },
  // Paste the token from Google Search Console here (Settings → Ownership verification → HTML tag).
  verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#e8eaee",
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
        <div aria-hidden className="ambient" />
        <GlassFilter />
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
