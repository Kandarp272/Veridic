import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, ButtonLink, Container, DetailRow, Eyebrow, Section, SectionHeading, StatusPill } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { product } from "@/lib/content";
import { site } from "@/lib/site";
import { PipelineInteractive } from "@/components/pipeline-interactive";
import { CapabilitiesInteractive } from "@/components/capabilities-interactive";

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
      <section className="relative overflow-hidden border-b border-hair pt-16 pb-20 md:pt-24 md:pb-28">
        <Container className="relative z-10">
          <Reveal>
            <nav aria-label="Breadcrumb" className="font-mono text-eyebrow text-fg-muted uppercase">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/products" className="transition-colors hover:text-accent-deep">
                    Products
                  </Link>
                </li>
                <li aria-hidden="true" className="text-hair-strong">/</li>
                <li className="text-fg-secondary">{product.name}</li>
              </ol>
            </nav>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StatusPill>{product.status}</StatusPill>
              <p className="font-mono text-xs text-fg-muted">{product.statusDetail}</p>
            </div>

            <h1 className="text-display-lg text-fg mt-6 leading-[1.1]">
              <span className="font-sans font-bold text-fg">{product.name}.</span>{" "}
              <span className="font-serif font-normal text-fg/85">{product.byline}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-body-lg text-fg-secondary leading-relaxed">
              {product.summary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href={site.product.url} external>
                Visit the live site
              </ButtonLink>
              <ButtonLink href="/contact#schools" variant="secondary">
                Apply for the pilot
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* -------------------------------------------------------- capabilities */}
      <Section>
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What it does"
              title="Six jobs, taken off a teacher's day."
              lede="Each of these exists because it was eating time that belonged to teaching."
            />
          </Reveal>

          <Reveal delay={100}>
            <CapabilitiesInteractive />
          </Reveal>
        </Container>
      </Section>

      {/* ------------------------------------------------------------ pipeline */}
      <Section bordered>
        <Container>
          <div className="mb-12 max-w-3xl">
            <Reveal>
              <Eyebrow className="mb-4">How it runs</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">On the device,</span>{" "}
                <span className="font-serif font-normal text-fg/85">in the room.</span>
              </h2>
              <p className="mt-4 text-body-lg text-fg-secondary leading-relaxed">
                The interesting engineering is not the model. It is everything that has to be true for the model
                to be useful at 9:15 in the morning on a connection that may not exist. Scrub through the 4-stage
                pipeline below to inspect the latency, memory footprint, and architectural guarantees at each step.
              </p>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <PipelineInteractive />
          </Reveal>
        </Container>
      </Section>

      {/* ------------------------------------------------------------- privacy */}
      <Section bordered>
        <Container>
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <Reveal>
              <Eyebrow className="mb-4">Biometrics</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">Where we draw</span>{" "}
                <span className="font-serif font-normal text-fg/85">the line.</span>
              </h2>
              <p className="mt-4 max-w-md text-body text-fg-secondary leading-relaxed">
                This is a product that looks at children's faces, so the rules have to be written down before it
                is sold, not after.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <ul className="space-y-4">
                {product.privacyPosition.map((line) => (
                  <li key={line} className="flex gap-4 border-t border-hair pt-4 first:border-0 first:pt-0">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    <p className="text-body text-fg-secondary leading-relaxed">{line}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-small leading-relaxed text-fg-muted">
                The binding details — retention periods, the school's obligations, and how consent is recorded —
                live in the product's own privacy policy and the pilot agreement.{" "}
                <a
                  href={`${site.product.url}/privacy`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-fg underline decoration-hair-strong underline-offset-4 transition-colors hover:text-accent-deep hover:decoration-accent"
                >
                  Read it before you sign anything.
                </a>
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* -------------------------------------------------------------- status */}
      <Section bordered>
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <Reveal>
              <Eyebrow className="mb-4">Status</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">Alpha,</span>{" "}
                <span className="font-serif font-normal text-fg/85">with a first cohort.</span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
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
                    className="text-fg underline decoration-hair-strong underline-offset-4 transition-colors hover:text-accent-deep hover:decoration-accent"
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
            </Reveal>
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
