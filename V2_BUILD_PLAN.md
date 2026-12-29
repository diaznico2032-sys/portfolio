# V2 build plan

Built from `AUDIT_REPORT.md` and Nick's answers on 2026-12-28. Nothing in this plan has been built yet.

## Locked decisions

| Question | Decision |
|---|---|
| Intro | **Killed.** Everything renders at first paint. No typing, no scroll lock, no delayed nav. |
| Direction | **B, "Daylight Chrome"** (tokens in AUDIT_REPORT §3). Light tiered surfaces, one dark Work band, cobalt `#2F45FF` as the only accent. |
| Name | **Nicolas Diaz** everywhere on screen. "Diaz-Bedregal" stays only where it's already a document or needs to match one (see Name rules). |
| Order | **Marketing first.** On Running → Scraps → NarrateIQ → BEAM → World Cup → $DIS. **ReelForge removed.** |
| Card colour | Neutral surfaces. Each project's colour becomes a **2 px edge plus its chart/series colour**, never a fill. |
| Readers | **Real pages at `/work/<slug>`, no drawer.** (Nick said "you pick", reasons below.) |
| Imagery | AI renders are fine. Higgsfield MCP is available; generate only with Nick's OK per batch, since it spends credits. |
| Hosting | Stay on `nickdiaz.vercel.app`. No custom domain. |

### Why real pages instead of drawers
1. **Google currently indexes zero pages.** Drawer content loads only on click, so search engines see one thin URL. Six server-rendered pages with their own titles and descriptions give Google something to index.
2. **Recruiters forward links.** "Look at his Scraps plan" should be a URL, not "open the site and click the third card."
3. **The bespoke layouts need full width.** The 780 px drawer is what squeezed the charts and the deck.
4. **Less code.** The drawer, glass frame, focus trap, scroll lock and lazy case map all go away.
5. **It still feels connected.** This Next.js version supports React `<ViewTransition>` with no config (`node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`), so the card can morph into the page header on click.

### Name rules
- **Nicolas Diaz:** H1, nav wordmark, page titles, OG images, footer, JSON-LD `name`.
- **Keep Diaz-Bedregal in:** JSON-LD `alternateName` (so searches for the name on your resume and LinkedIn slug `nickdiazbedregal` still find the site), the resume PDF and its filename, and the On Running deck/PDF (finished documents, left as they are).
- Nothing on the site legally requires the full name.

---

## Phase 0: Checkpoint and cleanup (needs Nick's OK to commit)
- Commit and tag the current state as `v5-final` before anything changes.
- Delete the orphaned code: `src/components/scraps/*` (12 files, no route), the empty `src/app/scraps/`, and root `index.html`, `index_clean_backup.html`, `index_cyber_backup.html`.
- Keep `public/scraps/scraps-img-0*.png`. They're the existing Scraps renders and will be used on the Scraps page, converted to webp.
- Remove ReelForge: `content.ts` entries, `ReelForgeCase.tsx`, the art entry, and the `ProjectId` union member.
- Rewrite `DESIGN.md` to Direction B so future sessions don't follow the stale Clash/Satoshi/Lenis spec.

## Phase 1: Tokens, type, nav
- Replace the Apple-derived tokens in `globals.css` with the Direction B set: `--bg-0 #EEF0F3`, `--bg-1 #FFFFFF`, `--bg-2 #F6F7F9`, `--bg-inv #0C0D10`, `--text-1/2/3`, `--accent #2F45FF`, borders, the e1–e4 elevation ladder, radii 8 / 14 / 20 / full, plus a 4 px spacing scale.
- Fonts: **Switzer** (Fontshare, free commercial licence) through `next/font/local` with woff2 files in `src/fonts/`, and **JetBrains Mono** through `next/font/google`. Drop Inter, Figtree and Plex.
- Motion tokens: `--ease-ui: cubic-bezier(0.32, 0.72, 0, 1)` at 320 ms. One spring at `stiffness 300, damping 35` (critically damped, no overshoot), which fixes the overshooting stats.
- Nav: a CSS-only glass bar. Transparent at the top, frosted after 8 px of scroll, tone flips only over the dark Work band.
  - Detection: a single IntersectionObserver.
  - Delete `liquid-glass.tsx`, the rAF drift and the per-frame scroll measuring.
  - Items: Nicolas Diaz · Work · About · Resume · Email.

## Phase 2: Homepage
- **Hero, all at t=0:** H1 "Nicolas Diaz", the positioning line (AUDIT §5 #2, reworded for the new order), and two buttons: Resume and Email. A one-line proof row is optional (e.g. "4,965 transfers graded · 104-match forecast test · $1.41M modeled Scraps plan").
- **Work band** (`--bg-inv`, the only dark section):
  - Six projects in the new order.
  - Keep the collapsing-row idea, rebuilt:
    - Neutral `#16171B` surfaces with a 2 px project-colour top edge.
    - Text and art in separate grid columns, which fixes the overlap bugs.
    - Open on click, or hover with a 150 ms delay. No `pointermove` flipping.
    - Animate with `transform`/`clip-path` instead of `width`.
  - Below 768 px, the rows stack as they do now (mobile was the best layout in the audit).
  - Each card links to `/work/<slug>`.
- **About, inline instead of a drawer:** portrait, three roles with one concrete number each, and one line of interests.
- **Footer:** "Nicolas Diaz · JMU '28 · B.B.A. Marketing, B.S. Economics", email, LinkedIn, GitHub, "Updated <month year>". No ⌘K hint.
- Image loading: first card image `priority`, the rest lazy, and `sizes` set to the real rendered width.

## Phase 3: Routes and SEO plumbing
- `src/app/work/[slug]/page.tsx` with `generateStaticParams` over the six slugs: `on-running`, `scraps`, `narrateiq`, `beam`, `world-cup`, `dis`.
- Each page gets its own `generateMetadata`, canonical URL and OG image (rebuilt with Switzer loaded through `ImageResponse` fonts).
- The sitemap lists `/` plus all six pages, with fixed lastmod dates instead of `new Date()`.
- `<ViewTransition name={`project-${slug}`}>` on the card header and the page header for the morph. Directional slide on back navigation.
- Delete `Drawer.tsx`, `GlassFrame.tsx`, `useGlassCards.ts`, the `CASES`/`LIVE` maps in `SiteShell`, and the `.glass-viewer*` CSS.
- Keep the existing live widgets and embed them in their pages.
- Decision needed: keep or cut the ⌘K palette (see open questions). If kept, its entries point to routes.
- Add `verification.google` in metadata. Nick pastes the token from Search Console.

## Phase 4: Bespoke project pages (in display order)
1. **On Running, "theater mode":** dark page, the slides at full width, thumbnail rail, arrow keys scoped to the viewer, PDF button. One intro line in Nick's voice, taken from slide 1.
2. **Scraps, "redline memo":**
   - Course-plan vs revision as a two-column redline (struck course figures, revised figures).
   - The channel-gate widget as "The test that decides it."
   - Personas, then brand palette and renders.
   - Team credit at the top, full case-study PDF as the main button.
3. **NarrateIQ, "the report is the page":** the sample report large on the left, with a sticky 5-stage pipeline rail on the right that tracks scroll, and pins on the report where Python recomputed or gated a number. The source-toggle widget sits below. Pricing goes in one line.
4. **BEAM, "search is the hero":**
   - The signing lookup leads, with the percentile strip vs fee peers.
   - A v1 (D+) → v2 before/after from `AUDIT.md` §1.
   - One placebo diagram, and supported vs not-supported findings in two columns.
   - Title: "Signing Brand Impact (formerly BEAM)."
5. **World Cup, "match centre":** the 104-match dot grid as navigation, match detail (pre-match odds vs result, your sim), Brier and calibration panel, and a short "Misses" list. State plainly that the blend matched Poisson.
6. **$DIS, "notebook":** equation and coefficient table first, then the actual-vs-fitted chart with sliders. The levels-regression critique sits next to the R², not at the end.

## Phase 5: Copy and facts
- Apply the AUDIT §5 rewrites (#2–#25, minus the ReelForge rows).
- Fix the World Cup simulation-count claim, BEAM "tops all", the $DIS card stat (lead with −$25.87 per yield point), and label NarrateIQ's tests "337 passing (Nov 2026)".
- No em dashes, no letter-spaced eyebrow on every block, no tool-chip rows.

## Phase 6: Imagery (Higgsfield, per-batch OK)
- Candidates:
  - Clean product-in-kitchen renders for the Scraps page header.
  - Six consistent page-header plates, if the real artifacts don't fill a 1200×630 OG frame well.
- Rule: real outputs (report, dashboard, charts, deck) always come first. AI images only frame them and are captioned "AI render".

## Phase 7: QA gate (before asking to deploy)
- Run `npm run typecheck`, `npm run lint` and `npm run build`. All must be clean.
- CDP screenshot script (`scratchpad/shoot.mjs`) at 1440×900, 1280×720, 768×1024 and 390×844, plus every `/work/*` page.
- Targets:
  - LCP under 1.5 s, CLS 0, no console errors.
  - Nothing overlaps at any of the four widths.
  - Stats never show a value above their true number.
- Keyboard pass: skip link, visible focus, every chart point reachable. Reduced-motion pass. Contrast check on all text tokens.
- Re-run the impeccable detector on `src/`.

## Phase 8: Ship (needs Nick's OK)
- Push to the Vercel production branch.
- Nick, in Search Console: verify the site, submit `sitemap.xml`, and request indexing for `/` and the six pages.
- Add the site link to the LinkedIn Featured section and the GitHub profile README. Inbound links matter more than any tag.

---

## Open questions (small)
1. Can I make the Phase 0 checkpoint commit and tag?
2. Keep the ⌘K command palette (repointed to the new pages), or cut it? My default: **cut it**. Recruiters won't use it, and it's about 230 lines.
3. Higgsfield: generate the Scraps header renders now, or reuse the six existing Scraps renders first? My default: **reuse first.**
