# Veridic

The parent company site for Veridic — an applied AI research lab in Ahmedabad — and
the home of its first product, Shikshak Sahayak.

Warm, editorial, light. One serif display voice, one sans prose voice, and hairline
structure. No tracking pixels, no hotlinked assets, and no JavaScript required to
read a single page.

## Stack

| | |
|---|---|
| Framework | Next.js 15 (App Router), React 19 |
| Styling | Tailwind CSS 4 with tokens in `app/globals.css` |
| Type | Newsreader (display, via `next/font`) plus Geist Sans / Geist Mono (`geist`) |
| Email | Resend REST API (no SDK dependency) |
| Deploy | Vercel |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
```

## Environment variables

Copy `.env.example` to `.env.local`. The site builds and runs without these, but
**the forms will fail loudly** (HTTP 503) until email is configured — they will
never pretend a message was sent.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Sending key from Resend |
| `CONTACT_TO_EMAIL` | Inbox that receives form submissions |
| `CONTACT_FROM_EMAIL` | `From` address, must be on a domain verified with Resend |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used by metadata, sitemap and robots |

### Enabling the forms

1. Create a Resend account and add the domain you will send from.
2. Add the DNS records Resend gives you, and wait for verification.
3. Create an API key and set the four variables above in Vercel (and `.env.local`).
4. Submit the contact form once and confirm the email arrives.

Both endpoints (`/api/contact`, `/api/apply`) send a plain-text and an HTML
notification with the submitter set as `reply_to`.

## Brand assets

Everything in `public/brand`, plus the favicon, app icons and OG image, is generated
from the single 4K source `veridic_4k.png`:

```bash
npm run brand      # python scripts/build-brand-assets.py
```

The script treats luminance as alpha, so the artwork carries no black field and sits
cleanly on any ground. Nothing on the site uses the old film-grain texture any more;
the script may still write `public/grain.png`, and it is safe to leave unused.

Regenerate after replacing `veridic_4k.png`. Requires Python with Pillow.

## Motion

Motion is deliberately small: CSS only, no animation library. The system lives in
the motion block of `app/globals.css`.

| Where | How |
|---|---|
| Home hero | `.animate-enter` with a per-element `--enter-delay`, one authored entrance for the whole page |
| Header lockup | `.logo-draw` clipping the logo in on the first visit of a session |
| Question ticker | `.animate-marquee`, 60s linear loop, pauses on hover |
| Panels and menus | `.animate-fade-ui` (240ms) when an interactive panel or the mobile menu opens |

Rules worth keeping if you extend it:

- **Only transform and opacity.** No frame here touches layout.
- **One authored entrance per view.** There are no scroll-reveal observers and no
  per-section stagger; content below the fold is simply present.
- **`prefers-reduced-motion` kills all of it**, including the marquee, which becomes
  a static wrapped list with the duplicate track removed.
- **The header lockup draws itself on the first visit of a session.** An inline
  script in `site-header.tsx` adds `.logo-draw` to `<html>` while the header is
  still parsing, so the draw starts at first paint rather than after hydration; it
  removes the class on `animationend` and records `sessionStorage["veridic:logo"]`
  so it never replays within the session. No JavaScript, or blocked storage, means
  no class and a static mark. To watch it again, clear that one key.

## Editing content

| File | Holds |
|---|---|
| `lib/site.ts` | Company details, contact routes, navigation, footer |
| `lib/content.ts` | Research threads, principles, product copy, hiring, lab notes |
| `app/**/page.tsx` | Layout and structure |

Lab notes are empty by design. Add entries to `labNotes` in `lib/content.ts` and the
index picks them up; titles are unlinked until an `/insights/[slug]` route exists, so
the site never points at a 404.

## ⚠️ Confirm before launch

These are reasonable placeholders, not supplied facts. All are marked with `TODO`
in `lib/site.ts`:

- [ ] `contact.email` — currently `hello@veridic.in`
- [ ] `contact.whatsapp` — currently the number from the Shikshak Sahayak site
- [ ] `legalName` — registered entity name for the footer, JSON-LD and legal pages
- [ ] `location` — currently "Ahmedabad, Gujarat, India"
- [ ] `url` / `NEXT_PUBLIC_SITE_URL` — the production domain
- [ ] `product.url` — currently the Vercel preview URL for Shikshak Sahayak
- [ ] `app/privacy/page.tsx` and `app/terms/page.tsx` — written in plain language and
      accurate for this stack, but **have them reviewed by counsel** before launch

## Deployment

Push to a Git remote and import the project in Vercel. Set the environment variables,
then point the domain at the deployment and update `NEXT_PUBLIC_SITE_URL`.

## Deliberate omissions

- **No advertising or cross-site tracking.** Page views are counted with Vercel
  Analytics and Speed Insights, which neither set cookies nor build visitor profiles.
- **No invented social proof.** There are no testimonials, logos, team photos or
  customer counts, because none were supplied. Add them when they are real.
- **No blog posts.** `/insights` ships with an honest empty state rather than filler.
