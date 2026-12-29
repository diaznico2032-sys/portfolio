# Portfolio audit: nickdiaz.vercel.app

Read-only pass, 2026-12-28. No app code was changed. Everything below was checked against the code, the live site, or the source repos. Where I couldn't verify something, I say so.

Screenshots (headless Chrome over CDP, live production build at commit `72c9ce2`):
`C:\Users\Nick\AppData\Local\Temp\claude\a10f6a3b0a51ed19\bb11a11c-b636-4559-b211-0c6e39d6b5b1\scratchpad\shots\`
(That is a temp folder and can be wiped. Copy it out if you want to keep the shots.)

---

## 0. Tooling used

| Tool | Status | How it was used |
|---|---|---|
| `impeccable` | Installed (`.agents/skills`, `.claude/skills`) | Ran the bundled detector on `src/`: 1 finding (`layout-transition`, accordion animates `width`). URL mode needs `puppeteer`, which isn't installed. I didn't install it, so there was no live-URL detector run. |
| `web-design-guidelines` | Installed, loaded | Applied the pinned Vercel rule set to `src/components`, `src/app`. |
| `humanizer` | Installed, loaded | Used its tell list for section 5. |
| `copywriting`, `copy-editing` | Installed | Their standards are applied in section 5. I didn't load them separately. |
| `vercel-react-best-practices`, `vercel-composition-patterns` | Installed | Applied from their known rules (render cost, rAF loops, code splitting, composition). I didn't load them separately. |
| `design-taste-frontend` (`taste-skill`), `emil-design-eng` | Installed | Applied as principles (motion easing, tokens, restraint). I didn't load them separately. |
| Playwright / agent-browser | Not installed | Replaced with headless Chrome driven over CDP from Node (`scratchpad/shoot.mjs`). That covered screenshots, console capture, LCP/CLS and fonts. |
| `gh` CLI | Not installed | Not needed. Every repo I needed was local: `Desktop/LARPING/{beam,reelforge,soccer_forecast.py}`, `Desktop/antigravity/temp_llc/narrateiq`, `Downloads/DIS_Linear_Regression_Model.pdf`. |
| Python | Not on PATH | I couldn't re-run NarrateIQ's tests. I counted test functions instead. |

Console: **0 errors, 0 warnings** across every capture. CLS: **0**. Hydration warnings: none observed.

---

## Fact Inventory

| Project | Verified reality (code/data) | Strongest real proof | Best visual to show | Claims on the site that are wrong, stale, vague or unverified |
|---|---|---|---|---|
| **NarrateIQ** | 5-stage Python pipeline (fetch → recompute → gate → Claude writes → SendGrid/PDF). Pre-launch, sample data only. Repo's last commit is 2026-07-27, and there are uncommitted changes on `reorg/execution-architecture`. | 338 `test_` functions in 21 test files. The 2026-11-17 audit logged **337 passed**. 2% recompute tolerance. Alerts are gated by a two-proportion z-test (1,000+ impressions, 95%). Plans are $149 / $249 (`billing/stripe_billing.py`). | The rendered sample report, annotated. You already have it in `public/images/cards/narrateiq-report.webp` and on narrate-iq.com. | "337 tests passing" was true at the audit but I couldn't re-run it, so label it "337 passing (Nov 2026)". The "5 pipeline stages" and "7 sections" stats are filler counts. The audit itself says the fetchers have **zero direct tests**. The site says so too, which is good. |
| **BEAM / Signing Brand Impact** | `signings.json` has **4,965 rows** ✓. 12,800+ club-window panel ✓, 150 Money League club-seasons ✓, 8 Wikipedia languages ✓. README: "first specified as BEAM … (not an established framework)", now named **Signing Brand Impact**. | Placebo-corrected selection, empirical Bayes shrinkage, out-of-sample revenue weights, 200-draw grade ranges. Also, **you graded your own v1 a D+ and rebuilt it** (`AUDIT.md` §1). That is your best story and the site gives it one clause. | The percentile strip in the drawer widget (already built). A before/after of v1 (D+) vs v2. | "Messi's free move to Inter Miami tops all 4,965 signings": Messi→Miami and Ronaldo→Al-Nassr both sit at the **100th percentile**, and Messi's revenue line is `extrap=1` (extrapolated, since MLS isn't in the Money League). Call it a tie and flag the extrapolation. Kane, Rice and Bellingham claims ✓. The card's rolling number overshoots to about 5,020 before it settles (captured at **4,985** and **4,988**). |
| **Scraps** | 8-person COB 300 team plan (Fall 2026) that you continued alone. $1,408,527 Y3 revenue, $352,956 Y3 marketing profit, $325K funding ✓ (`content/scraps/case-study-source.md`). | Course-plan vs revision table: $4.05 implied CAC vs $47.93 Meta home & garden median. Booking the shipping fee as revenue lifted gross margin from 81% to 86%. | A redline of course plan vs your revision, the channel-gate widget, and the full PDF. | The card was captured showing **"$1.42M"** (spring overshoot), but the real figure is $1.41M. The card image is an **AI render** (captioned as such). A brand VP may ask why there's no real photo. ~3,000 lines of orphaned `/scraps` route code are still in the repo (§7). |
| **On Running** | 6-slide deck plus a PDF. The deck copy is good, human and specific ("I sell running shoes at Dick's…", "I'd judge the campaign by who buys a second pair"). Its targets are labelled "hypothetical". | The slide 6 break-even math ($1,500 per event ÷ $50 contribution = 30 extra pairs). The 12-month matched-store pilot. | The deck itself, full-bleed. | The site's summary of the deck is worse than the deck (§5). "Phase II plan: primary consumer perception survey (n = 100+)" matches slide 6 ✓. I couldn't verify "public filings" in the deck slides I read. Clicking the closed card opens the drawer straight away, which no other card does (`WorkCards.tsx:25`). |
| **$DIS** | statsmodels OLS on price **levels**, Feb 2021 to Feb 2026, 1,256 obs, adj. R² 0.844, 10-yr yield coefficient −25.87. Source PDF is in `Downloads`. | The honest "What I'd do differently" section (spurious regression, returns, holdout). | Actual vs fitted chart with the scenario sliders (already built). | The card **leads with R² 0.844**, the number your own write-up calls a likely artifact of trending price levels. An analytics lead will see that contradiction. |
| **World Cup forecaster** | Walk-forward over 104 matches: Brier **0.4822** (blend) vs **0.4817** (Poisson alone) vs **0.636** naive. 69 favourite hits ✓. USA 4–1 Paraguay: the model had Paraguay at 39.9% ✓. | Walk-forward on pre-match data only, plus a calibration table. | 104-match dot grid and the calibration chart. | **"then simulates each match 500,000 times"** (`WorldCupCase.tsx:286`, `:316`) is **false for this test**. `N_SIM = 500_000` exists only for the USA–Australia headline figure (`soccer_forecast.py:587`). Each walk-forward match has about 10,000 draws, and the widget runs 10,000. Second issue: in the tournament test the **blend is no better than Poisson alone** (0.4822 vs 0.4817), but the copy sells the blend. |
| **ReelForge** | **Not "just starting."** It's a working CLI (`Desktop/LARPING/reelforge`) with a topic→reel pipeline (LLM script, TTS, ASS word captions, ducked BGM, H.264) and a clip→reel pipeline (yt-dlp, faster-whisper, split-screen). There are **6 rendered MP4s** in `output/` (Oct 2026) and an `ARCHITECTURE.md`. No git history. | The architecture doc and the rendered reels. | One 9:16 reel embedded muted, plus a pipeline diagram. | "A little passion project I'm starting… I'll update this as it progresses." is **outdated and undersells it**. Note: the rendered topics include "relationship-and-family-drama". Pick a neutral sample before you show any output. |
| **Older sections** | No Disney Parks pitch, "Beginnings" or Millbrook Pioneer Sports Network content exists in `src/` (grep returned nothing). Only legacy `index*.html` files at the repo root remain. | n/a | n/a | n/a |

---

## 1. The 5-second test

Measured on production, 1440×900, cold cache:

| Time | What a visitor sees |
|---|---|
| **t = 0.1s** | **A blank off-white screen** (`t0100ms-1440.png`). First paint is at 968 ms, and the first letter is scheduled at 0.5 s (`Hero.tsx:11`). |
| t = 1s | A single giant **"H"** and a blue caret. Nothing else (`t1000ms-1440.png`). |
| t = 3s | "Hi, I'm Nick." That's all: no nav, no work, no name (`t3000ms-1440.png`). |
| t = 5s | "Hi, I'm Nick." plus "I'm a Marketing and Econom" (`t5000ms-1440.png`). Still no nav, still no work. |
| t = 6.3s | The nav slides in (`--intro-delay − .25s`). |
| t = 6.5s | The Work cards start arriving. |
| **t = 7.0s** | **LCP**: the first card's image. |
| **t = 7.7s** | **Scroll unlocks** (`globals.css:148,151`). Until then the page can't be scrolled. |
| t = 11.9s | The intro paragraph finishes typing. |

Timings come from `Hero.tsx:11-39` (START 0.5, 0.13 s/letter headline, 0.04 s/letter intro, 0.25/0.45 s comma and period pauses) and are confirmed by the screenshots.

**Verdict: kill the typing intro.** A recruiter scanning for 5 seconds never sees your name, a project, a number or a nav. The scroll lock means they can't even skip ahead. Compressing it under 500 ms only helps if it's purely decorative and gates nothing. The honest options:

- **Kill (recommended):** everything renders at t=0, and the page uses a single 300–400 ms fade/rise stagger.
- **Compress:** type only "Nick." (5 letters × 60 ms ≈ 300 ms) while everything else is already on screen. No scroll lock, no hidden nav.

**What must be legible at t = 0.1 s:** your full name, one line of positioning with a proof point, the nav (Work, About, Resume, Contact), and the top of at least the first project with its number. Today none of these are visible at 0.1 s.

---

## 2. Why it feels "cheap / missing something"

### 2a. You're wearing Apple's tokens on a flat white page
- `globals.css:172` `--color-canvas: #fbfbfd`, `:217` `--fg: #1d1d1f`, `:218` `--fg-2: #6e6e73`, `:222` `--well: #f5f5f7`, `:225` `--accent: #0066cc` are **apple.com's exact values**. `WorldCupCase` adds `#0071E3` (Apple blue) and `#5E5CE6` (Apple indigo). The site reads as an Apple template, not as you.
- There's only **one surface tier**. Canvas `#fbfbfd` and the white cards are nearly identical (ΔL ≈ 1%), so nothing lifts. The only depth cue is the `hero-light` radial blob (`globals.css:97-115`), and at 22% opacity it reads as a smudge.
- `--fg-2 #6e6e73` and `--fg-3 #737378` (`globals.css:218-219`) are **effectively the same grey**, so there is no secondary/tertiary text hierarchy.

### 2b. The liquid-glass nav is refracting nothing
- `Nav.tsx:332` runs an SVG displacement filter (`liquid-glass.tsx:145-170`, `backdrop-filter: url(#…)`) over a **flat `#fbfbfd` canvas**. Refracting a flat colour produces the same flat colour, so the glass is invisible. What you actually see is a grey-outlined pill with a faint drop shadow (every `fold-*.png`).
- On top of that it stacks `.nav-material` (`globals.css:303`), `.nav-shine` mask rim (`:311-331`), `.nav-glint` (`:353`), `.nav-halo` text glow (`:377-389`), a springed tint (`Nav.tsx:94`), and a **perpetual rAF drift loop** (`Nav.tsx:152-162`). That's six layers for an effect that can't be seen.
- **No scroll state.** The bar looks identical at the top and mid-page. It just floats.
- `data-surface="dark"` on the card row (`cue-collapsing-cards-accordion.tsx:142`) flips the nav to white text whenever it overlaps the cards. That's a tone change on a bar that's visually empty anyway.

### 2c. The card row is a paint-chip fan
- Seven saturated card colours (`content.ts:161-215`: blue, green, forest, near-black, purple, red, brown) plus turmeric. With Inter Black uppercase vertical wordmarks (`accordion.tsx:323-337`), that reads as **jersey/sporty and toy-box**, which is two of your bans. No two cards share a colour logic.
- Closed cards show the art at 50% opacity under a 35% colour wash (`accordion.tsx:266,280`). At 768 px that produces muddy translucent rectangles (`fold-768x1024.png`).
- The cards have **no elevation**: no shadow, no border. They sit flat on the canvas.

### 2d. Layout collisions (real bugs, visible in the captures)
- **1440×900:** "NARRATEIQ" runs under the report image ("NARRATEI|", `t9000ms-1440.png`, `full-1440x900.png`). Cause: the title is `clamp(36px,3.8cqw,56px)` (`WorkCards.tsx:36`) in a `max-w-[46%]` column (`:34`), and the art sheet takes `w-[47%]` + `right-[26px]` (`art.tsx:22`). Those don't fit side by side.
- **1280×720:** same title collision. The closed-card wordmarks are cut off by the fold ("AM", "RAPS", "RUNNING").
- **768×1024:** the caption "SAMPLE REPORT · NARRATE-IQ.COM" prints **on top of "01 / 07"**, and the kicker plus title sit **behind** the image. The closed cards' "02 /" index is clipped (`fold-768x1024.png`). Cause: the `max-md:` caption repositioning (`WorkCards.tsx:31`) only kicks in below 768, and the narrow `SHEET` (`art.tsx:20`) overlaps the content box.

### 2e. No elevation ladder
The theme defines `--shadow-card/stage/lift/thumb` (`globals.css:179-182`), but most shadows are one-off inline values: art sheet `0 22px 50px -20px rgba(0,0,0,.55)` (`art.tsx:18`), About card `0 8px 30px -16px …18` (`BackgroundCompartment.tsx:92`), drawer `0 30px 80px -20px …35` (`Drawer.tsx:101`), nav `0 10px 30px -12px …16` (`Nav.tsx:99`). That's four unrelated shadows with no shared light source.

### 2f. Radii: 7 values, no system
`12` (art sheet, On cover), `16` (stats, tables: `rounded-2xl`), `20` (phone cards), `22` (contact card), `24` (cards, About, widget frame), `36` (drawer, `GlassFrame.tsx:44`), `full` (nav, pills). Nested radii don't follow outer − padding, so the white widget box (24) inside the drawer (36) at 40 px padding looks off.

### 2g. Typography
- **Three families and two voices.** The homepage is Inter 900 uppercase. The drawers switch to Figtree semibold (`parts.tsx:36`), so each reader feels like a different site.
- **Hero tracking:** `tracking-[-0.015em]` at 104 px Inter Black (`Hero.tsx:78`) is too loose. Display Inter wants about −0.04em at that size.
- **Four different uppercase micro-label styles:** `SectionHeading` 11 px/0.2em (`SectionHeading.tsx:14`), card kicker 11.5 px/0.16em (`WorkCards.tsx:35`), mono caption 10.5 px/0.12em (`:31`), `cc-idx` 11 px/0.14em mono (`accordion.tsx:311-321`). Letter-spaced eyebrows everywhere are a template tell.
- `DESIGN.md` still specifies Clash Display + Satoshi + Lenis, none of which ship. The design doc is stale and will mislead the next agent.

### 2h. Spacing rhythm
Hero `pt-[92px]`, Work `pt-8 sm:pt-9`, cards `mt-4`, About `pt-12`, footer `pb-12` (`page.tsx`, `Hero.tsx:76`). These are ad-hoc values, not a scale. The Work heading sits 16 px above a 600 px colour block, which is cramped next to the 92 px hero top.

### 2i. The drawer is see-through
`.glass-viewer-reading-surface` is `rgb(251 251 253 / .84–.94)` (`globals.css:53`). Coloured card wordmarks ("ON RUNNING", "WORLD CUP", "REELFORGE") **ghost through behind body text** (`reader-beam-p3.png`, `reader-scraps-p3.png`, `reader-reelforge-top.png`). Also, the backdrop isn't blurred: the comment at `Drawer.tsx:15` says "blurred", but `:84` is a flat 20% tint.

### 2j. Numbers that lie for half a second
`spring = { stiffness: 380, damping: 32 }` (`utils.ts:9`) gives a damping ratio of about 0.82, so it's underdamped. `RollingNumber` (`RollingNumber.tsx:26`) overshoots about 1.1%. The captures show **4,985**, **4,988** and **$1.42M** for 4,965 and $1.41M. "69 of 104" briefly rounds to "70 of 104". For an analytics portfolio, a stat that overshoots its true value is a credibility bug, not a flourish.

---

## 3. Two sleek/futuristic directions

Both directions share these rules: **one accent, tiered surfaces, glass only where content scrolls under it, critically damped motion, one type family plus a mono.** No purple gradients, no neon, no serif, no card grid.

### Direction A: "Graphite" (dark, quiet, instrument-grade)

| Token | Value |
|---|---|
| `--bg-0` page | `#09090B` |
| `--bg-1` section band | `#0F0F12` |
| `--bg-2` surface/card | `#16161A` |
| `--bg-3` raised/hover | `#1E1E23` |
| `--text-1` | `#F4F4F5` (18.9:1 on bg-0) |
| `--text-2` | `#A1A1AA` (7.8:1) |
| `--text-3` | `#71717A` (4.6:1). Labels only. |
| **Accent (single)** | `--accent: #8AB4FF` (ice blue, 9.4:1 on bg-0). Links, focus, one data series, the live caret. **Nothing else.** |
| Border | `1px solid rgb(255 255 255 / .07)`; strong `/ .12` |
| Inner highlight | `inset 0 1px 0 rgb(255 255 255 / .05)` on every surface |
| Elevation | e1 `0 1px 0 rgb(0 0 0/.4)` · e2 `0 8px 24px -8px rgb(0 0 0/.55)` · e3 (drawer) `0 24px 64px -16px rgb(0 0 0/.7)` |
| Radius scale | 8 (controls) · 14 (cards) · 22 (sheets/drawer) · full (pills) |
| Glass nav | At rest (scrollY < 8): transparent, no border. Scrolled: `background: rgb(15 15 18 / .62); backdrop-filter: blur(18px) saturate(140%); border: 1px solid rgb(255 255 255/.08); box-shadow: inset 0 1px 0 rgb(255 255 255/.06), 0 8px 32px -12px rgb(0 0 0/.6)`. 200 ms transition on background/border only. **Remove the SVG displacement and the rAF drift.** |
| Type | **Geist** (600 display, −0.045em at ≥64 px; 400 body) + **Geist Mono** for numbers and labels. One family. |
| Motion | UI `cubic-bezier(0.22, 1, 0.36, 1)` 240 ms; layout 480 ms; springs `stiffness 400, damping 40` (ζ ≈ 1.0, **no overshoot**). |
| Project colour | Each project keeps its hue only as a **2 px top edge + its chart's series colour**, never as a fill. |

### Direction B: "Daylight Chrome" (light, crisp, layered)

| Token | Value |
|---|---|
| `--bg-0` page | `#EEF0F3` (darker than surfaces, so white actually lifts) |
| `--bg-1` surface | `#FFFFFF` |
| `--bg-2` well/inset | `#F6F7F9` |
| `--bg-inv` one inverted band (Work) | `#0C0D10` |
| `--text-1` | `#0C0D10` |
| `--text-2` | `#454852` (8.9:1 on white) |
| `--text-3` | `#6B6F7A` (5.0:1) |
| **Accent (single)** | `--accent: #2F45FF` (cobalt ink, 7.1:1 on white). Continues the cobalt idea in your old DESIGN.md. |
| Border | `1px solid rgb(12 13 16 / .08)`; strong `/ .14` |
| Inner highlight | `inset 0 1px 0 rgb(255 255 255 / .9)` on white surfaces |
| Elevation | e1 `0 1px 2px rgb(12 13 16/.06), 0 1px 1px rgb(12 13 16/.04)` · e2 `0 6px 16px -4px rgb(12 13 16/.08), 0 1px 2px rgb(12 13 16/.06)` · e3 `0 18px 44px -14px rgb(12 13 16/.18), 0 2px 6px rgb(12 13 16/.06)` · e4 (drawer) `0 32px 80px -24px rgb(12 13 16/.32)` |
| Radius scale | 8 · 14 · 20 · full |
| Glass nav | Scrolled: `background: rgb(255 255 255 / .66); backdrop-filter: blur(20px) saturate(160%); border: 1px solid rgb(12 13 16/.06); box-shadow: inset 0 1px 0 #fff, 0 8px 24px -10px rgb(12 13 16/.18)`. It earns its glass when the dark Work band scrolls under it. Text tone flips on that band only. |
| Type | **Switzer** (Fontshare; 600 display at −0.04em, 400/500 body) + **JetBrains Mono** for numbers. |
| Motion | UI `cubic-bezier(0.32, 0.72, 0, 1)` 320 ms; drawer 420 ms; springs `stiffness 300, damping 35` (ζ ≈ 1.01). |
| Project colour | Same rule as A: an edge and the chart series, never a full-card fill. |

---

## 4. Bespoke reader architecture

### Why the current readers look makeshift
1. **One template for every project.** `CaseHeader` → "TRY IT" widget box → 4-up `Stats` grid → `Section` h3 + `Bullets`/`Table` → `Chips` of tools → `LinkRow` (`case-studies/parts.tsx`). A deck, a regression, a startup and a forecaster all get the same skeleton, so it reads like a generated summary.
2. **Three nested containers.** White widget card inside a translucent glass drawer over a dimmed page. The work floats in boxes instead of owning the space.
3. **Resume bullets instead of artifacts.** Only NarrateIQ shows a screenshot in the body. Everything else is h3 + bullets.
4. **Generic section names:** "The idea", "Data", "Method", "Next", "Reading it", "Entertainment takeaways".
5. **Tool chips** ("Python · pandas · statsmodels") are the most recognisable AI-portfolio tell.
6. **780 px max width** (`Drawer.tsx:101`) squeezes the charts and the deck.
7. **ReelForge's reader is empty.** It's a title and two sentences over a ghosted card (`reader-reelforge-top.png`).

### Per-project layouts (each one shaped like the artifact)

**NarrateIQ: "The report is the page."**
Full-width reader. The left ~60% is the rendered sample report at full resolution, scrolling. A sticky right rail holds the 5 pipeline stages, and the active stage highlights as you scroll past the report section it produced. Pins on the report: "Python recomputed this CPA (Meta reported $7.10, 7.3% off)", "z-test suppressed this CTR alert". The source-toggle widget sits under the report as "How the numbers got here". Pricing goes in a one-line footer, not a table.

**BEAM: "Search is the hero."**
Open on the lookup at full width, with the search bar as the headline. Result card: grade, likely range, fee, and the percentile strip vs 200 fee peers. Below that, a single **v1 (D+) → v2** before/after panel taken from `AUDIT.md` §1. Then one diagram explaining the placebo (signings one to two years later soak up selection). Supported and not-supported findings go in two columns. Rename the title to "Signing Brand Impact (formerly BEAM)".

**Scraps: "Redline memo."**
Course plan vs your revision as a two-column **redline**: struck-through course figures on the left ($3,720,158 Y1 revenue, $4.05 CAC), your figures on the right ($276,660, $19.44 → $3.25). Then the channel-gate widget as "The test that decides it", then the brand palette. The team credit gets its own line at the top. The PDF is the primary CTA.

**On Running: "Theater mode."**
A dark reader with the slides at maximum width (16:9), a thumbnail rail and the slide title as caption. Arrow keys scoped to the reader. The deck already speaks well, so the reader should get out of its way. One line of context above it, taken from slide 1 in your own voice.

**$DIS: "Notebook."**
Open with the equation and the coefficient table, as in a Colab cell. Then actual vs fitted with the sliders. Then the **critique comes first**, not last: "This is a levels regression, so R² is inflated. Here's what I'd change." Show a residual or returns note if you rerun it.

**World Cup: "Match centre."**
The 104-match dot grid is the navigation. Clicking a dot gives pre-match probabilities vs the result and your sim. Side panel: Brier 0.482 vs 0.636 naive, plus the calibration chart. A short "Misses" list (USA 4–1 Paraguay). Fix the 500,000 claim, and state plainly that the blend matched Poisson in the tournament test.

**ReelForge: "Show one reel, or hide the card."**
A 9:16 muted loop of one neutral rendered reel next to the pipeline diagram from `ARCHITECTURE.md` (topic → script → TTS → captions → composite). If you don't want to show output, pull the card until you do.

**About: one sheet, not a drawer of bullets.**
Portrait, three roles with one concrete number each (20+ events / 8,500-seat arena; 1.5× footwear goal; NarrateIQ LLC formed), and one line of interests.

---

## 5. Copy and AI-slop audit

Rewrites use only verified facts. File and line given for each.

| # | Current (quoted) | Tell | Rewrite |
|---|---|---|---|
| 1 | "Hi, I'm Nick." (`content.ts:27`) | Generic portfolio greeting; your full name never appears on screen as a headline. | **"Nick Diaz"**, with one positioning line under it. |
| 2 | "I'm a Marketing and Economics student at James Madison University. I'm currently looking for internships in brand management, marketing analytics, or commercial strategy for summer 2027." (`content.ts:28`) | Throat-clearing opener, "currently looking", list of three, no proof. It also repeats the footer (`content.ts:252`). | "Marketing and Economics at JMU, class of 2028. I build tools and models for marketing questions: an ad-reporting product, a model that grades 4,965 soccer transfers, a rebuilt go-to-market plan. Looking for a summer 2027 internship in brand, marketing analytics or commercial strategy." |
| 3 | "On Running — Would you actually run in them?" (`content.ts:50`) | Em dash as connector. | "On Running: would you actually run in them?" |
| 4 | "A 6-slide brand audit examining how On converts casual style buyers into everyday training runners." (`content.ts:51`) | "-ing" filler ("examining"), abstract nouns. Your deck says it better. | "I sell running shoes at Dick's. On is a brand people wear to class and rarely train in. Six slides on how On could turn those buyers into runners, and how I'd measure it: by who buys a second pair." |
| 5 | "Directional hypothesis grounded in public filings, specialty retail trends, and firsthand footwear retail observations. Phase II plan: primary consumer perception survey (n = 100+)." (`OnRunningCase.tsx:80`) | Consultant jargon stack, "grounded in", list of three. | "No survey yet. The argument comes from On's public filings and what I see on the sales floor. Next step: survey at least 100 shoppers." |
| 6 | "A little passion project I'm starting: a tool for making short vertical videos with voiceovers and captions. I'll update this as it progresses." (`content.ts:63`, `:213`) | Self-diminishing filler plus a placeholder promise, and it's **factually stale**. | "A command-line tool that turns a topic or a clip into a finished 1080×1920 vertical video: script, voice-over, word-by-word captions, background footage and music. It runs end to end." |
| 7 | "Passion project · Just starting" (`content.ts:61`, `:212`) | Stale. | "Personal project · Working CLI" |
| 8 | "NarrateIQ automates it end to end, and every core metric is computed in Python before the language model writes a word." (`NarrateIqCase.tsx:32`) | "End to end" filler and a staged flourish ("before … writes a word"). | "NarrateIQ pulls the week's Google and Meta data, recomputes CPA, CTR and ROAS in Python, and has Claude write the report from those numbers." |
| 9 | Stats "5 · Pipeline stages, fetch to send" / "7 · Sections in every report" (`NarrateIqCase.tsx:37,39`) | Padding counts that prove nothing. | Replace with "2% · mismatch that triggers a recompute" and "95% · confidence needed before a CTR alert". |
| 10 | "Grades soccer transfers on what they did for the buying club's brand, not on the pitch." (`content.ts:168`) | Not-X-but-Y. | "Grades 4,965 soccer transfers since 2016 by how much they lifted the buying club's attention and attendance, against the fee." |
| 11 | "BEAM: Brand Equity Acquisition Model" (`content.ts:84`, `BeamCase.tsx:13`) | A backronym title, which your own README says is "not an established framework". | "Signing Brand Impact" (kicker: "formerly BEAM"). |
| 12 | "Messi's free move to Inter Miami tops all 4,965 signings" (`BeamCase.tsx:111`) | Overstated (tie, extrapolated revenue). | "Messi to Inter Miami and Ronaldo to Al-Nassr share the top grade. Messi's revenue figure is extrapolated, since MLS isn't in the Money League." |
| 13 | "…then simulates each match 500,000 times." / "500,000 simulations per match" (`WorldCupCase.tsx:286,316`) | **Factually wrong** for the 104-match test. | "…then samples each match's scoreline grid 10,000 times. (The USA–Australia figure used 500,000.)" |
| 14 | "My forecasting model for international soccer: a Poisson rating model blended with a Random Forest." (`content.ts:126`) | Sells the blend, which didn't beat Poisson in the tournament test. | Add: "In the World Cup test the blend scored the same as Poisson alone (Brier 0.482)." |
| 15 | Card stat "0.844 adjusted R²" (`content.ts:198`) | Leads with the number your own write-up calls spurious. | Lead with "−$25.87 per point on the 10-year yield", and move R² into the reader next to its caveat. |
| 16 | "Rates dominate." (`DisCase.tsx:51`) | Dramatic fragment. | "Interest rates explain most of it." |
| 17 | "Experience, a few interests, and the person behind the projects." (`BackgroundCompartment.tsx:105`) | "The person behind the X" cliché. | "Where I've worked and what I do outside class." |
| 18 | "Away from the desk" (`AboutDetails.tsx:23`), "A little about me" (`BackgroundCase.tsx:12`) | Stock headings. | "Outside class", and drop the eyebrow. |
| 19 | "Soccer is a big part of my life, whether I'm watching a match or playing in one." (`about.ts:58`) | Generic opener. | "I captain my intramural soccer team at JMU and follow Paris Saint-Germain. I've recently picked up golf." |
| 20 | "…the Falcons—for better or worse." (`about.ts:59`) | Em dash. Keep the joke, change the punctuation. | "…and the Falcons, for better or worse." |
| 21 | "Process high-volume sales, returns and loyalty sign-ups with 100% transaction accuracy." (`about.ts:39`) | Unverifiable absolute; recruiters discount these. | Drop "with 100% transaction accuracy", or keep only if your manager would confirm it. |
| 22 | "Try it · Details" (`WorkCards.tsx:56`) | Vague button. | "Open BEAM" / "Read the plan" / "View the deck" (per project). |
| 23 | "7 projects / 2026" (`page.tsx:32`) | Filler meta. | Remove. |
| 24 | "Updated November 2026 · Press ⌘K / Ctrl K to jump anywhere" (`Footer.tsx:11`) | Stale date (last commit is Dec 28), and a developer flex aimed at recruiters. | "Updated December 2026". Drop the ⌘K hint from the footer. |
| 25 | "Directional", "commercial reading", "Entertainment takeaways" section names (`BeamCase.tsx:108`, `DisCase.tsx:58`) | Report-speak headings. | "What it means for clubs" / "What it means for Disney". |

What already works (keep it): the BEAM sentence "A transfer fee is a customer-acquisition cost.", the honest "Where it stands" bullets in NarrateIQ, the command-palette answer "A lot of it. I build with Claude Code…", and the entire On Running deck copy.

---

## 6. Recruiter and executive scores

| Reader | Score | Why |
|---|---|---|
| (a) Campus recruiter, 5–10 s scan | **3/10** | At 5 s they've seen "Hi, I'm Nick. I'm a Marketing and Econom". No nav, no work, no name, and they can't scroll. Many will leave before anything proves you. |
| (b) Marketing/Brand/Strategy VP | **5/10** | The brand-relevant work (On Running deck, Scraps GTM) exists but sits behind a dev-heavy order and rainbow cards. The deck is your strongest brand artifact and it's card 4 of 7. Borrowed Apple tokens undercut a "taste" pitch. |
| (c) Analytics/Product lead | **6/10** | Real depth: placebo correction, walk-forward testing, z-test gating, honest limits. Undercut by overshooting stats, the 500k error, leading with a levels R² and selling a blend that didn't beat Poisson. |

**Top 5 blockers**
1. The 6.5 s intro gate and scroll lock (LCP 7.0 s).
2. Title/image collisions at 768, 1280 and 1440 on the first card.
3. Factual misses: 500,000 simulations, ReelForge "just starting", overshooting rolling numbers, "tops all 4,965".
4. One template reader with a see-through drawer, so the work looks like a summary of work.
5. Identity: Apple's palette, a seven-colour card fan, and no name in the headline.

---

## 7. Motion, performance, accessibility and SEO fixes

### P0: ship-blocking
- **Remove the intro gate:** `globals.css:119-157` (`after-intro`, `intro-scroll-lock`, `intro-viewport-lock`, delayed `nav-in`), `Hero.tsx:11-39`, `page.tsx:25`, `IntroScrollReset.tsx`, and the `layout.tsx:46-68` reload script. Target: LCP < 1.5 s and everything interactive at first paint.
- **Fix the first-card collisions** at 768/1280/1440 (`WorkCards.tsx:31-36`, `art.tsx:17-23`). Give text and art their own grid columns, not absolute overlap.
- **Correct the facts:** `WorldCupCase.tsx:286,316`; ReelForge copy (`content.ts:61-63,212-213`); BEAM "tops all" (`BeamCase.tsx:111`).
- **Stop the stats overshooting:** critically damp the stat spring (`stiffness 300, damping ≥ 35`), or tween with `ease-out` and no overshoot (`utils.ts:9`, `RollingNumber.tsx:26`).
- **Make the drawer opaque:** `globals.css:53` (`.84–.94` → `1`), and add a real backdrop blur or a darker scrim (`Drawer.tsx:84`).
- **Rebuild the OG image** (`og.png` capture): the intro text collides with the pills, the pills are squashed ovals with top-aligned text, and the font falls back to plain sans (`opengraph-image.tsx:19` `fontFamily: "sans-serif"`; load Inter or your chosen font with `ImageResponse` `fonts`). It also lists On Running and ReelForge first.

### P1: high impact
- **Accordion animates `width` every frame** (`accordion.tsx:97` `el.style.width`, `:235` `transition: width`). That forces layout per frame across seven cards and was flagged by impeccable. Use `transform`/`clip-path` (FLIP) or a CSS `grid-template-columns` transition.
- **Hover-to-open on `pointermove`** (`accordion.tsx:157-160`): moving the mouse across the row flips cards constantly. Use click, or a 150 ms hover-intent delay.
- **Nav cost:** a perpetual `useAnimationFrame` drift (`Nav.tsx:152-162`), an SVG displacement backdrop (`:332`), and `setTone`/`setActive` on every scroll frame (`:196,201`). Replace with the CSS-only glass recipe from section 3 and an IntersectionObserver for the active section.
- **Images:** card sheets declare `sizes="(min-width: 1100px) 360px"` (`art.tsx:33`) but render about 470–600 px wide, so they're soft on retina. All 7 are `loading="eager"` (`:34`). The On Running cover and all 6 slides are `unoptimized` + eager (`art.tsx:45`, `OnRunningCase.tsx:57`). Use priority on the first card only and lazy-load the rest.
- **SEO (why Google shows 0 results):** robots.txt, sitemap, canonical, OG and Twitter tags are all **present and correct** on production (verified with curl). The real gaps:
  1. The site is probably **not submitted to Google Search Console**, and nothing links to it. Verify the domain, submit the sitemap, and link the site from LinkedIn and GitHub.
  2. **Only one URL.** Every case study is client-only (`SiteShell.tsx:11-20`, loaded on click), so Google indexes the hero and card blurbs only. Add server-rendered routes (`/work/beam`, `/work/scraps`, …) with their own metadata, and let the drawer deep-link to them.
  3. The `h1` is "Hi, I'm Nick.", with no full name and no keywords.
  4. `sitemap.ts:6` uses `new Date()`, so lastmod changes on every build even when nothing changed.
  5. A `*.vercel.app` subdomain is weaker than a custom domain. Consider `nickdiaz.com` or similar.
- **Dead weight:** `src/components/scraps/*` (12 files, about 3,000 lines) has no route; `src/app/scraps/` is an empty folder; `public/scraps/*.png` is about 8.4 MB of unused images; the repo root still has `index.html`, `index_clean_backup.html` and `index_cyber_backup.html`; `DESIGN.md` describes fonts and Lenis that don't ship.
- **Inconsistent card behaviour:** On Running opens its drawer when you click the closed card (`WorkCards.tsx:25`). The others don't.
- **On Running arrow keys** are bound to `window` (`OnRunningCase.tsx:21-30`), so they fire even with focus in other controls inside the drawer.

### P2: polish
- No skip link (web-design-guidelines). Add "Skip to work".
- `BackgroundCompartment.tsx:88-89` sets both `aria-labelledby` and `aria-label`.
- Calibration and heatmap points are mouse-only (`WorldCupCase.tsx:97-99,145`). Make them focusable buttons.
- `--fg-2`/`--fg-3` are near-duplicates (`globals.css:218-219`). Define a real tertiary.
- `Footer.tsx:7,9` hard-codes `#6e6e73`/`#1d1d1f` instead of tokens.
- Fonts: Inter is loaded at 900 only and Figtree as a variable font. Three families for one page is heavy (several fallback faces showed "unloaded" in `document.fonts`). Consolidate to one family plus a mono.
- The `hero-light` animation runs for 18 s and loops forever (`globals.css:107`). It's subtle, but it's an infinite decorative loop. Pause it after the first cycle.
- Mono captions at 10.5 px uppercase (`WorkCards.tsx:31`) are hard to read on colour.

---

## 8. Alignment questions (before any code)

1. **Intro:** kill the typing entirely, or keep a sub-400 ms type on just your first name with everything else already visible?
2. **Light or dark:** Direction A (Graphite, dark) or B (Daylight Chrome, light with one dark Work band)? Or a different accent than ice blue / cobalt?
3. **Headline identity:** "Nick Diaz" or "Nicolas Diaz-Bedregal" as the H1? And which single line of positioning do you want a recruiter to repeat back?
4. **Project order and cut:** marketing-first (On Running, Scraps, NarrateIQ, BEAM) or analytics-first? And do $DIS and ReelForge stay on the homepage, move to a "More" row, or get cut?
5. **Card colour:** OK to drop the seven-colour fills for neutral surfaces with a project-colour edge and chart series?
6. **Readers:** drawers that deep-link to real `/work/<slug>` pages (better for SEO and sharing), or full pages only with no drawer?
7. **Imagery:** are AI renders (Scraps) and AI-assisted mockups (On Running) acceptable on the site, or do you want only real outputs and photos?
8. **Domain:** are you willing to buy a custom domain before you start applying?
