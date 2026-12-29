# Nicolas Diaz: portfolio

Next.js 16 · React 19 · Tailwind 4. A one-page home (hero, Work rail, About) plus one page per project at `/work/<slug>`.
Design system: `DESIGN.md`. Audit and plan behind v2: `AUDIT_REPORT.md`, `V2_BUILD_PLAN.md`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint
```

## Updating content

Copy, project facts, experience and links live in **`src/lib/content.ts`**. Its header lists the source for every number.
Each project page's body is in `src/components/work/pages/`.

| To change | Edit |
|---|---|
| Resume | Replace `public/Nicolas-Diaz-Bedregal-Resume.pdf` (the buttons appear only when the file exists) |
| Links / email | `site` in `content.ts` |
| Project order, card text, stat, colour | `projects` in `content.ts` |
| Signing Brand Impact data | Re-run the export from the BEAM project to `public/data/signings.json` |
| On Running slides | `public/case-studies/on-running/slide-1…6.webp` |
| "Updated" date | `site.updated` in `content.ts` and `UPDATED` in `src/app/sitemap.ts` |

## Deploying (Vercel)

1. Push to the production branch; Vercel builds it. The canonical URL comes from Vercel automatically.
2. Google Search Console: add the site, copy the HTML-tag token, and set it as `NEXT_PUBLIC_GOOGLE_VERIFICATION` in Vercel. Then submit `/sitemap.xml`.
3. Analytics is `@vercel/analytics` (cookieless). To remove it, delete `<Analytics />` in `src/app/layout.tsx`.

The resume PDF is served with `noindex` and disallowed in `robots.txt`, but anyone with the link can still open it.

## How it stays fast

- No intro gate: the name, positioning and contact buttons paint on the first frame, and every page is static HTML.
- The Work rail opens cards with transform and clip-path only, so nothing reflows while it animates.
- The nav's glass is CSS (`backdrop-filter`); its scroll and dark-section state come from a scroll listener and one IntersectionObserver.
- Page changes use React `<ViewTransition>`; project titles morph from their card into the page header.
