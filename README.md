# Nick Diaz: portfolio

Next.js 16 · React 19 · Tailwind 4 · Framer Motion. Dark theme, reactive ASCII canvas, hash-routed case studies.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint
```

## Updating content

Everything on the page comes from **`src/lib/content.ts`**: copy, numbers, links, the ⌘K answers. The header comment
lists where each number comes from. Update it there and nowhere else.

| To change | Edit |
|---|---|
| Resume | Replace `public/Nicolas-Diaz-Bedregal-Resume.pdf` (the button appears only when the file exists) |
| Links / email | `site` in `content.ts` |
| Signing Brand Impact data | Re-run the export from the BEAM project to `public/data/signings.json` |
| NarrateIQ screenshots | `public/work/niq-*.webp` |

## Deploying (Vercel)

1. Push this folder to a GitHub repo and import it at vercel.com/new (no settings needed), or run `npx vercel`.
2. The canonical URL is picked up from Vercel automatically. For a custom domain, set `NEXT_PUBLIC_SITE_URL`.
3. Analytics is `@vercel/analytics` (cookieless). To remove it, delete `<Analytics />` in `src/app/layout.tsx`.

The resume PDF is served with `noindex` and disallowed in `robots.txt`, but anyone with the link can still open it.

## How it stays fast

- The hero entrance is pure CSS, so the headline paints on the first frame.
- Sections below the hero hydrate on first scroll, tap, key press or deep link, or after eight idle seconds (`src/lib/lazyHydrate.ts`).
- Case studies, charts, the signing lookup and the ⌘K palette load on demand.
- The canvas starts after first paint, samples its own frame rate and steps down quality on slow devices.
