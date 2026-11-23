"use client";

import { Suspense, useEffect } from "react";
import Hero from "@/components/Hero";
import { armHydrationGate, lazyHydrate } from "@/lib/lazyHydrate";
import { useBriefMode } from "@/lib/useBriefMode";

// Everything below the hero hydrates on demand (see lib/lazyHydrate.ts). The server still renders all of it.
const BentoGrid = lazyHydrate(() => import("@/components/BentoGrid"));
const StorySection = lazyHydrate(() => import("@/components/StorySection"));
const LookingForSection = lazyHydrate(() => import("@/components/LookingForSection"));
const ExecutiveBrief = lazyHydrate(() => import("@/components/ExecutiveBrief"));

const Placeholder = () => <div className="min-h-[60vh]" aria-hidden />;

// Created once, at module level, so a re-render of PageBody hands React the *same* element objects. A dehydrated
// lazy boundary that receives new elements would be client-rendered from scratch (blank flash, lost scroll position).
const below = (
  <Suspense fallback={<Placeholder />}>
    <BentoGrid />
    <StorySection />
    <LookingForSection />
  </Suspense>
);
const brief = (
  <Suspense fallback={<Placeholder />}>
    <ExecutiveBrief />
  </Suspense>
);

/** Swaps between the full portfolio and the 60-second brief (driven by `/#brief`). */
export default function PageBody() {
  const [isBrief] = useBriefMode();

  useEffect(() => {
    armHydrationGate();
  }, []);

  if (isBrief) {
    return (
      <div key="brief" className="fade-in">
        {brief}
      </div>
    );
  }

  return (
    <div key="full">
      <Hero />
      {below}
    </div>
  );
}
