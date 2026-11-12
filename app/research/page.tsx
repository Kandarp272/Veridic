import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Horizon } from "@/components/horizon";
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
      <section className="relative overflow-hidden border-b border-hair">
        <Horizon strength={0.75} />
        <Container className="relative z-10 pb-28 pt-20 md:pt-28">
          <Eyebrow className="animate-rise">Research</Eyebrow>
          <h1 className="text-display-1 animate-rise mt-8 max-w-4xl text-balance" style={{ animationDelay: "80ms" }}>
            The questions our products keep asking.
          </h1>
          <p className="text-lede animate-rise mt-7 max-w-2xl text-fg-secondary" style={{ animationDelay: "160ms" }}>
            We do not run a research agenda next to the product work. The threads below exist because something we
            shipped ran into them and could not get past.
          </p>
        </Container>
      </section>

      <Section>
        <Container className="stagger">
          {researchThreads.map((thread) => (
            <article
              key={thread.slug}
              id={thread.slug}
              className="reveal grid gap-8 border-t border-hair py-14 last:border-b md:grid-cols-[0.8fr_1fr] md:gap-20"
            >
              <div>
                <p className="text-micro text-fg-muted">{thread.index}</p>
                <h2 className="text-display-2 mt-6 text-balance">{thread.title}</h2>
                <p className="mt-6 border-l border-hair-strong pl-5 text-[1.0625rem] italic leading-relaxed text-fg-secondary">
                  {thread.question}
                </p>
              </div>

              <div className="grid content-start gap-6">
                <p className="max-w-xl text-[1.0625rem] leading-relaxed text-fg-secondary">{thread.body}</p>
                <div className="rounded-xl border border-hair bg-ink-raised p-6">
                  <p className="text-micro text-fg-muted">Where it shows up</p>
                  <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-fg-secondary">
                    {thread.inProduction}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.75fr_1fr] md:gap-20">
            <div className="reveal">
              <Eyebrow className="mb-7">Publishing</Eyebrow>
              <h2 className="text-display-2 text-balance">We publish when there is something to say.</h2>
            </div>
            <div className="reveal space-y-5 text-[1.0625rem] leading-relaxed text-fg-secondary">
              <p>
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
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeading
            eyebrow="Collaborate"
            title="Three ways to work on this with us."
            className="reveal"
          />

          <div className="stagger mt-14 grid gap-px bg-hair md:grid-cols-3">
            {collaboration.map((item) => (
              <div key={item.title} className="reveal bg-ink p-8 md:p-9">
                <h3 className="text-base font-medium text-fg">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <ButtonLink href="/contact">Start a conversation</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
