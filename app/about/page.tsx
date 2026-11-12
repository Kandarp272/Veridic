import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, DetailRow, Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Horizon } from "@/components/horizon";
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

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-hair">
        <Horizon strength={0.75} />
        <Container className="relative z-10 pb-28 pt-20 md:pt-28">
          <Eyebrow className="animate-rise">About</Eyebrow>
          <h1 className="text-display-1 animate-rise mt-8 max-w-4xl text-balance" style={{ animationDelay: "80ms" }}>
            A small lab with a shipping habit.
          </h1>
          <p className="text-lede animate-rise mt-7 max-w-2xl text-fg-secondary" style={{ animationDelay: "160ms" }}>
            {site.name} is an applied AI research lab in {site.location.label}. We build for the conditions that
            exist here — the hardware, the bandwidth, the languages — and we treat shipping as part of the method
            rather than the reward for it.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-12 md:grid-cols-[1fr_0.8fr] md:gap-20">
            <div className="reveal space-y-6 text-[1.0625rem] leading-relaxed text-fg-secondary">
              <p>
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

            <div className="reveal">
              <dl className="rounded-xl border border-hair bg-ink-raised p-7">
                <p className="text-micro text-fg-muted">Company</p>
                <div className="mt-5 space-y-5">
                  {facts.map(([label, value]) => (
                    <div key={label} className="grid gap-1 border-t border-hair pt-5 first:border-0 first:pt-0">
                      <dt className="text-xs uppercase tracking-[0.14em] text-fg-muted">{label}</dt>
                      <dd className="text-sm leading-relaxed text-fg-secondary">{value}</dd>
                    </div>
                  ))}
                </div>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-fg-muted">
                Company registration details are available on request and appear on every invoice we issue.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeading eyebrow="Operating principles" title="What we hold to." className="reveal" />

          <div className="mt-14">
            {principles.map((principle, i) => (
              <DetailRow key={principle.title} index={String(i + 1).padStart(2, "0")} title={principle.title}>
                {principle.body}
              </DetailRow>
            ))}
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="reveal grid gap-10 md:grid-cols-[0.75fr_1fr] md:gap-20">
            <div>
              <Eyebrow className="mb-7">Working with us</Eyebrow>
              <h2 className="text-display-2 text-balance">The people we want to hear from.</h2>
            </div>
            <div className="space-y-5 text-[1.0625rem] leading-relaxed text-fg-secondary">
              <p>
                Schools who want their classrooms to work better. Researchers with a problem that our constraints
                would make more interesting. Engineers who would rather see their model in a real room than on a
                leaderboard.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <ButtonLink href="/contact">Talk to us</ButtonLink>
                <ArrowLink href="/careers">Open positions</ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
