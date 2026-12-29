import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1"],
  // The signings project's old URL used a retired name. Keep old links and search results working.
  async redirects() {
    return [
      { source: "/work/beam", destination: "/work/signing-brand-impact", permanent: true },
      { source: "/work/beam/:path*", destination: "/work/signing-brand-impact/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      // The resume carries a phone number: let people download it, but keep it out of search indexes.
      { source: "/:file*.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // The signings file is large and only changes when the model is re-run; let browsers cache it for a day.
      { source: "/data/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
};

// Production builds replace their output. Keep the running dev server's chunks separate.
export default function config(phase: string): NextConfig {
  return {
    ...nextConfig,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  };
}
