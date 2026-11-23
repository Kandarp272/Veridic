import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, IndexRow, Section, StatusPill } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Veridic ships what its research survives. Shikshak Sahayak is its first product, in alpha with a first cohort of pilot schools.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      {/* ---------------------------------------------------------------- head */}
      <section className="relative overflow-hidden border-b border-hair pt-8 pb-16 md:pt-16 md:pb-20">
        <Container>
          <h1 className="max-w-[20ch] text-display-lg text-balance text-fg animate-fade-ui">
            Built to be used, not demonstrated.
          </h1>
          <p className="mt-7 max-w-[58ch] text-body-lg text-fg-secondary">
            Research leaves this lab as software. We would rather have one product running in fifty real classrooms
            than five that look impressive in a deck.
          </p>
        </Container>
      </section>

      {/* --------------------------------------------------------- shipping test */}
      <Section bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="max-w-[14ch] text-display-lg text-balance text-fg">
                Three questions before anything ships.
              </h2>
              <p className="mt-6 max-w-[40ch] text-body text-fg-secondary">
                The standard for what leaves the lab is not technical elegance. It is whether the people in the room
                are better off for it being there.
              </p>
            </div>

            <div className="border-b border-hair">
              {shippingTests.map((test) => (
                <IndexRow key={test.title} title={test.title}>
                  <p>{test.body}</p>
                </IndexRow>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------ shikshak sahayak */}
      <Section bordered>
        <Container>
          <h2 className="mt-5 max-w-[24ch] text-display-lg text-balance text-fg">
            Shikshak Sahayak. Veridic&rsquo;s first product.
          </h2>
          <p className="mt-6 max-w-[58ch] text-body-lg text-fg-secondary">
            In alpha with a first cohort of pilot schools, priority to Gujarat. The demo, FAQ, privacy policy and pilot terms live on its own site.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-8">
            <ArrowLink href="/products/shikshak-sahayak">About this page</ArrowLink>
            <ArrowLink href={site.product.url} external>
              Visit the product&rsquo;s own site
            </ArrowLink>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------- in development */}
      <Section bordered>
        <Container>
          <div className="grid items-start gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <h2 className="max-w-[12ch] text-display-lg text-balance text-fg">
              The next one is not public yet.
            </h2>

            <div className="border-t border-hair pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="text-small font-medium text-accent-deep">In development</p>
                <p className="text-small text-fg-muted">Name withheld</p>
              </div>

              <p aria-hidden="true" className="mt-8 select-none font-display text-display-md tracking-[0.3em] text-fg-placeholder">
                ••••••••••
              </p>
              <p className="mt-5 max-w-[56ch] text-body text-fg-secondary">
                There is a second product in development, and it stays unnamed until it does something useful
                reliably. We are not going to put a logo on a promise.
              </p>
              <p className="mt-4 max-w-[56ch] text-body text-fg-secondary">
                If you want to know when that changes, or you are working on a problem that belongs on our list, write
                to us.
              </p>

              <div className="mt-8">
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

const shippingTests = [
  {
    title: "Does it remove real work?",
    body: "If a feature saves a teacher nothing on a Monday morning, it is a demonstration, not a product.",
  },
  {
    title: "Does it survive the field?",
    body: "It has to hold up on the hardware and connection a school actually has - not the one we wish it had.",
  },
  {
    title: "Would we defend it?",
    body: "Anything touching a child's data has to be something we would be comfortable explaining to their parent.",
  },
];
