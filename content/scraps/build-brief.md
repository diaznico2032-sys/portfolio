# Scraps Portfolio Build Brief

## What you're building

A **Scraps tab inside Nick's existing portfolio site**, plus a project card that links to it. The tab is a visual, scrolling version of the case study, with a button to download the full public PDF.

Scraps is a $24.99 clip-on counter bin for food scraps. It started as a team course plan, and Nick rebuilt its go-to-market and unit economics on 2026 benchmarks. The audience is hiring managers for Summer 2027 internships in brand management, marketing analytics and commercial strategy. They should leave knowing three things: the course numbers broke, here's how they were rebuilt, and here's the creative that follows from it.

**The tab wears Scraps' own branding, not the portfolio's.** Its colors, fonts and motion are scoped to the tab so they never leak into the rest of the site. The portfolio's own navigation stays as it is. The project card on the portfolio's projects list uses the portfolio's normal card style.

## Files in this folder

| File | What it is |
| --- | --- |
| `Scraps-Case-Study-Nick-Diaz.pdf` | The finished public case study (26 pages). **Source of truth for public copy, section order and the intended look.** Also the file behind the download buttons. |
| `case-study-source.md` | The working doc's full text. Contains source tags and internal sections; use it only to look things up, and strip every tag. |
| `chart-data.json` | Every chart number, taken from the financial model. |
| `scraps-img-01-hero.png` | Bin clipped to a butcher-block counter (896 × 1120). Hero, Module 2, Ad 1 end card, email header, project card. |
| `scraps-img-02-scoop.png` | Hands scooping peels, trash can behind (752 × 1344). Ad 1 frames 1–2. |
| `scraps-img-03-sweep.png` | Knife sweeping scraps into the bin. Ad 1 frame 3, Live promo. |
| `scraps-img-04-flip.png` | Basin flipped over a trash can. Ad 1 frame 4, email body. |
| `scraps-img-05-before.png` | Cluttered galley counter. Ad 2 "Before", small-kitchen cut. |
| `scraps-img-06-after.png` | Same counter, clear, bin full. Ad 2 "After". |
| `scraps-logo.png` | Transparent logo: wordmark with a leaf in the "a", bin-and-sprout mark. Never redraw or recolor it. |

If the PDF and `case-study-source.md` differ on wording, the PDF wins (it's newer). If a number differs from `chart-data.json`, stop and flag it to Nick.

## Hard rules

1. **No Mintel data anywhere.** No Mintel figures, names, charts or citations on the page, in alt text, metadata or code comments.
2. **No invented numbers or copy.** Every figure and line comes from the PDF, `case-study-source.md` or `chart-data.json`. If something you need isn't there, leave a visible `[NEEDS NICK]` marker and list it in your handoff.
3. **Strip source tags** ([PLAN], [BENCHMARK], [DERIVED], [ESTIMATE], [DECISION], [PROPOSED]) and decision codes (D5-C, M3A and similar) from visible copy. Keep a small "modeled" or "estimate" note wherever a number is a projection.
4. **Credit line in the tab footer, word for word:** "Started as an 8-person course plan (Fall 2026). The rebuild of its go-to-market and unit economics is independent work. All financials are modeled projections, not operating results. Product images are AI-generated from the team's CAD renders."
5. **Don't publish the original plan's contact block** (742 Evergreen Terrace, (502) 555-0143, Scraps@jmu.edu).
6. **Skip the working doc's internal sections:** "How to read this doc", "Open approvals before handoff" and the build-agent notes.
7. **Number format:** dollars to 2 decimals for per-order figures, whole dollars or $M to 2 decimals for totals, percentages to 1 decimal.
8. **The ads are concept mockups.** Label them that way, never as ads that ran. The Live promo stays generic: "Launch week · 7 PM ET · hosted by a Scraps creator". The brand line "Keep Cooking. Skip the Trip." signs off every ad end card and the email; "A Little Less Clutter. A Lot More Counter." is only Campaign 2's hook.

## Project card (portfolio projects list)

- Title: "Scraps: rebuilding a launch plan that didn't add up"
- Category: "Go-to-market strategy · Unit economics · Brand"
- One-liner: "Audited a team course plan's launch strategy, found its acquisition math was off by 12×, and rebuilt it creator-first with a model, brand system and launch creative."
- Image: `scraps-img-01-hero.png`, alt "Scraps food-scrap bin clipped to a butcher-block counter"
- Links to the Scraps tab. Use the title and one-liner for the tab's page title and meta description.

## Tab structure, in this order (matches the PDF)

1. **Hero:** title, hook line ("A clip-on counter bin that turns food prep into one motion: sweep, flip, done."), the 20-second summary (below), the four metric tiles, "Download the full case study (PDF)" button, hero image.
2. **The rebuild:** original plan → what broke (five cards) → what the rebuild changes (table) → the result (table) → closing line. The story spine; give it the most visual weight after the hero.
3. **01 Positioning:** problem and survey table, competitive set, solution cards, positioning statement, key strategic calls.
4. **02 Brand:** name and logo, one brand line and two campaign hooks, message hierarchy, color swatches, type specimens, art direction, the product image with numbered callouts and parts list, colorway and size.
5. **03 Unit economics:** pricing tables, order-bridge chart, the gate chart, what has to be true, "Where the plan breaks" table, creator sensitivity chart and grid, runway rule, why a $120K test, three-year table, company view, cash chart, operations, "Assumptions I'd still stress-test", "What we'd validate first".
6. **04 Personas:** Maya & Jordan (time-pressed young families) and Priya (small-kitchen renters) as cards; PRIZM codes only as small source tags; the short "after the model" note.
7. **05 Launch creative:** campaigns table, channels table, creator briefs, Ad 1, small-kitchen cut, Ad 2, Live promo, Day-45 email, KPI table, "the gate, in one line" panel.
8. **Footer:** credit line, "Download the full case study (PDF)" button, collapsed sources list with links (copy the links from the PDF's Sources section).

**20-second summary, word for word:**
- **What it is:** an audit and rebuild of an 8-person course plan for Scraps, a $24.99 clip-on counter bin, on 2026 channel benchmarks.
- **What broke:** the plan implied $4.05 to win a customer; the 2026 median for home & garden brands on Meta is $47.93. It also put $195K into a molding line before a single sale was proven.
- **What changed:** creator-led growth on TikTok Shop, with paid ads gated behind two passing months; US contract tooling ($15.5K) and a 3PL warehouse; a $325K raise instead of $1.4M.
- **Modeled outcome:** $277K of revenue in Year 1, $1.41M by Year 3, and $353K of Year-3 marketing profit. Marketing pays for itself from month 7; company cash bottoms out in May 2028.
- **The risk, stated plainly:** it works only if creators deliver about 3.3 sales per sample or better. The target is 5.51; the unscreened benchmark is 0.51.

## Charts (build from `chart-data.json`, never screenshots)

- **Order bridge:** $34.98 collected per website order, down to $13.83 kept, after unit cost, postage, pick and pack, packaging and payment fee.
- **Gate:** cost to win a customer vs. what the customer is worth, per channel, with PASS/FAIL badges. Only screened creators pass.
- **Creator sensitivity curve:** cost per customer vs. sales per sample (0.5–6.0), with dashed lines at the gate (1.22) and the survival line (3.29), and points for Benchmark, Middle and Plan. Caption: "The plan targets 5.51 sales per sample. It survives at 3.29 and breaks even on marketing at 1.22."
- **Post-rate × videos grid:** two small tables (at $25.52 and $14.16 per video), cells shaded by whether they fail, clear 1.22, or clear 3.29. Compute cells as post rate × videos × sales per video ÷ $24.99. Caption: "Survival depends on sales per video, not just post rate: at six videos, clearing 3.29 takes a 54% post rate at $25.52 a video but 97% at $14.16."
- **Cash:** monthly cash in the bank after the $325K raise, 2027–2029, with the 6-month test shaded and the low point labeled ("$62K left, May 2028").

## Look and motion

**Feel: a product launch.** Big product hero, alternating Linen and deep Forest sections, oversized numbers, cinematic reveals as you scroll. Match the PDF's look section by section, then add motion.

**Motion: scroll-driven, sleek, never distracting.**
- Headlines and cards fade and rise in as they enter the viewport.
- Metric tiles and big numbers count up once when they first appear.
- Charts draw in on scroll: bridge bars drop step by step; gate bars grow and the PASS/FAIL badges land last; the sensitivity curve and the cash line trace left to right.
- The rebuild section pins briefly while "What broke" steps through its five cards.
- Respect `prefers-reduced-motion`: everything appears instantly, with no movement.

**Ads: phone mockups that play.** Each ad runs in a phone frame (about 360 × 640 px on desktop, stacked to one column on mobile). Frames auto-advance on the storyboard timing, overlay text appears with each frame, and a replay button restarts it. Playback starts when the phone scrolls into view and pauses when it leaves. Caption and timing notes sit beside each phone. Build every frame in HTML/CSS: the image as a cover-fit background, a soft dark gradient behind the top text, overlay copy as live text.

- **Ad 1, TikTok, 15 s:** 0–2s IMG-02 "The kitchen detour." · 2–6s IMG-02 zoomed toward the trash can, pill "Steps: 13", "Board → trash → board." · 6–10s IMG-03, Turmeric pill "Steps: 0", "Or sweep it right in." · 10–13s IMG-04 "Flip to empty." · 13–15s Linen end card: logo, IMG-01 crop, "Keep Cooking. Skip the Trip.", "$24.99 on TikTok Shop".
- **Small-kitchen cut:** IMG-05 with "Small kitchen. Long trip to the trash.", then Ad 1 frames 2–5.
- **Ad 2, Reels, 12 s:** 0–2s IMG-05 "Before." · 2–5s IMG-06 "After." · 5–9s slow wipe from IMG-05 to IMG-06, "A Little Less Clutter." · 9–12s Linen end card: logo, "A Lot More Counter.", "An organized counter, every meal.", "Keep Cooking. Skip the Trip.", "Shop now".
- **Live promo and Day-45 email:** static mockups, copied exactly from the PDF.

## Design system

| Name | Hex | Use |
| --- | --- | --- |
| Forest | #245430 | Wordmark, headlines, body text |
| Moss | #3C6C48 | Subheads, icons, second data series |
| Linen | #F5F3EC | Page and card background |
| Turmeric | #E3A33B | CTA fill, highlight markers, one data callout per view |

Never set Turmeric text on Linen. Turmeric buttons get bold Forest labels at 18px or larger. One accent per viewport.

| Style | Font | Weight | Size / line height |
| --- | --- | --- | --- |
| H1 | Fraunces | 600 | 48 / 52 px |
| H2 (module titles) | Fraunces | 600 | 32 / 38 px |
| Campaign lines, pull quotes | Fraunces Italic | 400 | 24 / 32 px |
| H3 | Instrument Sans | 600 | 20 / 28 px |
| Body | Instrument Sans | 400 | 16 / 26 px |
| Metric numbers | Instrument Sans | 600 | 40 / 44 px |
| Labels, captions | Instrument Sans | 500, +0.04em | 12 / 16 px |

Both fonts are on Google Fonts. Don't set Fraunces below 20px. Diagrams are thin Forest line work on Linen, with Turmeric only on callout dots; no drop shadows or glossy 3D in the page. Every image needs alt text.

## Done checklist (report each item to Nick)

- [ ] Every number matches the PDF and `chart-data.json` (spot-check the hero tiles, gate chart, sensitivity table and three-year table)
- [ ] Searching the built page and its source files (outside `content/scraps/`) for "Mintel" finds nothing
- [ ] No source tags or decision codes visible anywhere
- [ ] Credit line in the footer, word for word
- [ ] Ads labeled as concept mockups; Live promo reads "Launch week · 7 PM ET · hosted by a Scraps creator"; Ad 1 frame 2 reads "Steps: 13"
- [ ] All six images and the logo in place, each with alt text
- [ ] All charts built from data, labeled, and readable on mobile
- [ ] Only the four brand colors and two fonts inside the tab; Scraps styles don't change any other page
- [ ] Works at 375px wide; phone frames stack to one column
- [ ] Both PDF buttons open the right file
- [ ] Ads play, pause off-screen and replay; reduced-motion users see static frames
- [ ] The project card appears on the projects list and links to the tab
- [ ] Any `[NEEDS NICK]` markers are listed in the handoff
