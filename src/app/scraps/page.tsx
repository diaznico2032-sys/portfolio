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

const TITLE = "Scraps: my COB 300 business plan, continued";
const DESCRIPTION =
  "Scraps started as my COB 300 team's business plan (JMU, Fall 2026). I kept going on my own: revised the plan, rebuilt its financial model on 2026 benchmarks, and wrote a 0-to-1 go-to-market strategy with a brand system and launch creative. Every figure is a modeled projection.";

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
