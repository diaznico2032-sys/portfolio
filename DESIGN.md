# Design: v2 "Daylight Chrome"

Chosen by Nick on 2026-12-28 (see `AUDIT_REPORT.md` §3 and `V2_BUILD_PLAN.md`). Tokens live in `src/app/globals.css`.

Target: sleek, smooth, modern, futuristic, classy. Banned: editorial/magazine serif, sterile lab dashboards, sporty jersey type, generic SaaS card grids, neon cyberpunk, purple gradients.

## Surfaces
| Token | Value | Use |
|---|---|---|
| `--color-canvas` (bg-0) | `#EEF0F3` | The page. Darker than surfaces so white lifts. |
| white (bg-1) | `#FFFFFF` | Panels, tables, cards on the light page |
| `--well` (bg-2) | `#F6F7F9` | Insets, code, notes |
| `--color-inv` | `#0C0D10` | The one dark band (Work) and the On Running theater |
| `--color-inv-2` | `#16171B` | Cards on the dark band |

Text: `#0C0D10` / `#454852` / `#646873` on light. On `.surface-dark`: `#F4F5F7` / `#A6A9B2` / `#8A8E99`. All AA.

## One accent
Cobalt `#2F45FF` on light, `#9AA6FF` on dark. Links, focus, one data series. Nothing else.
Project colours are a 2 px edge and that project's chart series. Never a card fill.

## Elevation and shape
- Shadows: `--shadow-e1` … `--shadow-e4`. One light source; don't invent new ones.
- Radii: 8 (controls, thumbnails) · 14 (images, tables, notes) · 20 (panels, cards) · full (pills).
- Borders: `ring-1 ring-line` (rgb 12 13 16 / 8%).

## Type
Switzer (variable, `src/fonts/`) for everything. JetBrains Mono for numbers, labels and code.
Display at 600 with −0.04 to −0.05em tracking. No letter-spaced uppercase eyebrows. Labels are small mono, sentence case.

## Glass
Only the nav. Clear at the top; after 8 px of scroll: `rgb(255 255 255/.66)`, `blur(20px) saturate(160%)`, hairline border, inner top highlight. Dark variant over `[data-nav-dark]` sections. CSS only, no per-frame JS.

## Motion
- `--ease-ui: cubic-bezier(0.32, 0.72, 0, 1)`; UI 200–320 ms, layout 560 ms.
- Springs: stiffness 300, damping 35 (critically damped). A number must never show a value past its true one.
- Animate transform, opacity and clip-path only. The Work rail opens with transform + clip-path.
- Page changes: React `<ViewTransition>`; project titles morph from the Work card into the page header.
- No intro gate. Everything is visible and scrollable at first paint. Everything respects `prefers-reduced-motion`.

## Pages
- `/`: hero (name, line, resume/email, three facts), Work band, About, footer.
- `/work/<slug>`: one layout per project, shaped like the artifact (deck theater, redline memo, annotated report, search-first tool, match centre, notebook).
