# Baseline — Veridic before the redesign

Captured 2026-11-22 against a production build (`npm run build && PORT=3010 npm start`).
Lighthouse 12.8.2, default mobile emulation (simulated slow 4G, 4× CPU), performance category only.

## Performance

| Route | Score | FCP | LCP | CLS | TBT | TTI | Speed Index |
|---|---|---|---|---|---|---|---|
| `/` | 59 | 1381 ms | **4526 ms** | 0 | **1205 ms** | 4526 ms | 2913 ms |
| `/products` | 76 | 1210 ms | 2863 ms | 0 | 826 ms | 4129 ms | 2268 ms |
| `/about` | 71 | 2104 ms | 3623 ms | 0 | 671 ms | 4346 ms | 2946 ms |
| `/contact` | 89 | 1893 ms | 3063 ms | 0 | 204 ms | 3534 ms | 1945 ms |

**LCP diagnosis (home):** the LCP element is the hero paragraph
`div.mx-auto > div.grid > div > p.animate-enter` (`app/page.tsx`, `text-body`, `--enter-delay:180ms`).
Lighthouse attributes 85% of LCP to render delay (3835 ms): the paragraph starts at `opacity: 0`
inside `.animate-enter` while the first-visit founder overlay also covers the viewport. The page's
real content is painted late even though it is server-rendered.

**TBT diagnosis:** the home route spends 1.2 s in main-thread work under 4× CPU throttling.
Primary suspects are React hydration of the client components (`ProductSpecimen`, `NavLinks`,
`HeaderCta`) and the inline founder-intro script; nothing is code-split beyond route boundaries.

## Bundle

| Route | Route JS | First Load JS |
|---|---|---|
| `/` | 2.86 kB | 109 kB |
| `/products/shikshak-sahayak` | 2.39 kB | 109 kB |
| `/products`, `/about`, `/research`, `/insights`, `/privacy`, `/terms` | ~178 B | 106 kB |
| `/careers`, `/contact` | 174 B | 110 kB |
| shared by all | — | 103 kB |

No motion library is installed today. The 103 kB shared floor is React/Next plus the app shell.

## Motion inventory (today)

| Where | Implementation | Duration / behaviour |
|---|---|---|
| Home hero | `.animate-enter` + `--enter-delay` (`app/page.tsx:46-73`, `app/globals.css:192`) | `enter-rise` 760 ms, staggered 0–340 ms |
| Founder intro | `components/founder-intro.tsx`, `.founder-intro*` (`app/globals.css`) | ~2.8 s overlay, first visit per session, click/4 s fallback to dismiss |
| Header lockup | `.logo-draw` (`components/site-header.tsx`, `app/globals.css`) | `draw-lockup` 680 ms, first visit per session |
| Question ticker | `.animate-marquee` (`components/motion.tsx`) | 60 s linear loop, pauses on hover, static under reduced motion |
| Interactive panels | `.animate-fade-ui` (`capabilities-interactive.tsx`, `pipeline-interactive.tsx`) | `enter-fade` 240 ms on panel key change |
| Mobile menu | `details[open] .menu-panel` (`app/globals.css:340`) | `menu-in` 220 ms, no exit animation |
| Form states | `StatusLine` opacity transition, `SentPanel` fade, button `active:translate-y-px` | 160–240 ms |
| Specimen counter | width transition (`product-specimen.tsx`) | 200 ms per tick |
| Inner-page h1 | `.animate-fade-ui` (`about`, `contact`, `products`) | 240 ms opacity |

Rules currently in force: transform/opacity only, one authored entrance per view, and
`prefers-reduced-motion` kills all animation (README “Motion” section).

## Responsive evidence

Screenshots in `docs/design/baseline/`:

- `home-360.png`, `home-390.png`, `home-768.png`, `home-1024.png`, `home-1440.png`
- `products-360.png`, `products-1440.png`
- `about-360.png`, `about-1440.png`
- `contact-360.png`, `contact-1440.png`

Layout measurements from Chrome DevTools Protocol at each width: `scrollWidth` is 10 px below
`innerWidth` at 360, 390, 768, 1024 and 1440 — **no horizontal overflow** today. CLS is 0 on
all four measured routes.

### Defects visible in the baseline

1. **Founder intro overflows at 360 px.** The name renders on one line and is clipped
   (`home-360.png` captured before the intro dismisses). The overlay content needs a max-width,
   inline padding, and a balanced wrap.
2. **Header CTA wraps at 768 px.** The desktop nav appears at `md`, but “Talk to us” breaks onto
   two lines in the 84 px pill (`home-768.png`). Either widen the pill, shorten the label, or
   move the breakpoint.
3. **Specimen tab labels wrap at 360 px** (“On device”, “What is kept” break onto two lines).
   Readable, but cramped; the tab row needs a mobile treatment.
4. **Home LCP is 4.5 s**, with the hero paragraph invisible for the first ~1 s and the founder
   overlay covering the page for ~2.8 s. This is the largest gap between the current site and a
   premium first impression.

## Implications for the redesign

- **Never start the LCP element at `opacity: 0`.** Hero text should paint opaque immediately;
  use `transform` or a `clip-path` on a wrapper for the entrance. Re-measure LCP after the hero task.
- **Make the founder intro cheap or move it.** Either cap it at ~1 s and keep it out of the LCP
  path, or defer it until after first paint; a 2.8 s full-screen cover is incompatible with a
  sub-2.5 s LCP.
- **Code-split the motion layer.** Import Motion per primitive, lazy-load below-fold sequences,
  and keep the shared floor near 103 kB plus a measured motion delta (budget: +35 kB gzipped).
- **Fix the 768 px header and the 360 px intro before adding new choreography** — the premium
  layer will make these more visible, not less.
- **Keep CLS at 0.** Every new entrance must animate only transform/opacity/clip-path.
- **Preserve the no-JS floor.** Baseline content is readable without JS; the redesign must keep it.
