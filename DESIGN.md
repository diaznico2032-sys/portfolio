# Design

## Theme

Light and infinite. A cool, luminous off-white space with layered light fields that recede for depth, so the page feels vast rather than flat. Not warm cream (the AI default) — a clean, slightly cool white. Content sits in clear, high-contrast surfaces; the only true glass is the floating nav.

Physical scene: a bright, modern gallery with tall windows and soft daylight, objects floating at different depths. Calm, expensive, and quietly in motion.

## Color

Strategy: restrained + one committed accent.

- `--bg` cool off-white, near chroma 0 (`oklch(0.98 0.004 250)`), NOT cream.
- `--ink` near-black for text (`oklch(0.19 0.01 260)`), body ≥4.5:1 on bg.
- `--muted` legible mid-gray (`oklch(0.48 0.01 260)`), never light-gray-for-elegance.
- `--accent` electric cobalt (`oklch(0.58 0.20 265)`, ~#2E4BFF) — links, focus, one word of emphasis, key interactive states. Used sparingly.
- Depth light-fields: very low-saturation sky / lilac / mint (`oklch ~0.92 0.04 h`) at large scale and low opacity, for atmosphere only.
- Surfaces: white `oklch(1 0 0)` with soft shadow + hairline border. No backdrop-blur except the nav.

Gradients allowed as backgrounds/light only. Gradient TEXT is banned.

## Typography

Fonts via Fontshare (non-reflex; avoids Syne/Inter/Instrument Serif etc.):

- Display: **Clash Display** (600/700) — confident modern grotesque, characterful headlines.
- Body/UI: **Satoshi** (400/500/700) — clean geometric-humanist, SF-adjacent, premium and legible.

Pairing axis: characterful display grotesque vs neutral text sans. Scale: fluid `clamp()`, ratio ≥1.25, display ceiling ≤6rem, letter-spacing ≥ -0.04em, `text-wrap: balance` on headings, body 65–75ch.

No per-section uppercase eyebrows. No serif-italic kickers.

## Liquid Glass (the one place)

Floating nav pill only. Apple Liquid Glass, not frost:
- Light backdrop blur (small), high saturation, a bright specular top rim, inner light, soft outer shadow for float.
- Subtle SVG displacement (`feTurbulence` + `feDisplacementMap`) on the edge for real refraction.
- Interactive: reacts subtly to pointer. Everything else on the page is NOT glass.

## Motion

- Smooth scroll: Lenis (CDN) for momentum/flow; graceful fallback to native.
- Parallax depth: light-field layers move slower than content on scroll (multi-rate) for vastness.
- Breathing: ambient glows slowly scale/drift (ease-in-out, 8–14s), subtle, never pulsing-creepy.
- Reveals: varied per section (not one uniform fade), gated on a `.js` class so content is visible without JS / in headless renders.
- Easing: ease-out quart/expo. No bounce, no elastic.
- Full `prefers-reduced-motion` path: parallax + breathing + reveals become static.

## Layout

- Asymmetric, generous, varied rhythm. Long scroll, one idea per fold.
- Work: alternating image-led rows with real sports photography (not identical cards).
- Capabilities: typographic list, not icon cards.
- Surfaces use soft shadow + hairline; cards only where they are the right affordance.

## Imagery

Mix. Background = abstract light/depth. Project cards = real sports photography (verified Unsplash, `?auto=format&fit=crop&w=1600&q=80`). Alt text written as voice. No colored blocks where a photo belongs.
