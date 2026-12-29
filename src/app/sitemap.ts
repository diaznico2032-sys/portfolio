import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";
import { SITE_URL } from "@/lib/siteUrl";

// Bump when the content changes, so search engines see a real date instead of every build's.
const UPDATED = new Date("2026-12-29");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: UPDATED, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({ url: `${SITE_URL}/work/${p.slug}`, lastModified: UPDATED, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
