import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, Eyebrow, IndexRow, Section, StatusPill } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { product } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Veridic ships what its research survives. Shikshak Sahayak, our classroom layer for Indian schools, is in alpha with its first cohort of pilot schools.",
  alternates: { canonical: "/products" },
};

const shippingTests = [
  {
    title: "Does it remove real work?",
    body: "If a feature saves a teacher nothing on a Monday morning, it is a demonstration, not a product.",
  },
  {
    title: "Does it survive the field?",
    body: "It has to hold up on the hardware and connection a school actually has — not the one we wish it had.",
  },
  {
    title: "Would we defend it?",
    body: "Anything touching a child's data has to be something we would be comfortable explaining to their parent.",
  },
];

export default function ProductsPage() {
  return (
    <>
      {/* ---------------------------------------------------------------- head */}
      <section className="relative overflow-hidden border-b border-hair pt-20 pb-20 md:pt-28 md:pb-28">
        <Container className="relative z-10">
          <Reveal>
            <Eyebrow className="mb-6">PRODUCTS</Eyebrow>
            <h1 className="text-display-lg text-fg max-w-3xl text-balance leading-[1.1]">
              <span className="font-sans font-bold text-fg">Built to be used,</span>{" "}
              <span className="font-serif font-normal text-fg/85">not demonstrated.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-body-lg text-fg-secondary leading-relaxed">
              Research leaves this lab as software. We would rather have one product running in fifty real
              classrooms than five that look impressive in a deck.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- shipping test */}
      <Section bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <Eyebrow className="mb-4">01 · SHIPPING TEST</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">Three questions</span>{" "}
                <span className="font-serif font-normal text-fg/85">before anything ships.</span>
              </h2>
              <p className="mt-4 text-body text-fg-secondary leading-relaxed max-w-md">
                The standard for what leaves the lab is not technical elegance. It is whether the people in the room are better off for it being there.
              </p>
            </Reveal>

            <div>
              {shippingTests.map((test, i) => (
                <Reveal key={test.title} delay={i * 70}>
                  <IndexRow
                    index={String(i + 1).padStart(2, "0")}
                    title={test.title}
                  >
                    <p className="text-body text-fg-secondary leading-relaxed">{test.body}</p>
                  </IndexRow>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- shikshak sahayak */}
      <Section bordered>
        <Container>
          <Reveal>
            <Eyebrow className="mb-4">02 · SHIPPED</Eyebrow>
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill>ALPHA · 50 PILOT SCHOOLS · GUJARAT PRIORITY</StatusPill>
            </div>
            <h2 className="text-display-lg text-fg mt-5 leading-[1.1]">
              <span className="font-sans font-bold text-fg">{product.name}.</span>{" "}
              <span className="font-serif font-normal text-fg/85">A classroom operating layer for Indian schools.</span>
            </h2>
            <p className="font-serif italic text-lg text-accent mt-2">{product.byline}</p>
            <p className="mt-4 max-w-2xl text-body-lg text-fg-secondary leading-relaxed">
              {product.summary}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <ArrowLink href="/products/shikshak-sahayak">How it works</ArrowLink>
              <ArrowLink href={site.product.url} external>
                Visit the live site
              </ArrowLink>
            </div>
          </Reveal>

          {/* Capabilities feature definition list */}
          <div className="mt-14 divide-y divide-hair border-y border-hair">
            {product.capabilities.map((cap, i) => (
              <Reveal key={cap.title} delay={i * 60}>
                <div className="py-7 md:py-8 group transition-colors duration-200 hover:bg-accent-wash/30 px-4 -mx-4 rounded-lg">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-title text-fg group-hover:text-accent-deep transition-colors">
                      {cap.title}
                    </h3>
                    <span className="font-mono text-eyebrow text-fg-muted uppercase">0{i + 1}</span>
                  </div>
                  <p className="mt-2.5 text-body text-fg-secondary leading-relaxed">
                    {cap.body}
                  </p>
                  <p className="mt-3 text-small text-fg-muted italic border-l-2 border-hair-strong pl-3">
                    {cap.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- in development */}
      <Section bordered>
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20 items-start">
            <Reveal>
              <Eyebrow className="mb-4">03 · IN THE LAB</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">The next one</span>{" "}
                <span className="font-serif font-normal text-fg/85">is not public yet.</span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-2xl border border-hair bg-ink-soft p-8 md:p-10 shadow-warm-sm">
                <div className="flex items-center justify-between border-b border-hair pb-4">
                  <StatusPill>IN DEVELOPMENT</StatusPill>
                  <span className="font-mono text-xs text-fg-muted uppercase">CONFIDENTIAL</span>
                </div>

                <div className="my-6">
                  <div className="font-display text-2xl tracking-widest text-fg-muted flex items-center gap-2 select-none">
                    <span>••••••••••</span>
                    <span className="text-xs font-mono uppercase text-fg-placeholder tracking-normal">(Name redacted)</span>
                  </div>
                  <p className="mt-4 text-body text-fg-secondary leading-relaxed">
                    There is a second product in development, and it stays unnamed until it does something useful
                    reliably. We are not going to put a logo on a promise.
                  </p>
                  <p className="mt-3 text-body text-fg-secondary leading-relaxed">
                    If you want to know when that changes, or you are working on a problem that belongs on our list,
                    write to us.
                  </p>
                </div>

                <div className="pt-2">
                  <ButtonLink href="/contact" variant="secondary">
                    Get in touch
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
