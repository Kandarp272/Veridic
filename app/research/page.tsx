import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, PullQuote, Section } from "@/components/ui";
import { DrawRule, MaskLine, Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { ResearchSpecimen } from "@/components/research-specimen";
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
      <section className="relative overflow-hidden border-b border-hair pt-8 pb-16 md:pt-16 md:pb-20">
        <Container>
          <div className="inline-flex items-center gap-2 rounded-full border border-hair bg-ink-raised px-3.5 py-1 font-mono text-xs text-accent-deep mb-6">
            <span>Applied AI Research</span>
          </div>
          <MaskLine>
            <h1 className="max-w-[24ch] text-display-lg text-balance text-fg">
              Four problems our products keep forcing us to answer.
            </h1>
          </MaskLine>
          <Reveal delay={0.08}>
            <p className="mt-7 max-w-[58ch] text-body-lg text-fg-secondary">
              We do not run a research agenda next to the product work. The threads below exist because something we
              shipped ran into them and could not get past.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------------ live specimen */}
      <Section bordered band="sunken">
        <Container>
          <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent-deep">The Laboratory Readout</p>
              <h2 className="mt-2 text-title text-fg font-medium">Measuring where the models actually run.</h2>
            </div>
            <p className="text-small text-fg-muted max-w-[42ch]">
              Every metric below is reported from low-cost Android hardware in live pilot classrooms, not cloud benchmarks.
            </p>
          </div>
          <Reveal delay={0.1}>
            <ResearchSpecimen />
          </Reveal>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- areas */}
      <Section bordered>
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between mb-12">
            <h2 className="max-w-[18ch] text-display-lg text-balance text-fg">
              The questions that decide our roadmap.
            </h2>
            <p className="font-mono text-xs text-fg-muted">04 Active Core Threads</p>
          </div>

          <Stagger gap={0.08} className="border-t border-hair">
            {researchThreads.map((thread, index) => (
              <StaggerItem key={thread.slug} index={index} className="group">
                <article id={thread.slug} className="py-10 md:py-14 border-b border-hair">
                  <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-accent-deep">{thread.index} /</span>
                        <h3 className="font-mono text-xs uppercase tracking-wider text-fg-muted">{thread.title}</h3>
                      </div>
                      <PullQuote className="mt-6">{thread.question}</PullQuote>
                    </div>

                    <div className="space-y-6">
                      <p className="text-body-lg text-fg-secondary leading-relaxed">{thread.body}</p>

                      <div className="flex items-start gap-3 rounded-xl border border-hair bg-ink-raised p-4">
                        <span aria-label="In production" className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" />
                        <div>
                          <p className="font-mono text-xs font-semibold text-fg uppercase">In Production</p>
                          <p className="mt-1 text-small text-fg-secondary leading-relaxed">{thread.inProduction}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* ----------------------------------------------------------- publishing */}
      <Section bordered>
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="max-w-[14ch] text-display-lg text-balance text-fg">
                We publish when there is something to say.
              </h2>
              <DrawRule className="mt-8" delay={0.1} />
            </div>

            <div className="max-w-[60ch] space-y-6 text-body-lg text-fg-secondary">
              <p className="drop-cap">
                There is no paper-per-quarter quota here, and no preprint written to look busy. When a thread produces
                a result that is useful to someone outside {site.name} (a method, a dataset, a negative
                result worth knowing), we will put it out in full.
              </p>
              <p>
                In the meantime the honest record of our work is the software. Lab notes will appear on this site as
                they accumulate.
              </p>
              <div className="pt-2">
                <ArrowLink href="/insights">Lab notes</ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------- collaborate */}
      <Section bordered band="sunken">
        <Container>
          <div className="flex flex-col gap-4 mb-12 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="max-w-[18ch] text-display-lg text-balance text-fg">
              Three ways to work on this with us.
            </h2>
            <span className="font-mono text-xs text-fg-muted">Open Collaborations</span>
          </div>

          <Stagger gap={0.06} className="grid gap-x-12 gap-y-12 md:grid-cols-3">
            {collaboration.map((item, index) => (
              <StaggerItem key={item.title} index={index} className="border-t border-hair pt-6">
                <h3 className="text-title text-fg font-medium">{item.title}</h3>
                <p className="mt-3 text-small leading-relaxed text-fg-secondary">{item.body}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.14} className="mt-14">
            <ButtonLink href="/contact">Start a conversation</ButtonLink>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
