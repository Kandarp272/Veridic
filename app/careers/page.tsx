import type { Metadata } from "next";
import { Container, Eyebrow, IndexRow, Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ApplyForm } from "@/components/forms";
import { hiring } from "@/lib/content";
import { mailtoHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Veridic hires ahead of the org chart: applied ML, mobile and frontend, and field deployment in Ahmedabad. No take-home puzzles — a paid piece of real work instead.",
  alternates: { canonical: "/careers" },
};

const jobPostingsSchema = hiring.lookingFor.map((role) => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: role.title,
  description: role.body,
  employmentType: "FULL_TIME",
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: "IN",
    },
  },
  hiringOrganization: {
    "@type": "Organization",
    name: site.name,
    sameAs: site.url,
  },
  datePosted: "2026-11-01",
}));

export default function CareersPage() {
  return (
    <>
      {/* ---------------------------------------------------------------- head */}
      <section className="relative overflow-hidden border-b border-hair pt-20 pb-20 md:pt-28 md:pb-28">
        <Container className="relative z-10">
          <Reveal>
            <Eyebrow className="mb-6">CAREERS</Eyebrow>
            <h1 className="text-display-lg text-fg max-w-3xl text-balance leading-[1.1]">
              <span className="font-sans font-bold text-fg">Hire ahead</span>{" "}
              <span className="font-serif font-normal text-fg/85">of the org chart.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-body-lg text-fg-secondary leading-relaxed">
              {hiring.intro}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- roles */}
      <Section>
        <Container>
          <Reveal>
            <Eyebrow className="mb-4">01 · ROLES</Eyebrow>
            <h2 className="text-display-md text-fg text-balance leading-[1.12]">
              <span className="font-sans font-bold text-fg">Three kinds of people</span>{" "}
              <span className="font-serif font-normal text-fg/85">we build with.</span>
            </h2>
          </Reveal>

          <div className="mt-14 divide-y divide-hair">
            {hiring.lookingFor.map((role, i) => (
              <Reveal key={role.title} delay={i * 80}>
                <IndexRow
                  index={String(i + 1).padStart(2, "0")}
                  title={role.title}
                >
                  <p className="text-body text-fg-secondary leading-relaxed">{role.body}</p>
                </IndexRow>
              </Reveal>
            ))}
          </div>

          <Reveal delay={250}>
            <p className="mt-10 max-w-2xl text-small leading-relaxed text-fg-muted italic border-l-2 border-hair-strong pl-4">
              {hiring.note}
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- timeline */}
      <Section bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 items-start">
            <Reveal>
              <Eyebrow className="mb-4">02 · THE PROCESS</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">Four steps,</span>{" "}
                <span className="font-serif font-normal text-fg/85">no puzzles.</span>
              </h2>
              <p className="mt-6 max-w-md text-body text-fg-secondary leading-relaxed">
                We do not use whiteboard puzzles, and we do not ask for free work. If we want to see how you
                build, we pay for a scoped piece of it.
              </p>
            </Reveal>

            {/* Timeline with hairline spine and terracotta nodes */}
            <div className="relative pl-8 sm:pl-10">
              {/* Hairline spine */}
              <div className="absolute left-3 top-3 bottom-6 w-px bg-hair-strong" aria-hidden="true" />

              <div className="space-y-12">
                {hiring.process.map((stage, i) => (
                  <Reveal key={stage.step} delay={i * 80}>
                    <div className="relative group">
                      {/* Terracotta node */}
                      <div className="absolute -left-8 sm:-left-10 top-1.5 size-6 rounded-full border-2 border-ink bg-ink-soft flex items-center justify-center ring-2 ring-hair-strong group-hover:ring-accent transition-all">
                        <span className="size-2 rounded-full bg-accent" />
                      </div>

                      <div>
                        <span className="font-mono text-eyebrow text-accent uppercase font-semibold">
                          STEP 0{i + 1}
                        </span>
                        <h3 className="font-display text-title text-fg mt-1">
                          {stage.step}
                        </h3>
                        <p className="mt-2 max-w-lg text-body text-fg-secondary leading-relaxed">
                          {stage.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- apply form */}
      <Section bordered id="apply">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 items-start">
            <Reveal>
              <Eyebrow className="mb-4">03 · APPLY</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">No role listed?</span>{" "}
                <span className="font-serif font-normal text-fg/85">Apply anyway.</span>
              </h2>
              <p className="mt-6 max-w-md text-body text-fg-secondary leading-relaxed">
                We keep a general pool and read it before we write a job description. A link to something you have
                built is worth more than a formatted CV.
              </p>
              <p className="mt-6 max-w-md text-small leading-relaxed text-fg-muted">
                Prefer email? Write to{" "}
                <a
                  href={mailtoHref("Application")}
                  className="text-fg-secondary underline decoration-hair-strong underline-offset-4 hover:text-accent-deep hover:decoration-accent transition-colors"
                >
                  {site.contact.email}
                </a>{" "}
                with the same information.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-2xl border border-hair bg-ink-soft p-8 md:p-10 shadow-warm-sm">
                <ApplyForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingsSchema) }}
      />
    </>
  );
}
