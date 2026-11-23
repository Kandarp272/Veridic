import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, ButtonLink, Container, Section, StatusPill } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shikshak Sahayak",
  description:
    "Shikshak Sahayak is Veridic&rsquo;s first product, in alpha with a first cohort of pilot schools. The full detail lives on its own site.",
  alternates: { canonical: "/products/shikshak-sahayak" },
  openGraph: {
    title: `Shikshak Sahayak - ${site.name}`,
    description:
      "Shikshak Sahayak is Veridic&rsquo;s first product, in alpha with a first cohort of pilot schools.",
    url: "/products/shikshak-sahayak",
  },
};

export default function ShikshakSahayakPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-hair pt-8 pb-16 md:pt-16 md:pb-20">
        <Container>
          <nav aria-label="Breadcrumb" className="text-small text-fg-muted">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/products" className="transition-colors hover:text-accent-deep">
                  Products
                </Link>
              </li>
              <li aria-hidden="true" className="text-fg-muted">
                /
              </li>
              <li className="text-fg-secondary">Shikshak Sahayak</li>
            </ol>
          </nav>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2">
            <StatusPill>Alpha</StatusPill>
            <p className="text-small text-fg-muted">First cohort of 50 pilot schools, priority to Gujarat.</p>
          </div>

          <h1 className="mt-6 max-w-[20ch] text-display-lg text-balance text-fg">
            Shikshak Sahayak. Veridic&rsquo;s first product.
          </h1>
          <p className="mt-7 max-w-[58ch] text-body-lg text-fg-secondary">
            The demo, FAQ, privacy policy and pilot terms live on its own site.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href={site.product.url} external>
              Visit the product&rsquo;s own site
            </ButtonLink>
            <ButtonLink href="/contact#schools" variant="secondary">
              Ask about a pilot
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ parent / product relationship */}
      <Section bordered>
        <Container>
          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
            <div>
              <h2 className="max-w-[14ch] text-display-lg text-balance text-fg">
                Not the product&rsquo;s site.
              </h2>
              <p className="mt-6 max-w-[48ch] text-body text-fg-secondary">
                This page exists so Veridic can point to its first product honestly &mdash; as a product of the lab,
                not as if Veridic and Shikshak Sahayak are the same thing.
              </p>
            </div>

            <div>
              <div className="border-b border-hair pb-6">
                <p className="text-small font-medium text-accent-deep">The company</p>
                <p className="mt-1 text-body text-fg">Veridic</p>
                <p className="mt-2 text-small text-fg-muted">
                  An applied AI research lab in Ahmedabad. Computer vision, on-device inference and Indian-language
                  speech.
                </p>
              </div>

              <div className="mt-8 border-b border-hair pb-6">
                <p className="text-small font-medium text-accent-deep">Its first product</p>
                <p className="mt-1 text-body text-fg">Shikshak Sahayak</p>
                <p className="mt-2 text-small text-fg-muted">
                  A classroom operating layer for Indian schools, in alpha with a first cohort of pilot schools.
                </p>
              </div>

              <p className="mt-6 max-w-[52ch] text-small leading-relaxed text-fg-muted">
                Schools, teachers and parents should read the product site. This page only points there.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <ArrowLink href={site.product.url} external>
                  The product&rsquo;s own site
                </ArrowLink>
                <ArrowLink href="/contact#schools">Talk to us about a pilot</ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------ where the detail lives */}
      <Section bordered>
        <Container>
          <h2 className="max-w-[18ch] text-display-lg text-balance text-fg">
            Where the classroom-level detail lives.
          </h2>
          <p className="mt-6 max-w-[58ch] text-body text-fg-secondary">
            Classroom flow, the privacy position and the pilot terms are on the product site.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <ArrowLink href={site.product.url} external>
              The product&rsquo;s own site
            </ArrowLink>
            <ArrowLink href={`${site.product.url}/privacy`} external>
              Its privacy policy
            </ArrowLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
