import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, Eyebrow, IndexRow, Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { principles } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Veridic is an applied AI research lab in Ahmedabad, Gujarat. We work on computer vision, on-device inference and Indian-language speech, and ship what survives.",
  alternates: { canonical: "/about" },
};

const facts = [
  ["Based", site.location.label],
  ["Focus", "Applied machine learning, computer vision, speech"],
  ["Products", "Shikshak Sahayak, in alpha"],
  ["Team", "Small, and deliberately so"],
  ["Writing", site.contact.email],
];

const whoWeHearFrom = [
  {
    index: "01",
    title: "Schools",
    body: "Schools who want their classrooms to work better. We deploy alongside teachers and build for low-cost hardware.",
  },
  {
    index: "02",
    title: "Researchers",
    body: "Researchers with a problem that our constraints would make more interesting. Datasets, edge perception, and Indian-language speech.",
  },
  {
    index: "03",
    title: "Engineers",
    body: "Engineers who would rather see their model in a real room than on a leaderboard.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ---------------------------------------------------------------- head */}
      <section className="relative overflow-hidden border-b border-hair pt-20 pb-20 md:pt-28 md:pb-28">
        <Container className="relative z-10">
          <Reveal>
            <Eyebrow className="mb-6">ABOUT</Eyebrow>
            <h1 className="text-display-lg text-fg max-w-4xl text-balance leading-[1.1]">
              <span className="font-sans font-bold text-fg">A small research lab</span>{" "}
              <span className="font-serif font-normal text-fg/85">with a shipping habit.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-body-lg text-fg-secondary leading-relaxed">
              {site.name} is an applied AI research lab in {site.location.label}. We build for the conditions that
              exist here — the hardware, the bandwidth, the languages — and we treat shipping as part of the method
              rather than the reward for it.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- story & facts */}
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 items-start">
            <Reveal>
              <div className="space-y-6 text-body-lg leading-relaxed text-fg-secondary max-w-[64ch]">
                <p className="drop-cap">
                  The lab began with a straightforward observation: a great deal of applied AI in India is built
                  somewhere else, for someone else, and then adapted on arrival. The adaptation is where the value
                  leaks out — a model tuned on ideal footage, an interface that assumes a fast connection, a product
                  that assumes the user reads English comfortably.
                </p>
                <p>
                  So we inverted it. Our research threads start from a place and a problem, and the constraint is
                  never negotiable. That is why on-device inference is a research topic here rather than an
                  optimisation pass, and why speech work includes the way people actually switch languages
                  mid-sentence.
                </p>
                <p>
                  The commercial side follows the same logic. We sell products to the people who use them, not
                  research hours to whoever will fund them. It keeps the work honest: if it does not survive contact
                  with a real room, it does not survive here either.
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-2xl border border-hair bg-ink-soft p-8 shadow-warm-sm">
                <p className="font-mono text-eyebrow text-fg-muted uppercase tracking-wider">Company Information</p>
                <dl className="mt-6 divide-y divide-hair">
                  {facts.map(([label, value]) => (
                    <div key={label} className="py-4 first:pt-0 last:pb-0 grid grid-cols-[6rem_1fr] gap-4 items-baseline">
                      <dt className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">{label}</dt>
                      <dd className="text-body font-medium text-fg">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 pt-4 border-t border-hair text-xs leading-relaxed text-fg-muted">
                  Company registration details are available on request and appear on every invoice we issue.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- principles */}
      <Section bordered>
        <Container>
          <Reveal>
            <Eyebrow className="mb-4">02 · OPERATING PRINCIPLES</Eyebrow>
            <h2 className="text-display-md text-fg text-balance leading-[1.12]">
              <span className="font-sans font-bold text-fg">What we hold to.</span>{" "}
              <span className="font-serif font-normal text-fg/85">Operating discipline for real-world deployment.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-px bg-hair sm:grid-cols-2 rounded-2xl overflow-hidden border border-hair">
            {principles.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 70}>
                <div className="bg-ink p-8 md:p-10 h-full flex flex-col justify-between hover:bg-ink-soft transition-colors duration-200">
                  <div>
                    <span className="font-serif text-4xl text-accent font-light">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-title text-fg mt-4">{principle.title}</h3>
                    <p className="mt-3 text-body text-fg-secondary leading-relaxed">
                      {principle.body}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-hair font-mono text-eyebrow text-fg-muted flex items-center justify-between">
                    <span>OPERATING PRINCIPLE</span>
                    <span className="text-accent font-semibold">NON-NEGOTIABLE</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- working with us */}
      <Section bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 items-start">
            <Reveal>
              <Eyebrow className="mb-4">03 · WORKING WITH US</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">The people</span>{" "}
                <span className="font-serif font-normal text-fg/85">we want to hear from.</span>
              </h2>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <ButtonLink href="/contact">Talk to us</ButtonLink>
                <ArrowLink href="/careers">Open positions</ArrowLink>
              </div>
            </Reveal>

            <div>
              {whoWeHearFrom.map((item, i) => (
                <Reveal key={item.title} delay={i * 70}>
                  <IndexRow
                    index={item.index}
                    title={item.title}
                  >
                    <p className="text-body text-fg-secondary leading-relaxed">{item.body}</p>
                  </IndexRow>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
