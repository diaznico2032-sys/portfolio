# Nick Diaz: portfolio

Next.js 16 · React 19 · Tailwind 4 · Framer Motion. Typed introduction, project cards, glass navigation, and on-demand project viewers.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint
```

## Updating content

Homepage copy, numbers, and links live in **`src/lib/content.ts`**. About copy lives in `src/lib/about.ts`,
and command-menu answers in `src/lib/answers.ts`, so those sections load only when opened.
The content header lists the sources for project numbers.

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
- Navigation and project cards follow the typed introduction; scrolling unlocks when their entrance finishes.
- Case studies, charts, the signing lookup and the ⌘K palette load on demand.
- Navigation uses one refraction pass; moving highlights and the selector use transforms.
