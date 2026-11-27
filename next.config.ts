import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      // The resume carries a phone number: let people download it, but keep it out of search indexes.
      { source: "/:file*.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // The signings file is large and only changes when the model is re-run; let browsers cache it for a day.
      { source: "/data/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
};

export default nextConfig;
