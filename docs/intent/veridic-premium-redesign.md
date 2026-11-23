# Intent — Veridic: premium whole-site redesign

**Status:** Confirmed
**Date:** 2026-11-22
**Source:** Interview (`interview-me`), explicit confirmation given.

## Statement of intent

- **Outcome:** A whole-site redesign and motion system that makes Veridic read as a $10,000 site — cinematic, choreographed and cohesive, with each page earning its own moment, and none of it feeling like AI-slop.
- **User:** Prospective schools, research partners, engineers and press — India-first, often on mid-range Android over patchy bandwidth.
- **Why now:** The current site is careful but mostly static; the founder intro and motion audit were first steps, and the ceiling is now the design and motion layer rather than individual touches.
- **Success:** Every page feels deliberately art-directed; one shared motion language across routes; smooth on every device; content readable and navigable without JS; `prefers-reduced-motion` respected; no layout shift; no generic gradient-blob, random-float or hover-everywhere slop.
- **Constraint:** Full parity across devices — same design and UX on phone, tablet and desktop, not a stripped fallback. A motion library and client JS are allowed. Performance and accessibility are hard limits, not aspirations.
- **Out of scope:** Factual claims, legal/privacy text, backend/API behaviour, and the brand logo files stay as-is unless a design change genuinely requires touching them. No invented company facts or rewritten product story.

## Decisions that shaped this

- Premium is read as **cinematic**: page-to-page choreography, scroll-driven sequences and layered motion, not quiet editorial restraint.
- Motion may use a **library and client-side JavaScript**; a progressive-enhancement floor remains — content readable and navigable without JS.
- **Every device gets the full experience.** No mobile fallback or reduced-density variant that loses design, UI/UX or intent; the motion vocabulary stays the same, adapted for viewport and input.
- **Design scope is open.** Layout, typography, spacing and colour may change where needed to reach the best site; this is not limited to an animation layer.
- **No AI-slop**: no generic gradient blobs, random floating elements, hover-everywhere micro-motion, or spectacle that doesn't serve the content.

## Non-goals

- Inventing company facts, product claims or founder biography.
- Rewriting legal/privacy copy.
- Changing backend/API behaviour.
- Replacing the brand logo assets.

## Next

Downstream options, in order:

1. Draft a spec from this intent (`spec-driven-development`).
2. Break the spec into tasks (`planning-and-task-breakdown`).
3. Build.

## Change log

- 2026-11-22 — Intent captured and confirmed.
