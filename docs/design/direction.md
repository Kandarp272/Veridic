# Direction — Veridic premium redesign

One page, one signature moment. Everything else is a shared primitive. If a motion cannot name its
purpose in one of the five words below, it does not ship.

## The idea

**The instrument.** Veridic is a lab; the site should feel like a well-made measuring instrument:
warm paper, ink, a terracotta index, hairlines that align, numbers that settle. Cinematic does not
mean loud — it means the page is choreographed, and every element arrives because something caused
it to arrive. The visitor should feel precision, not decoration.

The reference feeling is a printed technical plate that moves: rules draw, type masks up, a specimen
clips into place, a measurement advances one step. Nothing floats for its own sake.

## Motion purposes

Every animation must be one of:

- **Feedback** — the interface heard you (press, focus, toggle).
- **Spatial consistency** — where a thing came from or went (panel from its trigger, route from the
  direction of travel).
- **State indication** — a change is legible (tab swap, form sending → sent).
- **Preventing a jarring change** — content would otherwise teleport.
- **Explanation** — motion demonstrates the product or the method (home specimen, pipeline).

Delight is allowed only on the founder intro and the home hero — the two rare, first-impression
moments. Everywhere else, delight is a by-product of precision, not a goal.

## Shared primitives

| Primitive | What it does | Properties | Default |
|---|---|---|---|
| `Settle` | Content arrives from 8–12 px below | `transform`, `opacity` | 320 ms, `--ease-enter`, once |
| `MaskLine` | A line of type is revealed by a clip window | `clip-path` on a wrapper; text stays opaque | 520 ms, `--ease-enter`, 40–60 ms stagger |
| `DrawRule` | A hairline draws from the left | `transform: scaleX()` | 420 ms, `--ease-enter` |
| `ClipReveal` | A surface opens from an edge | `clip-path: inset()` | 560 ms, `--ease-enter` |
| `Stagger` | Children arrive in order | orchestration only | 40–60 ms between children |
| `Scrub` | A value follows scroll progress | `transform` only, max 8% travel | scroll-linked, no smoothing beyond Lenis |

No primitive animates `width`, `height`, `top`, `left`, `margin` or `box-shadow`. No primitive
starts an LCP element at `opacity: 0`.

## Signature moment per route

| Route | Moment | What happens |
|---|---|---|
| `/` | **The instrument wakes** | A hairline rule draws, the headline masks up line by line, the specimen card clips in, the ticker begins. Total ≤ 1.1 s; text paints opaque from the first frame. |
| `/products` | **The pipeline advances** | The four stages connect by a line that draws as the index is read; the active stage's detail settles in. |
| `/products/shikshak-sahayak` | **The room** | The classroom frame opens with a clip reveal; the three claims settle in sequence. No looping demo. |
| `/research` | **The index opens** | Question rows draw their rules in order, once, as the list enters view. |
| `/about` | **The lab** | The founder name uses the intro's treatment; the story reveals against a ruled margin. Facts settle last. |
| `/careers` | **The door** | The hiring thesis masks up; one rule draws to the open roles. |
| `/contact` | **The channel** | The form's focus line draws; sending → sent is a single designed state change. |
| `/insights` | **The notebook** | The empty state is typographic and quiet; one rule draws, nothing else. |
| `/privacy`, `/terms`, `/not-found` | **Quiet** | Shell transition only. Legal text never animates. |

## Scale

| Token | Value | Use |
|---|---|---|
| `--dur-press` | 120 ms | press feedback |
| `--dur-hover` | 180 ms | colour/underline |
| `--dur-panel` | 240 ms | tabs, panels, menus |
| `--dur-route` | 420 ms | page enter/exit |
| `--dur-beat` | 560 ms | clip reveals, mask lines |
| `--dur-signature` | 900–1100 ms | home hero, founder intro |
| `--ease-enter` | `cubic-bezier(0.16, 1, 0.3, 1)` | arrivals |
| `--ease-move` | `cubic-bezier(0.65, 0, 0.35, 1)` | moving between two states |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | dismissals |

Durations may shorten on touch and small screens; they never lengthen.

## Type, space, colour

- **Type:** keep Newsreader for display and Geist Sans for prose. Tighten display leading to
  0.98–1.02 on large sizes, enable optical sizing, and keep measure at 60–66 characters. No new
  typeface.
- **Space:** section rhythm at 96/128/160 px across breakpoints; 8 px base unit; hairline rules
  carry structure instead of cards and shadows.
- **Colour:** keep the cream ground, ink text and terracotta index. Add one deeper ink for
  emphasis. No decorative gradients. The founder aura remains the single soft radial wash, at
  ≤ 0.22 opacity.
- **Surfaces:** one elevation only (the specimen card). No glassmorphism, no coloured glows.

## Responsive rules

- Same order, same content, same moments at 360, 768 and 1440. Only distance and density change.
- Scrub and parallax are disabled below 768 px and on `(pointer: coarse)`; the section still reads.
- Signature sequences shorten to ~600 ms on small screens; they never become a different design.
- Hover effects are gated by `@media (hover: hover) and (pointer: fine)`.
- Fixed elements respect `env(safe-area-inset-*)`; no 100vh traps.

## Banned

- Gradient blobs, aurora meshes, floating orbs, particle fields.
- Random float, breathing loops, or any decoration that repeats without state change.
- Scroll hijacking, pinned sections that trap touch, parallax beyond 8%.
- Custom cursors, cursor followers, magnetic buttons.
- Hover scale on every card; hover effects on touch.
- `opacity: 0` on the LCP element, or any entrance that gates first paint.
- Multiple marquees, auto-playing video, sound.
- Glassmorphism, neon, drop-shadow stacks.
- “Reveal on scroll” applied to every section; only the named signature moments animate.

## The anti-slop test

Before shipping a moment, answer all four:

1. What is the purpose, in one of the five words?
2. Would this appear in a free template? If yes, cut or change it.
3. Does it still read with reduced motion and without JavaScript?
4. Does it make the content easier to understand, or only more impressive?

Three yeses and one honest no is the bar. If a moment fails, it is removed, not softened.

## Implementation notes

- Motion primitives live in `components/motion-primitives.tsx`; values come from `lib/motion.ts`
  and mirror the CSS variables in `app/globals.css`.
- The founder intro is reduced to a single beat (≤ 1.2 s), plays once per session, and never
  covers the LCP element during first paint. If it cannot meet that, it is removed.
- Route transitions are enhancement only: direct loads, back/forward and no-JS navigation all work.
- Every phase is measured against `docs/design/baseline.md`; LCP, CLS and INP are the scoreboard.
