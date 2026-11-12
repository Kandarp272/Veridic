# Veridic — Antigravity Redesign Guide
### Editorial Warm · Premium Minimal · Full-Site Overhaul

**Site:** https://veridic-omega.vercel.app/
**Target look:** warm editorial premium — cream paper canvas, serif display headlines, muted terracotta accent, hairline structure, rich-but-tasteful motion.
**Scope:** every page (Home, Products, Research, About, Careers, Contact) + global chrome (header, footer, forms).
**Content rule:** all copy, facts, routes and links stay intact. Polish hierarchy and phrasing only.

---

## How to use this guide

**Option 1 — one-shot (fastest):**
1. Open your Veridic repo in Antigravity (Agent mode).
2. Copy everything inside the fenced block in **Part A** and paste it as a single message.
3. When Antigravity finishes, run the **Part C** QA checklist against its screenshots.

**Option 2 — phased (higher quality control):**
1. Run Phase 0 → Phase 5 prompts from **Part B** one at a time.
2. After each phase, ask Antigravity to screenshot every page at 390px, 768px and 1440px, verify the phase checklist, then commit.

**Option 3 — file-driven (best for iteration):**
Drop this file at the repo root, then tell Antigravity:
> Read `veridic-antigravity-redesign-guide.md` at the repo root and execute Part A in full. Do not skip the acceptance criteria.

**Ground rules for every run:**
- Never change routes, delete content, or invent facts/numbers.
- All colors, fonts, spacing and motion values must come from the central token layer — no one-off hex values in components.
- Commit after each phase so you can roll back.

---

# PART A — MASTER PROMPT
*Copy everything between the fences below and paste it into Antigravity as one message.*

````markdown
# TASK — Re-design the Veridic website into an "Editorial Warm" premium system

You are a senior design engineer working on this Next.js repository (the Veridic marketing site).
Your mission: transform the current dark visual system into a premium, minimal, warm editorial
design — the feeling of a beautifully typeset print journal applied to a modern product site
(mental references: Stripe Press, Aesop editorial pages, Apple Newsroom, a Kinfolk-style layout).

This is a VISUAL SYSTEM refactor. Functional behavior, routes, and content stay identical.
Where I say "keep", you keep. Where I say "replace", you replace values, not structure.

---

## 1. CURRENT STATE (verified — trust this)

- Next.js App Router, deployed on Vercel.
- Tailwind CSS v4, CSS-first configuration: semantic tokens are custom properties inside a
  `@theme` block in the global stylesheet (globals.css).
- Existing semantic tokens: `ink`, `ink-raised`, `ink-soft`, `ink-sunken` (surfaces),
  `fg`, `fg-secondary`, `fg-muted`, `fg-placeholder` (text), `hair`, `hair-strong` (borders),
  `danger`.
- Fonts: Geist Sans + Geist Mono loaded via next/font (CSS vars `--font-geist-sans`,
  `--font-geist-mono`).
- Pages: `/` (home), `/products`, `/research`, `/about`, `/careers`, `/contact`.
- Existing motion infrastructure: custom easings `--ease-enter` (cubic-bezier(.16,1,.3,1)),
  `--ease-exit`, `--ease-move`; a logo draw-in animation on first visit (`logo-draw` /
  `draw-lockup`); sticky header with a `header-solidify` scroll state; hover underline
  animations on nav links.
- Current look: near-black dark theme (`#050506` canvas, `#050506` meta theme-color,
  `color-scheme: dark`), 1180px max content width, `px-6 md:px-10` gutters, h-16 header.
- Accessibility base already present: skip-to-content link, aria labels on nav. Preserve all of it.

## 2. DESIGN PHILOSOPHY — "Quiet luxury on paper"

1. **Paper first.** A warm cream canvas carries the whole site. Whitespace is the primary
   luxury signal — sections breathe with 120–160px vertical rhythm.
2. **A serif speaks.** All display type (hero, page titles, section titles, big numerals)
   uses a variable serif with optical sizing. Sans remains for body, UI and nav — a clear
   two-voice typographic system.
3. **One accent.** Muted terracotta is the ONLY accent. Links, CTAs, key numbers, active
   states. Never decorative backgrounds, never more than ~5% of any viewport.
4. **Hairline structure.** Structure comes from 1px warm rules, alignment and type scale —
   not from heavy cards, gradients or shadows. Surfaces are flat paper; elevation is subtle.
5. **Motion is felt, not seen.** Everything runs at 60fps using transform/opacity only.
   Reveals are soft (fade + slight rise + blur-out). Nothing bounces, nothing spins.
6. **Content is sacred.** Keep every fact: 40 students in under 30 seconds, ₹8,000 Android
   phones, AES-256 with 512-float embeddings, Gujarati·Hindi·English trilingual, Alpha with
   50 pilot schools, hello@veridic.in, WhatsApp +91 79906 80690, "we reply within two
   working days", © 2026 Veridic. You may tighten phrasing and hierarchy — never change
   the facts or remove information.

## 3. DESIGN TOKENS — replace values, keep token names

Update the `@theme` custom properties. Keeping the existing names means every component
re-skins automatically. Semantic meaning shifts: `ink` is now "paper" (the page canvas).

Surfaces:
| Token | Old (dark) | New (editorial warm) | Use |
|---|---|---|---|
| `--color-ink` | #050506 | `#F7F3EB` | page canvas (warm paper) |
| `--color-ink-sunken` | #030304 | `#EFE7D8` | recessed bands, marquee strip, pre-footer |
| `--color-ink-soft` | #111114 | `#FBF8F1` | soft cards, alternating sections |
| `--color-ink-raised` | #0b0b0e | `#FFFFFF` | elevated cards, popovers, menus |

Text:
| Token | Old | New | Use |
|---|---|---|---|
| `--color-fg` | #f4f5f7 | `#211B14` | primary text (warm ink) |
| `--color-fg-secondary` | #a9adb6 | `#5D554A` | secondary body text |
| `--color-fg-muted` | #7e838d | `#8B8172` | captions, eyebrows, meta |
| `--color-fg-placeholder` | #8d929c | `#A89E8E` | form placeholders |

Lines & states:
| Token | Old | New |
|---|---|---|
| `--color-hair` | #ffffff14 | `#E7DFCD` |
| `--color-hair-strong` | #ffffff29 | `#D8CCB2` |
| `--color-danger` | #ffb4a8 | `#B3402A` |

New accent family (ADD these tokens):
| Token | Value | Use |
|---|---|---|
| `--color-accent` | `#BC5A28` | links, numerals, active states, icon strokes |
| `--color-accent-deep` | `#96431C` | primary button bg, small accent text (better contrast) |
| `--color-accent-soft` | `#F3E2D3` | chips, hover tints, selection background |
| `--color-accent-wash` | `#FAF1E7` | faint section washes, card hovers |
| `--color-espresso` | `#211B14` | footer canvas (dark warm bookend) |
| `--color-espresso-fg` | `#F1EAE0` | footer text |
| `--color-espresso-hair` | `#F1EAE024` | footer hairlines |

Also update:
- `<meta name="theme-color">` → `#F7F3EB`; `color-scheme` → `light` (in the root html
  tag/class and any Tailwind dark: variants that assumed dark-by-default).
- `::selection { background: var(--color-accent-soft); color: var(--color-fg); }`
- Default border color and ring color → `--color-hair` / accent for focus rings.

## 4. TYPOGRAPHY

Add a display serif alongside the existing fonts (keep Geist Sans for body/UI, Geist Mono
for labels/data):

- **Display serif — Fraunces** (Google Fonts, via next/font/google). Variable, weight
  300–600, enable the `opsz` (optical size) axis. CSS var `--font-display`, exposed as a
  Tailwind `font-display` utility. If Fraunces is unavailable in the build, fall back to
  `Playfair Display`, then `Georgia, serif`.
  - Display usage: weight 430–480, letter-spacing −0.02em, line-height 1.02–1.12.
  - Use italic sparingly for one emphasized word per headline (e.g. "Research that
    *leaves the lab*."). Italic serif accents are a signature of this system.
- **Body/UI — keep Geist Sans** (400/500). Body text 16–18px, line-height 1.6–1.65,
  max measure ~68ch.
- **Data/labels — keep Geist Mono** for eyebrows, metric labels, form labels, footer meta.

Fluid type scale (add as tokens/utilities):
| Step | Size (fluid) | Font | Notes |
|---|---|---|---|
| display-xl | clamp(2.75rem, 1.1rem + 6.2vw, 5rem) | Fraunces | hero headline, lh 1.03 |
| display-lg | clamp(2.2rem, 1rem + 4vw, 3.5rem) | Fraunces | page titles, lh 1.07 |
| display-md | clamp(1.75rem, 1.2rem + 2vw, 2.5rem) | Fraunces | section titles, lh 1.12 |
| title | 1.375rem | Fraunces 500 | card titles |
| body-lg | 1.125rem / 1.65 | Geist Sans | ledes, hero support |
| body | 1rem / 1.6 | Geist Sans | default |
| small | 0.875rem | Geist Sans | secondary |
| eyebrow | 0.72rem, uppercase, tracking 0.18em | Geist Mono 500 | section labels |

Eyebrow pattern: mono uppercase label in `fg-muted`, prefixed by a terracotta index or
dot — e.g. `01 · RESEARCH`. This is the signature section-header voice across all pages.

## 5. TEXTURE, DEPTH, SURFACES

- **Paper grain:** one fixed full-viewport overlay `div` (or body::after) with an inline SVG
  feTurbulence noise data-URI, `opacity: 0.04`, `mix-blend-mode: multiply`,
  `pointer-events: none`, `z-index` below modals. Cheap, static, no animation.
- **Shadows (used sparingly):** warm-tinted and layered, never gray-black:
  `0 1px 2px rgba(33,27,20,.05), 0 8px 24px rgba(33,27,20,.06), 0 24px 64px rgba(33,27,20,.08)`.
  Cards rest on hairlines by default; shadow blooms only on hover/focus.
- **Radii:** buttons 12px, cards 16px, chips/eyebrow-badges full pill. Keep it consistent
  with the existing radius scale where possible.
- **Section rhythm:** 120px (mobile 80px) vertical padding between major sections; alternate
  `ink` and `ink-soft`/`ink-sunken` bands for editorial pacing; hairline rules between them.

## 6. COMPONENT SPECS

**Primary button ("Talk to us", form submits):**
bg `accent-deep`, text `#FBF8F1`, radius 12px, padding 14px/28px, Geist Sans 500 15px.
Hover: bg darkens to `#7C3512` + a soft terracotta shadow bloom + 1px lift. Active: press
down 1px. Optional flourish: a `::before` fill-sweep that wipes left→right in 280ms on hover
(background darkens as it passes).

**Ghost/secondary button ("See the product"):** transparent, 1px `hair-strong` border,
`fg` text. Hover: border → `accent`, text → `accent-deep`, bg → `accent-wash`.

**Magnetic hover (primary CTAs only):** button translates toward the cursor by max 6px
(200ms, spring-ish ease-out), springs back on leave. Desktop pointer devices only.

**Links (inline text):** `fg` with a 1px `accent` underline that grows from left on hover
(250ms, ease-out). Nav links: keep the existing underline-grow pattern, recolor to accent.

**Cards:** bg `ink-soft` (or `raised` for popouts), 1px `hair` border, radius 16px, no
default shadow. Hover: translateY(-2px), border → `hair-strong`, warm shadow bloom, and any
icon/index numeral shifts to `accent`.

**Index rows (numbered lists — research areas, principles, hiring steps):** full-width rows
separated by hairlines; large Fraunces numeral (display-md, `accent`) or mono `01/02/03`
index on the left, title + description right. On hover the row bg gets `accent-wash` and
the numeral fills. This pattern replaces "card grids" wherever a list reads better.

**Stat band (home metrics):** 4-column grid (2×2 mobile) with hairline column dividers;
mono uppercase label on top, Fraunces display numeral below, small sans footnote under it.
Numerals count up on scroll into view. Numbers use tabular figures. Keep exact values:
40 students · under 30 seconds / ₹8,000 Android phones, no cloud / AES-256, 512-float
embeddings retained / Gujarati·Hindi·English code-switching.

**Pull quotes:** Fraunces italic at display-md, 2px `accent` left rule, generous padding —
use for the research questions ("How little of a face do you need before recognition holds?").

**Forms:** editorial inputs — transparent background, no boxes; 1px bottom border
`hair-strong`; labels are mono uppercase 0.72rem in `fg-muted` above the field; focus:
border → `accent` + 3px `accent-soft` ring, no browser default ring. Selects get a custom
terracotta chevron. Submit = primary button spec.

**Chips/status badges:** pill, `accent-soft` bg, `accent-deep` text, mono 0.72rem uppercase —
e.g. `ALPHA · 50 PILOT SCHOOLS`, `IN DEVELOPMENT`.

**Tables (about page info table):** hairline row rules only, no zebra, mono labels in the
left column, right-aligned values optional.

**Icons:** if line icons exist, stroke color follows `fg-secondary`, accent on hover.
No new icon libraries unless needed — prefer typographic solutions (numerals, arrows →).

## 7. MOTION SYSTEM — "rich & alive", editorial register

Keep the existing easing tokens (`ease-enter` especially) and build on them.
All animation must use transform/opacity (optionally filter: blur) only. 60fps non-negotiable.

1. **Hero entrance (all pages):** headline lines are wrapped in overflow-hidden masks and
   rise in (translateY 110% → 0, 700ms, ease-enter, 80ms stagger); support copy and CTAs
   fade-rise after; the terracotta rule under the eyebrow draws from left to right (600ms).
   Keep the existing logo draw-in on first visit.
2. **Count-up numerals:** stats and key figures count from 0 (or a nearby round number) to
   final value over ~1.2s with ease-out when scrolled into view, once. Formats preserved:
   ₹8,000 / 40 / 30 / 256 / 512 / 3 languages.
3. **Scroll reveals:** every major section block gets opacity 0→1, translateY(16px)→0,
   blur(4px)→0 over 500ms (ease-enter), children staggered 60ms. Implement with a small
   IntersectionObserver hook (one shared `Reveal` component + `data-reveal` attribute) —
   no heavy animation libraries unless one is already installed.
4. **Marquee strip:** after the hero (home), an infinite slow marquee (45s linear) of the
   four research questions separated by terracotta dots, on `ink-sunken` with hairlines
   above/below, mono uppercase small. Pauses on hover. `aria-hidden` duplicate track.
5. **Parallax:** hero visual drifts ±8px against scroll; section index numerals drift
   ±4px. Subtle. Disabled under `prefers-reduced-motion`.
6. **Header behavior:** keep `header-solidify`, restyle to `rgba(247,243,235,0.8)` +
   backdrop-blur; border-bottom hairline appears once scrolled. Optionally hide on scroll
   down / reveal on scroll up (200ms, translateY only).
7. **Route transitions:** if the View Transitions API is available, apply a 200ms
   fade + 4px lift between pages. Progressive enhancement only — no full library added
   just for this.
8. **prefers-reduced-motion: reduce:** all transforms/parallax/marquee/counters disabled;
   content appears instantly at full opacity. Respect this globally, one media query.

## 8. GLOBAL CHROME

**Header:** keep structure (logo left, nav center/right, "Talk to us" primary button).
Restyle per tokens. The logo lockup PNG is drawn for a dark background — for the light
theme either (a) generate/recolor an ink-colored variant asset, or (b) apply a CSS
filter to render it as warm ink (#211B14) while keeping the draw-in animation. Choose
whichever ships cleaner; verify legibility at 1x.

**Footer:** dark warm bookend — bg `espresso` (#211B14), text `espresso-fg`, hairlines
`espresso-hair`, terracotta link hovers. Same structure (Company / Products / Contact
columns + email, WhatsApp, response-time line + © 2026 Veridic · Privacy · Terms).
On the espresso footer, accent color brightens to `#D97B4A` for contrast.

**Page shell:** keep 1180px max width and gutters; consider a slightly wider 1240px only
if hero compositions need it. Body gets the paper bg + grain overlay. Focus-visible:
2px `accent` outline, 2px offset, everywhere.

## 9. PAGE-BY-PAGE DIRECTION

**HOME `/`**
- Hero: eyebrow `APPLIED AI RESEARCH · AHMEDABAD` (mono), headline "Research that leaves
  the lab." in display-xl Fraunces with "leaves the lab" in italic accent styling; lede
  paragraph (body-lg, fg-secondary, ~60ch); primary "Talk to us" + ghost "See the product".
  Right side or below: a framed specimen — product visual or an oversized serif "शिक्षक
  सहायक" specimen card with parallax. Hairline-framed, generous padding.
- Marquee strip of research questions (§7.4).
- Stat band (§6) with count-ups.
- Product story ("The first one out."): two-column editorial — sticky mono index left,
  feature definition-list right (face attendance, content generation, engagement signal,
  lecture capture, offline-first sync, parent visibility as hairline rows).
- Research areas: index rows 01–04, question in italic Fraunces as pull-quote, hover states.
- Principles (ship to learn / constraints first / collect less / measure where it runs):
  2×2 grid, Fraunces numerals, hairline dividers.
- Stakeholders (schools / partners / builders): three hairline cards.
- CTA band on `ink-sunken`: display-md serif line + primary button.

**PRODUCTS `/products`**
- Page head: eyebrow `PRODUCTS`, display-lg "Built to be used, not demonstrated."
- Shipping test: the three questions as index rows (Does it remove real work? / Does it
  survive the field? / Would we defend it?).
- Shikshak Sahayak: hero feature block with `ALPHA · 50 PILOT SCHOOLS · GUJARAT PRIORITY`
  chip, feature definition-list with hairline rows, "How it works →" and "Visit the live
  site →" as accent links. Optional: a framed UI screenshot/visual on `ink-soft`.
- In development: a deliberately restrained card — name redacted as a blurred serif
  placeholder or "•••", chip `IN DEVELOPMENT`, the existing copy, "Get in touch →".

**RESEARCH `/research`**
- Head: eyebrow `RESEARCH`, display-lg title, existing intro.
- The four areas as the signature index rows: big Fraunces numeral, area title, the driving
  question as an italic pull-quote, focus + application in two columns beneath.
- Publishing manifesto: editorial two-column prose or drop-cap paragraph.
- Collaborate: three hairline cards (Field studies / Datasets / Open problems) +
  "Start a conversation →".

**ABOUT `/about`**
- Story as editorial longform: drop-cap on the opening paragraph, body-lg measure ~62ch.
- Company facts as the hairline table (Location / Focus / Product / Team / Contact).
- Operating principles: same 2×2 serif-numeral pattern as home (system consistency).
- "Working with us": three index rows.

**CAREERS `/careers`**
- Head: "Hire ahead of the org chart" in display-lg.
- Who we're looking for: three index rows (Applied ML / Mobile & frontend / Field
  deployment) with hover slide.
- The process: 4-step numbered timeline (01–04) — hairline spine, terracotta nodes,
  serif step titles.
- Apply: editorial form per §6 (name, email, where you fit, work/CV link, project
  description) + note that a link to something built beats a formatted CV.

**CONTACT `/contact`**
- Head: display-lg "Tell us what you're trying to do."
- Two-column: form left (per §6 — name, email, school or organization, reason select,
  message), "What to expect" right as three hairline blocks (Schools / Research & partners /
  Press & everything else) with the existing copy.
- Direct channels as hairline rows: email, WhatsApp, Ahmedabad · IST (UTC+5:30).
- Keep the privacy line: "We use what you send only to reply to you."

## 10. ACCESSIBILITY & PERFORMANCE (hard requirements)

- Contrast: fg on paper ≥ 12:1; fg-secondary ≥ 6:1; accent-deep text on paper ≥ 6:1;
  paper text on accent-deep buttons ≥ 4.5:1; espresso footer text ≥ 8:1. Verify, don't assume.
- Keep every existing aria label, skip link and focus behavior. Focus-visible rings recolor
  to accent. Marquee is aria-hidden; counters have the final value as accessible text.
- `prefers-reduced-motion` fully honored (§7.8).
- No layout shift from fonts (next/font with size-adjust fallbacks); grain overlay is a
  single static element; animations GPU-only.
- Keep next/image usage; no new heavy dependencies (no GSAP/Framer unless already present —
  a ~60-line IntersectionObserver hook + CSS is enough).
- Lighthouse: Performance ≥ 90, Accessibility ≥ 95 on all pages after the redesign.

## 11. ACCEPTANCE CRITERIA — verify before you finish

1. Every page renders on the warm paper palette; zero dark-theme remnants (check meta
   theme-color, html color-scheme class, any hardcoded dark hexes or `dark:` variants).
2. All display type is Fraunces (or approved fallback); body remains Geist Sans; labels
   remain Geist Mono.
3. Terracotta appears only as: links, CTAs, numerals/index, active states, chips, focus
   rings. No terracotta section backgrounds.
4. Hairline structure visible on every page (stat band dividers, index rows, forms, footer).
5. Counters, marquee, reveals, magnetic buttons all work at 60fps; all disabled under
   prefers-reduced-motion.
6. Header is paper/translucent; footer is the espresso bookend; logo is legible on light bg.
7. All content intact — every metric, product feature, principle, hiring step, contact
   detail and link from the current site still present and correct.
8. Mobile (390px), tablet (768px), desktop (1440px) all clean: no overflow, no clipped
   serif descenders, tap targets ≥ 44px.
9. No console errors; no new dependencies beyond the font addition.
10. Forms styled per spec and still submit exactly as before.

Work through globals.css and the token layer FIRST, then components, then pages.
Do not change any business logic, form handlers, or routes.
````

---

# PART B — PHASED EXECUTION PLAN
*Use these if the one-shot run misses quality, or if you prefer reviewing each step. Run in order; commit between phases.*

### Phase 0 — Foundation: tokens, fonts, shell

````markdown
Read veridic-antigravity-redesign-guide.md (or this instruction) and execute PHASE 0 ONLY:

1. In globals.css, replace the token values per the Editorial Warm table (keep token
   names): ink #F7F3EB, ink-sunken #EFE7D8, ink-soft #FBF8F1, ink-raised #FFFFFF,
   fg #211B14, fg-secondary #5D554A, fg-muted #8B8172, fg-placeholder #A89E8E,
   hair #E7DFCD, hair-strong #D8CCB2, danger #B3402A. Add accent (#BC5A28),
   accent-deep (#96431C), accent-soft (#F3E2D3), accent-wash (#FAF1E7), espresso
   (#211B14), espresso-fg (#F1EAE0), espresso-hair (#F1EAE024).
2. Update meta theme-color to #F7F3EB and color-scheme to light everywhere it's set
   (root html class/attribute, any dark: variants).
3. Add Fraunces via next/font/google (variable, opsz axis, weights 300–600) as
   --font-display; wire a font-display utility. Keep Geist Sans + Geist Mono untouched.
4. Add ::selection (accent-soft bg) and the fixed paper-grain overlay (SVG feTurbulence
   data-URI, opacity .04, multiply blend, pointer-events-none).
5. Add focus-visible global ring: 2px accent, 2px offset.

Do NOT touch components or pages yet. Verify: site renders fully in the warm palette with
no remnants of dark backgrounds, and Fraunces is loadable. Screenshot home at 390/768/1440.
````

### Phase 1 — Primitives: buttons, links, cards, chips, inputs, rows

````markdown
Execute PHASE 1 ONLY (tokens and fonts are done):

Re-skin shared components to the Editorial Warm specs:
- Primary button: accent-deep bg, #FBF8F1 text, 12px radius, hover darkens to #7C3512 with
  warm shadow bloom + 1px lift; optional 280ms fill-sweep ::before.
- Ghost button: 1px hair-strong border; hover border/text → accent, bg accent-wash.
- Inline links: accent underline grows from left on hover (250ms).
- Cards: ink-soft bg, hair border, 16px radius, hover -2px lift + shadow + accent icon/numeral.
- Chips: pill, accent-soft bg, accent-deep text, mono uppercase 0.72rem.
- Index row component (new, reusable): hairline top/bottom, large Fraunces numeral or mono
  01/02/03 in accent, title + description right, hover bg accent-wash. Props: index, title,
  children. This will be used by Research, Principles, Careers, About.
- Stat cell component (new, reusable): mono uppercase label, Fraunces numeral with count-up
  on view, small footnote. Props: label, value, suffix/format, footnote.
- Forms: transparent inputs, 1px bottom hair-strong border, mono uppercase labels, focus =
  accent border + 3px accent-soft ring. Custom select chevron.
- Reveal component/hook: IntersectionObserver, once, adds visible class → opacity/translate/
  blur transition (500ms ease-enter, 60ms child stagger).

Verify each primitive on the pages that already use them. Screenshot all six pages.
````

### Phase 2 — Global chrome: header, footer, logo

````markdown
Execute PHASE 2 ONLY:

- Header: paper/80 (rgba(247,243,235,.8)) + backdrop blur on scroll via existing
  header-solidify; hairline bottom border on scroll; nav hover underlines recolor to
  accent; "Talk to us" uses the new primary button. Optional: hide on scroll down,
  reveal on scroll up.
- Logo: make the lockup legible on the light canvas — recolored ink variant asset or CSS
  filter to #211B14. Keep the first-visit draw-in animation working.
- Footer: espresso (#211B14) bookend — espresso-fg text, espresso-hair dividers, links
  brighten to #D97B4A on hover. Keep every link, the contact block (hello@veridic.in,
  WhatsApp +91 79906 80690, "We reply within two working days") and © 2026 line.
- Mobile nav (if a menu exists): paper panel, hairline dividers, same tokens.

Verify: header/footer on all pages at all three breakpoints; logo crisp on light bg.
````

### Phase 3 — Homepage

````markdown
Execute PHASE 3 ONLY, on / :

1. Hero: mono eyebrow "APPLIED AI RESEARCH · AHMEDABAD", display-xl Fraunces headline
   "Research that leaves the lab." with "leaves the lab." italic-accented; body-lg lede;
   primary + ghost CTAs; masked line-rise entrance (110%→0, 700ms, 80ms stagger); framed
   specimen visual (product shot or oversized "शिक्षक सहायक" serif specimen) with ±8px
   parallax.
2. Marquee: research questions in mono uppercase, terracotta dot separators, 45s linear
   infinite, ink-sunken band with hairlines, pause on hover, aria-hidden duplicate track.
3. Stat band: 4 columns (2×2 mobile) with hairline dividers and count-ups — 40 students
   <30s · ₹8,000 Android phones, no cloud · AES-256, 512-float embeddings ·
   Gujarati·Hindi·English.
4. Product story: sticky mono index column + feature definition-list (hairline rows):
   face attendance, content generation, engagement signal, lecture capture, offline-first
   sync, parent visibility.
5. Research areas: index rows 01–04 with italic Fraunces pull-quotes of the questions.
6. Principles 2×2: ship to learn / constraints first / collect less / measure where it
   runs — Fraunces numerals, hairline dividers.
7. Stakeholders: three hairline cards (schools / partners / builders).
8. CTA band on ink-sunken with display-md serif line + primary button.

Apply Reveal animations to all sections. Verify all facts survived verbatim.
````

### Phase 4 — Inner pages

````markdown
Execute PHASE 4 ONLY — apply the system to the five inner pages:

PRODUCTS: display-lg "Built to be used, not demonstrated."; shipping-test as three index
rows; Shikshak Sahayak block with ALPHA·50 PILOT SCHOOLS chip, feature definition-list,
accent links; "in development" card with redacted name (blurred serif placeholder) +
IN DEVELOPMENT chip.
RESEARCH: four areas as index rows with italic pull-quote questions and focus/application
columns; publishing manifesto as editorial prose; three collaborate cards.
ABOUT: longform story with drop-cap, ~62ch measure; company facts as hairline table;
principles 2×2 (same pattern as home); working-with-us index rows.
CAREERS: "Hire ahead of the org chart"; three role index rows; 4-step process timeline
(hairline spine, terracotta nodes, serif step titles); apply form with the new input spec.
CONTACT: display-lg "Tell us what you're trying to do."; form left (per spec) +
what-to-expect right (Schools / Research & partners / Press); direct channels as hairline
rows; keep the privacy line.

Every page gets the eyebrow pattern (mono uppercase + terracotta index), Reveal animations,
and consistent section rhythm (120px/80px). Verify no content lost on any page.
````

### Phase 5 — Motion richness & final polish

````markdown
Execute PHASE 5 ONLY — the "rich & alive" layer:

1. Magnetic hover on primary CTAs (max 6px translate, 200ms, desktop pointers only).
2. Count-up audit: every stat on every page animates once on view, tabular figures,
   formats preserved (₹8,000 / 40 / 30 / 256 / 512 / 3).
3. Parallax pass: hero visuals ±8px, section numerals ±4px — subtle, scroll-linked.
4. Route transitions via View Transitions API if available (200ms fade + 4px lift),
   progressive enhancement only.
5. Header hide-on-scroll-down / reveal-on-scroll-up (200ms, translateY only).
6. prefers-reduced-motion audit: one global media query disabling ALL transforms,
   parallax, marquee and counters — content renders instantly.
7. Performance pass: no CLS from fonts, animations are transform/opacity only,
   Lighthouse ≥ 90 perf / ≥ 95 a11y on every page.
8. Cross-page consistency sweep: spacing, eyebrow pattern, chip usage, link colors,
   serif/sans split — one system, zero one-off values.

Run the full acceptance list from the master prompt §11 and fix everything found.
````

---

# PART C — QA CHECKLIST (run this yourself after Antigravity finishes)

**Visual**
- [ ] All 6 pages on cream paper; no dark remnants anywhere (check mobile chrome UI color too)
- [ ] Serif headlines everywhere; italic accent used at most once per headline
- [ ] Terracotta only on links/CTAs/numerals/chips/focus — no big accent backgrounds
- [ ] Footer is the dark espresso bookend; header is translucent paper
- [ ] Logo crisp and legible on light background; draw-in still fires on first visit

**Motion**
- [ ] Hero lines mask-rise on load; sections fade-rise-blur on scroll
- [ ] Stat counters animate (₹8,000, 40, 30, 256, 512, 3) — once, correct final values
- [ ] Marquee runs slowly, pauses on hover
- [ ] Magnetic + fill-sweep buttons feel premium, not gimmicky
- [ ] Everything disabled under `prefers-reduced-motion` (test in DevTools → Rendering → Emulate)
- [ ] Scrolling stays 60fps; no jank, no layout shift

**Content integrity (must all still exist)**
- [ ] 40 students < 30s · ₹8,000 phones · AES-256 + 512-float · Gujarati·Hindi·English
- [ ] Shikshak Sahayak full feature list (6 features) + Alpha/50 pilot schools/Gujarat priority
- [ ] 4 research areas with their questions · 4 principles · 3 hiring tracks · 4-step process
- [ ] hello@veridic.in · WhatsApp +91 79906 80690 · "two working days" · © 2026 · Privacy/Terms
- [ ] All nav/footer links resolve; both forms still submit

**Responsive & a11y**
- [ ] 390px / 768px / 1440px clean; no clipped serif descenders (g, y, ज्ञ)
- [ ] Keyboard tab order sensible; visible accent focus rings
- [ ] Lighthouse: Perf ≥ 90, A11y ≥ 95, all pages

---

## Tips for working with Antigravity

1. **Screenshots after every phase** — ask: "Screenshot every page at 390px, 768px and 1440px and show me." Catch drift early.
2. **One phase per commit** — easy rollback if a phase degrades something.
3. **If output is too timid** (looks like the old site in beige): re-paste §2 (philosophy), §5 (texture/depth) and §7 (motion) and say "push further on all three".
4. **If output is too loud** (terracotta everywhere): re-paste §2.3 ("one accent, ~5% of viewport") and the QA visual checklist.
5. **Iterate in the token layer first** — ask Antigravity to adjust `@theme` values rather than patching components; the whole site updates consistently.
6. **Font fallback check** — if Fraunces fails to build, the approved fallback chain is Playfair Display → Georgia.
