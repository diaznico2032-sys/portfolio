import type { Metadata } from "next";
import Brand from "@/components/scraps/Brand";
import Creative from "@/components/scraps/Creative";
import Economics from "@/components/scraps/Economics";
import Footer from "@/components/scraps/Footer";
import Hero from "@/components/scraps/Hero";
import Personas from "@/components/scraps/Personas";
import Positioning from "@/components/scraps/Positioning";
import Rebuild from "@/components/scraps/Rebuild";
import { ScrapsMotion } from "@/components/scraps/motion";

const TITLE = "Scraps: rebuilding a launch plan that didn't add up";
const DESCRIPTION =
  "Audited a team course plan's launch strategy, found its acquisition math was off by 12×, and rebuilt it creator-first with a model, brand system and launch creative.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/scraps" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    images: [{ url: "/scraps/scraps-img-01-hero.png", width: 896, height: 1120, alt: "Scraps food-scrap bin clipped to a butcher-block counter" }],
  },
};

export default function ScrapsPage() {
  return (
    <main>
      <ScrapsMotion />
      <Hero />
      <Rebuild />
      <Positioning />
      <Brand />
      <Economics />
      <Personas />
      <Creative />
      <Footer />
    </main>
  );
}
