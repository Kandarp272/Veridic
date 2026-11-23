import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, IndexRow, Section } from "@/components/ui";
import { DrawRule, MaskLine, Reveal, Stagger, StaggerItem } from "@/components/motion-primitives";
import { principles } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Veridic is an applied AI research lab in Ahmedabad, Gujarat. We build sovereign on-device perception and language models for Indian conditions, and ship what survives.",
  alternates: { canonical: "/about" },
};

const facts = [
  ["Entity", site.name],
  ["Headquarters", site.location.label],
  ["Coordinates", "23.02° N, 72.57° E"],
  ["Focus", "On-device inference, wild vision, vernacular speech"],
  ["First Product", "Shikshak Sahayak (Alpha · 50 Pilot Schools)"],
  ["Discipline", "Applied AI Research Lab"],
  ["Contact", site.contact.email],
];

const whoWeHearFrom = [
  {
    title: "Schools & Educational Boards",
    body: "Institutions that need classroom workflows to run reliably on existing budget hardware, without cloud dependence or student surveillance.",
  },
  {
    title: "Researchers & Applied Scientists",
    body: "Collaborators exploring extreme quantization, mobile neural processors, edge perception, and Indian-language acoustic code-switching.",
  },
  {
    title: "Engineers & Systems Builders",
    body: "Applied ML and mobile systems engineers who would rather see their model running inside forty real classrooms on a Monday morning than on a synthetic benchmark.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ---------------------------------------------------------------- head */}
      <section className="relative overflow-hidden border-b border-hair pt-8 pb-16 md:pt-16 md:pb-20">
        <Container>
          <div className="inline-flex items-center gap-2 rounded-full border border-hair bg-ink-raised px-3.5 py-1 font-mono text-xs text-accent-deep mb-6">
            <span>Sovereign Applied AI Lab</span>
          </div>
          <MaskLine>
            <h1 className="max-w-[22ch] text-display-lg text-balance text-fg">
              A small research lab with a shipping habit.
            </h1>
          </MaskLine>
          <Reveal delay={0.08}>
            <p className="mt-7 max-w-[62ch] text-body-lg text-fg-secondary leading-relaxed">
              {site.name} is an applied AI research lab in {site.location.label}. We build for the physical conditions
              that exist here (the hardware, the bandwidth, the mixed languages) and we treat shipping to real rooms
              as part of the scientific method rather than the reward for it.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------- story & facts (The Lab) */}
      <Section bordered>
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            {/* Ruled story column */}
            <div className="relative border-l border-hair pl-6 sm:pl-8 space-y-7 text-body-lg text-fg-secondary">
              <div className="flex items-center gap-2 font-mono text-xs text-accent-deep uppercase tracking-wider mb-2">
                <span>01 / The Founding Premise</span>
              </div>

              <p className="drop-cap text-fg">
                The lab began with a straightforward observation: a great deal of applied AI in India is built
                somewhere else, for someone else, and then adapted on arrival. The adaptation is where the value leaks
                out: a model tuned on ideal studio footage, an interface that assumes an uninterrupted 5G connection, or a
                product that assumes the user speaks clean standardized English.
              </p>

              <p>
                So we inverted it. Our research threads start from a place and a problem, and the physical constraint is
                never negotiable. That is why on-device inference is a core research topic here rather than an
                after-the-fact optimization pass, and why speech work is engineered for the way Indians actually switch
                between Hindi, Gujarati, and English inside a single sentence.
              </p>

              <div className="my-8 rounded-xl border border-hair bg-ink-sunken p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-accent-deep font-semibold mb-2">The Sovereign Stance</p>
                <p className="font-display text-display-md text-fg italic leading-snug">
                  &ldquo;India cannot build its institutional future on rented intelligence from foreign cloud servers.&rdquo;
                </p>
                <p className="mt-3 text-small text-fg-muted">
                  First-principles engineering means solving for the ground truth: budget Android hardware, un-airconditioned rooms, and intermittent power.
                </p>
              </div>

              <p>
                The commercial discipline follows the same logic. We sell software to the people who use it, not research
                hours to whoever will fund them. It keeps the work honest: if it does not survive contact with a real
                room on a Monday morning, it does not survive inside this lab.
              </p>
            </div>

            {/* Facts column settling against ruled structure */}
            <div className="border-t border-hair pt-6 lg:border-t-0 lg:pt-0">
              <div className="rounded-2xl border border-hair bg-ink-raised p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-hair pb-4">
                  <h2 className="text-title text-fg font-medium">The company, briefly</h2>
                  <span className="font-mono text-xs text-accent-deep">RECORD</span>
                </div>

                <Stagger gap={0.04} className="mt-6">
                  {facts.map(([label, value], index) => (
                    <StaggerItem
                      key={label}
                      index={index}
                      className="grid grid-cols-[7rem_1fr] items-baseline gap-4 border-t border-hair py-3.5"
                    >
                      <dt className="font-mono text-xs text-fg-muted">{label}</dt>
                      <dd className="text-small font-medium text-fg break-words">{value}</dd>
                    </StaggerItem>
                  ))}
                </Stagger>

                <p className="mt-8 border-t border-hair pt-4 text-xs leading-relaxed text-fg-muted">
                  Company registration details are available on request and appear on every invoice we issue.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------- founder & leadership */}
      <Section bordered band="sunken">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent-deep">Leadership & Vision</p>
              <h2 className="mt-3 text-display-lg text-balance text-fg">
                Built from Ahmedabad for the country.
              </h2>
              <DrawRule className="mt-8" delay={0.1} />
            </div>

            <div className="rounded-2xl border border-hair-strong bg-paper p-8 shadow-warm-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hair pb-4">
                <div>
                  <h3 className="text-display-md text-fg font-display">{site.founder.name}</h3>
                  <p className="mt-1 font-mono text-xs text-accent-deep font-semibold">{site.founder.title}</p>
                </div>
                <span className="font-mono text-xs text-fg-muted">{site.location.label}</span>
              </div>

              <blockquote className="mt-6 text-body-lg text-fg-secondary italic font-display leading-relaxed">
                &ldquo;When you build for the real room instead of the benchmark leaderboard, you stop making excuses for poor lighting, low-end processors, and mixed languages. You simply engineer software that refuses to fail.&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-6 pt-4 border-t border-hair">
                <ArrowLink href="/contact">Direct enquiry</ArrowLink>
                <ArrowLink href="/products/shikshak-sahayak">Explore Shikshak Sahayak</ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------- principles */}
      <Section bordered>
        <Container>
          <div className="flex flex-col gap-4 mb-14 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="max-w-[20ch] text-display-lg text-balance text-fg">
              What we hold to.
            </h2>
            <span className="font-mono text-xs text-fg-muted">04 Engineering Tenets</span>
          </div>

          <Stagger gap={0.06} className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, index) => (
              <StaggerItem key={principle.title} index={index} className="border-t border-hair pt-6">
                <span className="font-mono text-xs font-semibold text-accent-deep">0{index + 1} /</span>
                <h3 className="mt-3 text-title text-fg font-medium">{principle.title}</h3>
                <p className="mt-3 text-small leading-relaxed text-fg-secondary">{principle.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* -------------------------------------------------- working with us */}
      <Section bordered band="sunken">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="max-w-[14ch] text-display-lg text-balance text-fg">
                The people we want to hear from.
              </h2>
              <p className="mt-4 max-w-[38ch] text-body text-fg-secondary">
                We are deliberate about who we partner with. Every collaboration must test our models against the physical world.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <ButtonLink href="/contact">Talk to us</ButtonLink>
                <ArrowLink href="/careers">Open positions</ArrowLink>
              </div>
            </div>

            <div className="border-b border-hair">
              {whoWeHearFrom.map((item) => (
                <IndexRow key={item.title} title={item.title}>
                  <p className="text-fg-secondary leading-relaxed">{item.body}</p>
                </IndexRow>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
