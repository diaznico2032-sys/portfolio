import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteUrl";

export default function robots(): MetadataRoute.Robots {
  return {
    // Keep the resume (it carries a phone number) out of search results.
    rules: { userAgent: "*", allow: "/", disallow: ["/Nicolas-Diaz-Bedregal-Resume.pdf"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
