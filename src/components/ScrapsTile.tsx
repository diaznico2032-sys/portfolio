"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import BentoTile from "@/components/BentoTile";

/** Project card for the Scraps case study. Unlike the other tiles it opens its own page, not a dialog. */
export default function ScrapsTile() {
  const router = useRouter();

  return (
    <BentoTile
      kicker="Go-to-market strategy · Unit economics · Brand"
      title="Scraps: rebuilding a launch plan that didn't add up"
      description="Audited a team course plan's launch strategy, found its acquisition math was off by 12×, and rebuilt it creator-first with a model, brand system and launch creative."
      onOpen={() => router.push("/scraps")}
      bodyClassName="pt-4"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <Image
          src="/scraps/scraps-img-01-hero.png"
          alt="Scraps food-scrap bin clipped to a butcher-block counter"
          width={896}
          height={1120}
          sizes="(max-width: 640px) 90vw, 220px"
          className="h-44 w-full rounded-xl border border-hairline object-cover sm:h-40 sm:w-52 sm:shrink-0"
        />
        <Link
          href="/scraps"
          className="inline-flex h-9 w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-gold/30 bg-gold/10 px-4 text-[13px] text-gold transition-colors hover:bg-gold/20"
        >
          Read the case study <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </BentoTile>
  );
}
