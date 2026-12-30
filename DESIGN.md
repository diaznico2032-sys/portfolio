# Design: v3 "Silver Layered"

> **Superseded where they differ by [STYLE_GUIDE.md](STYLE_GUIDE.md) (v4 "Silver Glass", 2026-12-29):** Geist + Geist Mono, liquid glass on the nav, popovers and chips over art, no project edge stripes, snappy 120-280ms motion. This file is kept for the history of v3.

Chosen by Nick on 2026-12-29 (direction B of the visual overhaul, branch `feat/visual-overhaul`). It evolves v2 "Daylight Chrome". Tokens live in `src/app/globals.css`.

Target: sleek, smooth, modern, futuristic, classy, tapped-in (precision hardware and software craft). Banned: editorial/magazine serif, sterile lab dashboards, sporty type, generic SaaS card grids, neon cyberpunk, purple gradients, floating pills and glows.

## Four tiers, one light source
| Tier | Recipe | Use |
|---|---|---|
| L0 canvas | `#E8EAEE` + `.ambient` (fixed: white light from above, 6% cobalt haze, 4.5% grain; fades in once, never animates after) | The page. Also what the glass blurs. |
| L1 well | `@utility well`: `#DFE2E7`, `inset 0 1px 2px` + inset hairline | Recessed: spec plates, slider trays, the struck "course plan" column, thumbnail tray, search fields |
| L2 card | `@utility card`: `#FCFCFD`, 1px hairline + top highlight + contact and ambient shadows (`--elev-card`) | Panels, tables, lists. `card-edge` adds the project's 2px top edge (`--edge`). |
| L3 glass | `@utility glass`, `.nav-bar::before`: `rgb(250 251 252/.62)`, `blur(16px) saturate(180%)`, hairline + double inner highlight | The nav and popovers only |

The dark band (`.surface-dark` + `.band-dark`) re-maps every token: `#0C0D10` base with a soft top wash, cards `#15161A`, wells `#0F1013`. It's used for the Work rail and the On Running theater.

Text on light: `#0B0C0F` 16.2:1 · `#454952` 7.5:1 · `#5F646E` 4.9:1 (4.6:1 on a well). On dark: `#F4F5F7` / `#A6A9B2` / `#8A8E99`. All AA.

## One accent
Cobalt `#2F45FF` on light (5.1:1), `#9AA6FF` on dark. It's for links, focus, the active indicator, and one data series, nothing else.
Project colors are a 2px edge and that project's chart series. Never a card fill.

## Shape
- Radius math: inner = outer − padding. Card 24 (p-2 mount → 16 photo; p-3 → 12), panel/tray 20 (p-2 → 12 thumbnails), wells inside cards 16, controls 10, pills full.
- Hover depth: `@utility lift` (a deeper shadow on `::after`, only its opacity moves; −2px rise; `scale(.985)` on press).
- Press: `@utility press`, `scale(.97)` at 140ms.

## Type
Switzer (variable, `src/fonts/`) for everything. JetBrains Mono for numbers, data labels and code; `tabular-nums` site-wide.
Display weight is 600 with tracking no tighter than −0.04em; h1 is capped at 96px. Instrument labels (`PanelLabel`) are 12.5px medium, sentence case. No letter-spaced uppercase eyebrows.

## Motion
- Curves: `--ease-out: cubic-bezier(0.23,1,0.32,1)` (entering, responding), `--ease-drawer: cubic-bezier(0.32,0.72,0,1)` (on-screen travel: rail, title morph), `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`.
- Durations: press 140ms, hover 160–220ms, popovers 180ms in / 140ms out, rail 460ms (90ms hover intent), page changes 140ms out / 240ms in.
- Springs (`src/lib/utils.ts`):
  - `indicator` `{duration .35, bounce 0}` for shared-layout pills and rings.
  - `spring` (300/35, critically damped) for numbers; a number never overshoots its true value.
  - `follow` (400/40) for pointer-following values.
- Animate transform, opacity and clip-path only. Bars grow with `scaleX`/`scaleY` from their final layout. The only height animation is the lookup row accordion, a 220ms tween.
- Direct manipulation is 1:1. The Disney modeled line and crosshair follow the input without a spring.
- Per-frame pointer and scroll work uses motion values (rail sheen, hero parallax, NarrateIQ pipeline fill), never React state. Sheen and parallax run only on `(hover: hover) and (pointer: fine)`.
- No intro gate. Everything is readable at t=0. Everything respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` plus CSS fallbacks).

## Pages
- `/`:
  - Hero: name, intro, resume and email, and a layered stack of three real artifacts with pointer parallax.
  - Work band with the rail and sheen.
  - About, with the portrait mounted in a card and the experience list as a card.
  - Footer.
- `/work/<slug>`: a shared header (title morph, recessed spec plate), then one shell per project:
  - On Running: a theater with a spotlight stage, directional slide changes, and a recessed tray with a sliding ring.
  - Scraps: a redline in two layers (course plan recessed and struck, revision raised).
  - NarrateIQ: the report as a physical sheet, with a sticky pipeline rail that fills as you read.
  - Signing Brand Impact: a floating search console with a recessed field and glass results.
  - Disney: a notebook with one continuous cell rail; the chart cell is the hero, with a recessed slider tray.
