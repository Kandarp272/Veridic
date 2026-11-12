import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, Eyebrow, Section, SectionHeading, StatusPill } from "@/components/ui";
import { Horizon } from "@/components/horizon";
import { principles, product, researchThreads } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const atAGlance = [
  { label: "Focus", value: "Computer vision, on-device inference, Indian-language speech" },
  { label: "Shipped", value: "Shikshak Sahayak — in alpha with 50 pilot schools" },
  { label: "Based", value: "Ahmedabad, Gujarat" },
];

const ways = [
  {
    title: "Schools",
    body: "Pilot Shikshak Sahayak in your classrooms. Free through the alpha, with our team on the floor for setup.",
    cta: "Apply for the pilot",
    href: "/contact#schools",
  },
  {
    title: "Partners and researchers",
    body: "Dataset collaborations, field studies, or a problem you think we should be working on.",
    cta: "Start a conversation",
    href: "/contact",
  },
  {
    title: "Builders",
    body: "Applied ML, mobile, or field deployment. We hire ahead of the org chart.",
    cta: "See how we hire",
    href: "/careers",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden">
        <div className="relative">
          <Horizon strength={1} className="h-[clamp(120px,20vw,280px)]" />

          <Container className="relative z-10 flex min-h-[min(84vh,760px)] flex-col justify-center pb-36 pt-24 md:pt-28">
            {/* One entrance, four beats: eyebrow, headline, lede, doors. Each
                waits for the one before it, so the eye is led rather than hit. */}
            <div className="animate-fade">
              <Eyebrow>Applied AI research · {site.location.city}</Eyebrow>
            </div>

            <h1
              className="text-display-1 animate-rise-lg mt-8 max-w-4xl text-balance text-fg"
              style={{ animationDelay: "70ms" }}
            >
              Research that <span className="silver-text">leaves the lab.</span>
            </h1>

            <p
              className="text-lede animate-rise mt-7 max-w-2xl text-fg-secondary"
              style={{ animationDelay: "150ms", animationDuration: "560ms" }}
            >
              {site.name} works on computer vision, on-device inference and Indian-language speech — then turns the
              parts that hold up into products people actually use. Our first, {product.name}, runs in classrooms
              where the WiFi does not.
            </p>

            <div
              className="animate-rise mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "230ms", animationDuration: "560ms" }}
            >
              <ButtonLink href="/products">See what we have built</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Talk to us
              </ButtonLink>
            </div>
          </Container>
        </div>

        {/* at a glance — sits below the horizon line */}
        <Container className="pb-16">
          <dl className="grid gap-px overflow-hidden bg-hair sm:grid-cols-3">
            {atAGlance.map((item, i) => (
              <div
                key={item.label}
                className={`animate-fade bg-ink py-6 sm:py-7 ${i === 0 ? "sm:pr-8" : "sm:px-8"} ${i === 2 ? "sm:pr-0" : ""}`}
                style={{ animationDelay: `${300 + i * 55}ms` }}
              >
                <dt className="text-micro text-fg-muted">{item.label}</dt>
                <dd className="mt-3 max-w-[26ch] text-sm leading-relaxed text-fg-secondary">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* -------------------------------------------------------------- premise */}
      <Section bordered>
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.85fr_1fr] md:gap-20">
            <div className="reveal">
              <Eyebrow className="mb-7">The premise</Eyebrow>
              <h2 className="text-display-2 text-balance text-fg">
                A model that never meets a classroom is an opinion.
              </h2>
            </div>
            <div className="reveal space-y-6 text-[1.0625rem] leading-relaxed text-fg-secondary">
              <p>
                Most applied AI fails quietly — not because the model is wrong, but because the room it was built
                for does not exist. Good light, a steady hand, a reliable connection, a user who speaks English.
              </p>
              <p>
                We work the other way around. Start with a specific place, take its constraints as permanent, and
                let the research be defined by what survives there. That is slower and less flattering, but it
                produces things that keep working on a Tuesday morning.
              </p>
              <p className="text-fg">
                Everything we learn this way ships. It is the only honest test of whether the research was any
                good.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------ research */}
      <Section bordered id="research">
        <Container>
          <SectionHeading
            eyebrow="Research"
            title="Four problems we keep returning to."
            lede="Not a portfolio of capabilities — a short list of questions that our products keep forcing us to answer properly."
            className="reveal"
          />

          <div className="stagger mt-14">
            {researchThreads.map((thread) => (
              <article
                key={thread.slug}
                className="reveal group grid gap-4 border-t border-hair py-9 transition-colors duration-300 last:border-b hover:bg-white/[0.015] md:grid-cols-[4rem_1fr_1fr] md:gap-10 md:px-4"
              >
                <p className="text-micro text-fg-muted">{thread.index}</p>

                <div>
                  <h3 className="text-display-3 text-balance text-fg">{thread.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-muted">{thread.question}</p>
                </div>

                <div className="grid gap-4">
                  <p className="max-w-xl text-[0.9375rem] leading-relaxed text-fg-secondary">{thread.body}</p>
                  <p className="max-w-xl text-sm leading-relaxed text-fg-muted">
                    <span className="text-fg-secondary">In production — </span>
                    {thread.inProduction}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <ArrowLink href="/research">Read the research notes</ArrowLink>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------- product */}
      <Section bordered>
        <Container>
          <div className="reveal relative overflow-hidden rounded-2xl border border-hair-strong bg-ink-raised p-8 md:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full opacity-70"
              style={{
                background: "radial-gradient(circle, rgba(206,215,228,0.10) 0%, rgba(206,215,228,0.03) 45%, transparent 70%)",
              }}
            />

            <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Eyebrow>Shipped</Eyebrow>
                  <StatusPill>{product.status}</StatusPill>
                </div>

                <h2 className="text-display-2 mt-6 text-fg">{product.name}</h2>
                <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-fg-secondary">{product.summary}</p>

                <ul className="mt-8 grid gap-4 border-t border-hair pt-8">
                  {product.capabilities.slice(0, 3).map((capability) => (
                    <li key={capability.title} className="grid gap-1">
                      <p className="text-sm font-medium text-fg">{capability.title}</p>
                      <p className="max-w-lg text-sm leading-relaxed text-fg-muted">{capability.body}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <ArrowLink href="/products/shikshak-sahayak">How it works</ArrowLink>
                  <ArrowLink href={site.product.url} external>
                    Visit the live site
                  </ArrowLink>
                </div>
              </div>

              {/* datasheet, not a mock-up. It sits directly on the card: a
                  bordered panel inside a bordered card is a card in a card. */}
              <div className="relative">
                <p className="text-micro text-fg-muted">At a glance</p>
                  <dl className="mt-5 space-y-4">
                    {[
                      ["Status", product.statusDetail],
                      ["Deployed in", "Indian schools, starting in Gujarat"],
                      ["Hardware", "The classroom camera already in place"],
                      ["Runs offline", "Yes — attendance and signals are computed locally"],
                      ["Stored", "Face embeddings, not photographs"],
                    ].map(([label, value]) => (
                      <div key={label} className="grid gap-1 border-t border-hair pt-4 first:border-0 first:pt-0">
                        <dt className="text-xs uppercase tracking-[0.14em] text-fg-muted">{label}</dt>
                        <dd className="text-sm leading-relaxed text-fg-secondary">{value}</dd>
                      </div>
                    ))}
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-fg-muted">
                  Built by {site.name}. The product has its own site, documentation and privacy policy.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------- principles */}
      <Section bordered>
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="Four habits that decide what we build."
            className="reveal"
          />

          <div className="stagger mt-14 grid gap-px bg-hair sm:grid-cols-2">
            {principles.map((principle, i) => (
              <div key={principle.title} className="reveal bg-ink p-8 md:p-10">
                <p className="text-micro text-fg-muted">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="text-display-3 mt-5 text-fg">{principle.title}</h3>
                <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-fg-secondary">{principle.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ----------------------------------------------------------------- cta */}
      <section className="relative overflow-hidden border-t border-hair">
        <Horizon strength={0.9} />
        <Container className="relative z-10 py-24 md:py-32">
          <div className="reveal max-w-3xl">
            <Eyebrow className="mb-7">Work with us</Eyebrow>
            <h2 className="text-display-2 text-balance text-fg">
              Three doors, all of them open.
            </h2>
          </div>

          <div className="stagger mt-14 grid gap-px bg-hair md:grid-cols-3">
            {ways.map((way) => (
              <Link
                key={way.title}
                href={way.href}
                className="reveal group flex flex-col justify-between gap-8 bg-ink p-8 transition-colors duration-300 hover:bg-white/[0.02] md:p-9"
              >
                <div>
                  <h3 className="text-lg font-medium text-fg">{way.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-secondary">{way.body}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm text-fg">
                  {way.cta}
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
