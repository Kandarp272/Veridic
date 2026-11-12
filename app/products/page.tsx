import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, Eyebrow, Section, SectionHeading, StatusPill } from "@/components/ui";
import { Horizon } from "@/components/horizon";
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
      <section className="relative overflow-hidden border-b border-hair">
        <Horizon strength={0.7} />
        <Container className="relative z-10 pb-28 pt-20 md:pt-28">
          <Eyebrow className="animate-rise">Products</Eyebrow>
          <h1 className="text-display-1 animate-rise mt-8 max-w-3xl text-balance" style={{ animationDelay: "80ms" }}>
            Built to be used, not demonstrated.
          </h1>
          <p className="text-lede animate-rise mt-7 max-w-2xl text-fg-secondary" style={{ animationDelay: "160ms" }}>
            Research leaves this lab as software. We would rather have one product running in fifty real
            classrooms than five that look impressive in a deck.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.7fr_1fr] md:gap-20">
            <div className="reveal">
              <Eyebrow className="mb-7">Shipping test</Eyebrow>
              <h2 className="text-display-2 text-balance">Three questions before anything ships.</h2>
            </div>
            <div className="reveal">
              {shippingTests.map((test, i) => (
                <div key={test.title} className="grid gap-3 border-t border-hair py-7 last:border-b md:grid-cols-[3rem_1fr]">
                  <p className="text-micro text-fg-muted">{String(i + 1).padStart(2, "0")}</p>
                  <div>
                    <h3 className="text-base font-medium text-fg">{test.title}</h3>
                    <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-fg-secondary">{test.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeading eyebrow="Shipped" title="The first one out." className="reveal" />

          <article className="reveal mt-12 overflow-hidden rounded-2xl border border-hair-strong bg-ink-raised">
            <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusPill>{product.status}</StatusPill>
                  <p className="text-micro text-fg-muted">{product.statusDetail}</p>
                </div>

                <h3 className="text-display-2 mt-6">{product.name}</h3>
                <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-fg-secondary">{product.summary}</p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <ArrowLink href="/products/shikshak-sahayak">How it works</ArrowLink>
                  <ArrowLink href={site.product.url} external>
                    Visit the live site
                  </ArrowLink>
                </div>
              </div>

              <ul className="grid content-start gap-px self-start overflow-hidden rounded-xl bg-hair">
                {product.capabilities.map((capability) => (
                  <li key={capability.title} className="bg-ink px-5 py-4">
                    <p className="text-sm font-medium text-fg">{capability.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">{capability.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="reveal grid gap-8 md:grid-cols-[0.7fr_1fr] md:gap-20">
            <div>
              <Eyebrow className="mb-7">In the lab</Eyebrow>
              <h2 className="text-display-2 text-balance">The next one is not public yet.</h2>
            </div>
            <div className="space-y-5 text-[1.0625rem] leading-relaxed text-fg-secondary">
              <p>
                There is a second product in development, and it stays unnamed until it does something useful
                reliably. We are not going to put a logo on a promise.
              </p>
              <p>
                If you want to know when that changes, or you are working on a problem that belongs on our list,
                write to us.
              </p>
              <div className="pt-2">
                <ButtonLink href="/contact" variant="secondary">
                  Get in touch
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
