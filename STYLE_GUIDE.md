# STYLE_GUIDE.md: "Silver Glass" contract (v4, supersedes DESIGN.md v3 where they differ)

Design read: brand portfolio for recruiters. Light silver page with one graphite band, matte layers, liquid glass only where it floats over something real. Anchors: vercel.com (section spacing, hairlines, Geist), emilkowal.ski (quiet, narrow measure, motion as the detail). Copy and facts are frozen; this file governs only how things look and move.

## 1. Surfaces (no `#FFFFFF` or `#000000` anywhere, including text-on-ink: use `#FCFCFD` / `#0B0C0F`)
| Tier | Light (page) | Dark band (`.surface-dark`) | Use |
|---|---|---|---|
| L0 canvas | `#E8EAEE` + fixed `.ambient` | `#0C0D10` + top wash | Page, band |
| L1 well | `#DFE2E7` | `#08090B` | Recessed: spec plates, trays, inputs, art wells |
| L2 card | `#F8F9FA` | `#15161A` | Panels, lists, rail cards, next-project card |
| L3 raised | `#FCFCFD` | `#1E2025` | Menus, glass fallback, solid controls on L2 |
- Hairlines: `--line` light `rgb(12 13 16/.08)`, `--line-2` `/.14`; dark `rgb(255 255 255/.08)` / `/.14`. One hairline per surface. Never a border plus a ring plus a stripe.
- Shadows, two layers, tinted to ink (`rgb(12 13 16)`), never pure black on light. The recipe is ring, highlight, contact, ambient:
  - Light: `0 0 0 1px var(--line), inset 0 1px 0 rgb(252 252 253/.9), 0 1px 2px rgb(12 13 16/.05), 0 12px 32px -14px rgb(12 13 16/.16)`.
  - Dark: `0 0 0 1px var(--line), inset 0 1px 0 rgb(255 255 255/.06), 0 1px 1px rgb(0 0 0/.5), 0 16px 40px -16px rgb(0 0 0/.65)`.
- Hover lift = a deeper shadow pre-built on `::after`, only its `opacity` moves, plus `translateY(-2px)`.

## 2. Liquid glass (adapted from Nick's 21st.dev `liquid-glass.tsx`)
Allowed on: nav, popovers/tooltips, the reader's sticky toolbar, and glass chips over project art. Nowhere else.
Anatomy: four absolutely positioned layers, `border-radius: inherit`, content on top (`z-30`):
1. **Refraction**: `backdrop-filter: blur(B) saturate(160%)` + `filter: url(#glass-distortion)` (the paste's SVG filter: turbulence `0.001 0.005`, seed 17, specular light, displacement `scale 200`). Mount `<GlassFilter/>` once in the root layout.
2. **Tint**: `background: T`.
3. **Rim**: `inset 2px 2px 1px 0 rgb(255 255 255/.5), inset -1px -1px 1px 1px rgb(255 255 255/.5)` (chips on the dark band: alphas `.16` / `.10`; the nav keeps `.5` everywhere).
4. **Outer**: nav `0 6px 6px rgb(12 13 16/.2), 0 0 20px rgb(12 13 16/.1)` (the paste's exact recipe, ink instead of pure black); chips and popovers `.12` / `.08`.

| Context | B (blur) | T light | T dark band |
|---|---|---|---|
| Nav (the component exactly, as Nick asked) | 3px (6px on touch, which has no distortion) | `rgb(255 255 255/.25)` | same |
| Toolbar, popover (no distortion) | 20px | `rgb(246 247 249/.55)` | `rgb(21 22 26/.55)` |
| Chip over art (refraction should read) | 4px | `rgb(246 247 249/.78)` | `rgb(21 22 26/.72)` |
- Dropped from the paste: `transition-all 700ms`, the `cubic-bezier(.175,.885,.32,2.2)` overshoot, hover that animates padding/radius, the looping background.
- Fallbacks: distortion only on `(hover:hover) and (pointer:fine)`. Under `prefers-reduced-transparency` the glass becomes a solid L3 tier. Any browser that renders the distortion wrong gets blur + tint + rim only. If the nav drops frames on scroll, the nav loses layer 1's `filter` first.
- Nav state: the glass is always on, and it's the same glass over the light page and the dark band. Only the text tone flips over `[data-nav-dark]` (IntersectionObserver, no scroll listener). Never transition `background`, `backdrop-filter` or `box-shadow`, and never animate `opacity` on an *ancestor* of a backdrop layer.
- Nav: 56px tall, pill radius, one line at every width, links 14px/500, ≥44px hit area, max 4 items + Resume.
- Chips: 28px tall, pill radius, label 12px Geist Mono 500, text ≥4.5:1 on its tint. Max one per art, holding an existing content field only (never a new stat). A second "Open" chip may appear on hover.

## 3. Type: Geist + Geist Mono (`next/font/google`), `font-variant-numeric: tabular-nums` on `html`
| Role | Size | Line height | Tracking | Weight |
|---|---|---|---|---|
| Display h1 | `clamp(48px, 7.2vw, 88px)` | 0.95 | -0.04em (floor) | 600 |
| Reader h1 | `clamp(40px, 6vw, 80px)` | 0.96 | -0.04em | 600 |
| h2 section | `clamp(32px, 4vw, 44px)` | 1.0 | -0.035em | 600 |
| h3 card title | `clamp(30px, 3.4vw, 48px)` | 1.0 | -0.035em | 600 |
| Lead | 18px → 20px at ≥640 | 1.55 | -0.01em | 400 |
| Body | 16px | 1.6 (1.65 on dark) | 0 | 400 |
| Small / UI | 14px | 1.45 | 0 | 500 |
| Label / number (Mono) | 12px | 1.4 | 0 | 500 |
- Measure: body ≤65ch, lead ≤56ch, card line ≤46ch. `text-wrap: balance` on h1–h3, `pretty` on p.
- Mono is for numbers, data labels and code only. No uppercase letter-spaced eyebrows. Labels are sentence case.

## 4. Space, container, radius
- Scale (px): 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128. Nothing off-scale.
- Sections: 96px vertical on desktop, 64px on mobile. Hero content starts ≤128px from the top (that clears the fixed nav).
- `.site-wrap`: `min(100% - 2×gutter, 1200px)`, gutters 16 / 24 / 40 at `<640 / ≥640 / ≥1024`. Prose blocks inside may narrow to 680px.
- Radius: card 24 · panel/tray 20 · well inside card 16 · control 10 · thumb 8 · pill full. **Nested: inner = outer − padding** (card 24 with p-12 gives art 12; card 24 with p-8 gives photo 16; tray 20 with p-8 gives thumb 12). Never nest a card in a card.
- z-index: ambient -1 · content 0 · sticky toolbar 30 · nav 40 · popover 50 · toast 60 · skip link 70.

## 5. Color: one accent
- Cobalt `#2F45FF` on light (5.1:1), `#9AA6FF` on the band (7.8:1). Used for links, the focus ring (2px, 3px offset), the active indicator and a chart's primary series. Nothing else.
- Project color lives in project images, and in that project's own reader charts as a secondary series. The 2px `--edge` stripes and `card-edge` are retired.
- Text, light: `#0B0C0F` / `#454952` / `#5F646E`. Text, dark: `#F4F5F7` / `#A6A9B2` / `#8A8E99`. All AA.
- **Hard bans:** badges, tags and status pills (glass chips over art are the only exception) · glows, colored outer shadows, accent box-shadows other than the focus ring · side/top stripe borders, a second border on any surface, gradient text · looping or infinite motion of any kind · decorative dots, `01 / 02` numbering, em-dashes in new UI strings.

## 6. Motion: snappy precision
- Curves: `--ease-out: cubic-bezier(0.23,1,0.32,1)` (entering, responding) · `--ease-drawer: cubic-bezier(0.32,0.72,0,1)` (on-screen travel) · `--ease-in-out: cubic-bezier(0.77,0,0.175,1)` (morphs only) · `--ease-rail`: a critically damped spring (ω 14) as CSS `linear()` over 480ms (long travel only: it starts from rest, so a large move never jumps a frame). Never `ease-in`, never overshoot.
- Durations (ms): press 120 (`scale(.97)`) · hover 150 · tooltip/popover 150 in / 120 out · chip reveal 180 · nav glass 160 · rail 480 `--ease-rail` (90% there by ~280; 80ms hover intent; the art is revealed by the clip and never fades; text out 150 / in 240 after 100; closed-tab label out 100 / in 180 after 200) · title morph 240 · page change 120 out / 200 in · accordion height: zero-bounce spring, visual duration 320, detail fades in 200 after 60 and out 120 (the one height exemption).
- Springs, zero bounce: `indicator {duration:.25,bounce:0}` · numbers 400/40, critically damped, so a number never overshoots · pointer `follow` 400/40.
- Animate `transform`, `opacity` and `clip-path` only. Small controls may also transition `color`/`background-color` (≤150ms). Banned: `width`, `height`, `top`, `left`, `padding`, `radius`, `filter`, `backdrop-filter`, `box-shadow`, `transition: all`. Bars grow by `scaleX/scaleY`. Focus rings use `outline`, not an animated shadow.
- Per-frame work (hero parallax, rail sheen) goes through motion values only. No per-frame React state from `scroll`/`pointermove`. The only allowed exception is a discrete step (the Disney chart's week index, the NarrateIQ rail's step): rAF-throttled, set only when it changes, with the heavy subtree memoized. Effects are gated to `(hover:hover) and (pointer:fine)`.
- Offscreen loops are paused (IntersectionObserver). Content is readable at t=0. The hero stack enters once (60ms stagger, 400ms). The typing intro stays dead.
- `<MotionConfig reducedMotion="user">` at the root, plus CSS fallbacks. Under reduced motion, parallax, sheen and translation are off, and crossfades of ≤150ms stay.

## 7. Slot anatomy
**Rail card, open** (L2 dark, radius 24, padding 12, hairline ring, no stripe):
- `[ART]` well, radius 12, `16:10` (<1100px) or full height (≥1100px). Image `object-cover`. `[CHIP]` sits 12px from the top-left (one existing field). `[OPEN]` chip sits bottom-right, on hover only.
- `[TEXT]` padding 12–16. Order: kicker (Mono 12, fg-3), then h3, then line (16, fg-2, ≤46ch), then CTA (ink pill 44px, `p.cta` plus a 16px arrow that nudges 2px on hover).
- Closed tab (≥1100px): vertical title 20/600, no number. Below 1100px every card is open, stacked, gap 16, art first.

**Reader shell** (`/work/<slug>`):
- "All work" back link (14px, fg-2).
- Header grid: 8 columns hold kicker, reader h1 (title morph) and lead (≤62ch). 4 columns hold the spec plate (L1 well, radius 20, padding 20/24, Mono 12 label over a 15px value).
- Hero media: L2 card radius 24 with p-8, media radius 16, max one chip.
- Optional sticky glass toolbar (nav glass spec, `top: 88px`).
- Bespoke body, with sections separated by 96px / 64px.
- Next-project card: L2, radius 24, padding 24/32, Mono label, 28px title, a 48px well circle with an arrow, and lift on hover.
