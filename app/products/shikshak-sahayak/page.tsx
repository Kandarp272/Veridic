import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, ButtonLink, Container, DetailRow, Eyebrow, Section, SectionHeading, StatusPill } from "@/components/ui";
import { Horizon } from "@/components/horizon";
import { product } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: product.name,
  description:
    "Shikshak Sahayak is Veridic's classroom layer for Indian schools: face-based attendance, syllabus-aligned content generation, an engagement signal, and lecture capture — all working offline.",
  alternates: { canonical: "/products/shikshak-sahayak" },
  openGraph: {
    title: `${product.name} — ${site.name}`,
    description: product.summary,
    url: "/products/shikshak-sahayak",
  },
};

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: product.name,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Android",
  description: product.summary,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    availability: "https://schema.org/LimitedAvailability",
  },
  author: {
    "@type": "Organization",
    name: site.name,
    url: site.url,
  },
};

export default function ShikshakSahayakPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-hair">
        <Horizon strength={0.8} />
        <Container className="relative z-10 pb-24 pt-16 md:pt-24">
          <nav aria-label="Breadcrumb" className="text-micro text-fg-muted">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/products" className="transition-colors hover:text-fg">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-fg-secondary">{product.name}</li>
            </ol>
          </nav>

          <div className="animate-rise mt-10 flex flex-wrap items-center gap-3">
            <StatusPill>{product.status}</StatusPill>
            <p className="text-micro text-fg-muted">{product.statusDetail}</p>
          </div>

          <h1 className="text-display-1 animate-rise mt-7" style={{ animationDelay: "60ms" }}>
            {product.name}
          </h1>
          <p className="animate-rise mt-5 max-w-2xl text-display-3 text-fg-secondary" style={{ animationDelay: "120ms" }}>
            {product.byline}
          </p>
          <p className="text-lede animate-rise mt-7 max-w-2xl text-fg-secondary" style={{ animationDelay: "180ms" }}>
            {product.summary}
          </p>

          <div className="animate-rise mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "240ms" }}>
            <ButtonLink href={site.product.url} external>
              Visit the live site
            </ButtonLink>
            <ButtonLink href="/contact#schools" variant="secondary">
              Apply for the pilot
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* -------------------------------------------------------- capabilities */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="What it does"
            title="Six jobs, taken off a teacher's day."
            lede="Each of these exists because it was eating time that belonged to teaching."
            className="reveal"
          />

          <div className="stagger mt-14 grid gap-px bg-hair sm:grid-cols-2 lg:grid-cols-3">
            {product.capabilities.map((capability) => (
              <div key={capability.title} className="reveal bg-ink p-7 md:p-8">
                <h3 className="text-base font-medium text-fg">{capability.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary">{capability.body}</p>
                <p className="mt-4 border-t border-hair pt-4 text-sm leading-relaxed text-fg-muted">
                  {capability.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------ pipeline */}
      <Section bordered>
        <Container>
          <div className="grid gap-12 md:grid-cols-[0.75fr_1fr] md:gap-20">
            <div className="reveal">
              <Eyebrow className="mb-7">How it runs</Eyebrow>
              <h2 className="text-display-2 text-balance">On the device, in the room.</h2>
              <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-fg-secondary">
                The interesting engineering is not the model. It is everything that has to be true for the model
                to be useful at 9:15 in the morning on a connection that may not exist.
              </p>
            </div>

            <ol className="reveal">
              {product.pipeline.map((stage, i) => (
                <li key={stage.step} className="grid gap-3 border-t border-hair py-7 last:border-b md:grid-cols-[3rem_1fr]">
                  <p className="text-micro text-fg-muted">{String(i + 1).padStart(2, "0")}</p>
                  <div>
                    <h3 className="text-base font-medium text-fg">{stage.step}</h3>
                    <p className="mt-2 max-w-lg text-[0.9375rem] leading-relaxed text-fg-secondary">{stage.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------- privacy */}
      <Section bordered>
        <Container>
          <div className="grid gap-12 md:grid-cols-[0.75fr_1fr] md:gap-20">
            <div className="reveal">
              <Eyebrow className="mb-7">Biometrics</Eyebrow>
              <h2 className="text-display-2 text-balance">Where we draw the line.</h2>
              <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-fg-secondary">
                This is a product that looks at children's faces, so the rules have to be written down before it
                is sold, not after.
              </p>
            </div>

            <div className="reveal">
              <ul className="space-y-4">
                {product.privacyPosition.map((line) => (
                  <li key={line} className="flex gap-4 border-t border-hair pt-4 first:border-0 first:pt-0">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-white/50" />
                    <p className="text-[0.9375rem] leading-relaxed text-fg-secondary">{line}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-sm leading-relaxed text-fg-muted">
                The binding details — retention periods, the school's obligations, and how consent is recorded —
                live in the product's own privacy policy and the pilot agreement.{" "}
                <a
                  href={`${site.product.url}/privacy`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-fg underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white/80"
                >
                  Read it before you sign anything.
                </a>
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* -------------------------------------------------------------- status */}
      <Section bordered>
        <Container>
          <div className="reveal grid gap-10 md:grid-cols-[0.75fr_1fr] md:gap-20">
            <div>
              <Eyebrow className="mb-7">Status</Eyebrow>
              <h2 className="text-display-2 text-balance">Alpha, with a first cohort.</h2>
            </div>
            <div>
              <DetailRow title="Stage">
                In alpha. Free for pilot schools for the duration of the programme.
              </DetailRow>
              <DetailRow title="Who first">
                Fifty schools to begin with, priority to Gujarat. The product is being shaped by what those
                schools report, not by a roadmap written in an office.
              </DetailRow>
              <DetailRow title="What we expect to change">
                Features will move. If you need a frozen, guaranteed-forever product today, this is not it yet —
                and we would rather say so.
              </DetailRow>
              <DetailRow title="Where the product lives">
                <a
                  href={site.product.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-fg underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white/80"
                >
                  {site.product.url.replace(/^https?:\/\//, "")}
                </a>{" "}
                — with its own demo console, FAQ and privacy policy.
              </DetailRow>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <ArrowLink href="/contact#schools">Talk to us about a pilot</ArrowLink>
                <ArrowLink href="/products">All products</ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
      />
    </>
  );
}
