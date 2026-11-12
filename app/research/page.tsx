import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, Eyebrow, IndexRow, PullQuote, Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { researchThreads } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research",
  description:
    "The four research threads behind Veridic's products: vision that survives a real classroom, on-device inference, Indian-language speech, and reading a room without watching people.",
  alternates: { canonical: "/research" },
};

const collaboration = [
  {
    title: "Field studies",
    body: "If you run a school, a clinic or a factory floor where our kind of perception would be tested honestly, we would like to talk.",
  },
  {
    title: "Datasets",
    body: "Indian-language speech and low-light classroom imagery are both scarce. We are open to collaborations with clear consent and clear ownership.",
  },
  {
    title: "Open problems",
    body: "If you are working on on-device inference or privacy-preserving vision and think we are asking the wrong question, tell us. That is useful.",
  },
];

export default function ResearchPage() {
  return (
    <>
      {/* ---------------------------------------------------------------- head */}
      <section className="relative overflow-hidden border-b border-hair pt-20 pb-20 md:pt-28 md:pb-28">
        <Container className="relative z-10">
          <Reveal>
            <Eyebrow className="mb-6">RESEARCH</Eyebrow>
            <h1 className="text-display-lg text-fg max-w-4xl text-balance leading-[1.1]">
              <span className="font-sans font-bold text-fg">Four problems</span>{" "}
              <span className="font-serif font-normal text-fg/85">our products keep forcing us to answer properly.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-body-lg text-fg-secondary leading-relaxed">
              We do not run a research agenda next to the product work. The threads below exist because something we
              shipped ran into them and could not get past.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- areas */}
      <Section>
        <Container>
          <Reveal>
            <Eyebrow className="mb-4">01 · ACTIVE THREADS</Eyebrow>
            <h2 className="text-display-md text-fg text-balance leading-[1.12]">
              <span className="font-sans font-bold text-fg">The questions</span>{" "}
              <span className="font-serif font-normal text-fg/85">that decide our roadmap.</span>
            </h2>
          </Reveal>

          <div className="mt-14 divide-y divide-hair">
            {researchThreads.map((thread) => (
              <Reveal key={thread.slug}>
                <article id={thread.slug} className="py-12 md:py-16">
                  <IndexRow
                    index={thread.index}
                    title={thread.title}
                  >
                    <div className="space-y-5">
                      <PullQuote>&ldquo;{thread.question}&rdquo;</PullQuote>
                      
                      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] pt-2">
                        <p className="text-body text-fg-secondary leading-relaxed">
                          {thread.body}
                        </p>
                        
                        <div className="rounded-xl border border-hair bg-ink-soft p-5 self-start">
                          <p className="font-mono text-eyebrow text-accent uppercase font-semibold">Where it shows up</p>
                          <p className="mt-2 text-small text-fg-secondary leading-relaxed">
                            {thread.inProduction}
                          </p>
                        </div>
                      </div>
                    </div>
                  </IndexRow>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- publishing */}
      <Section bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 items-start">
            <Reveal>
              <Eyebrow className="mb-4">02 · PUBLISHING</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">We publish</span>{" "}
                <span className="font-serif font-normal text-fg/85">when there is something to say.</span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <div className="space-y-6 text-body-lg leading-relaxed text-fg-secondary">
                <p className="drop-cap">
                  There is no paper-per-quarter quota here, and no preprint written to look busy. When a thread
                  produces a result that is genuinely useful to someone outside {site.name} — a method, a dataset, a
                  negative result worth knowing — we will put it out in full.
                </p>
                <p>
                  In the meantime the honest record of our work is the software. Lab notes will appear on this site
                  as they accumulate.
                </p>
                <div className="pt-2">
                  <ArrowLink href="/insights">Lab notes</ArrowLink>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- collaborate */}
      <Section bordered>
        <Container>
          <Reveal>
            <Eyebrow className="mb-4">03 · COLLABORATE</Eyebrow>
            <h2 className="text-display-md text-fg text-balance leading-[1.12]">
              <span className="font-sans font-bold text-fg">Three ways</span>{" "}
              <span className="font-serif font-normal text-fg/85">to work on this with us.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {collaboration.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="rounded-2xl border border-hair bg-ink-soft p-8 md:p-9 h-full flex flex-col justify-between hover:border-hair-strong hover:shadow-warm-sm hover:-translate-y-0.5 transition-all duration-200">
                  <div>
                    <h3 className="font-display text-title text-fg">{item.title}</h3>
                    <p className="mt-3 text-body text-fg-secondary leading-relaxed">{item.body}</p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-hair font-mono text-xs text-accent">
                    COLLABORATION TRACK 0{i + 1}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={250}>
            <div className="mt-12">
              <ButtonLink href="/contact">Start a conversation</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
