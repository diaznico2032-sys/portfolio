// Canonical origin for metadata, the sitemap and link previews.
// On Vercel this resolves to the production domain automatically; set NEXT_PUBLIC_SITE_URL to use a custom domain.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
