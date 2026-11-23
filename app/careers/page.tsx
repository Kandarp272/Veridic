import type { Metadata } from "next";
import { Container, IndexRow, Section } from "@/components/ui";
import { ApplyForm } from "@/components/forms";
import { hiring } from "@/lib/content";
import { mailtoHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Veridic hires ahead of the org chart: applied ML, mobile and frontend, and field deployment in Ahmedabad. No take-home puzzles - a paid piece of real work instead.",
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
      <section className="relative overflow-hidden border-b border-hair pt-8 pb-16 md:pt-16 md:pb-20">
        <Container>
          <h1 className="max-w-[18ch] text-display-lg text-balance text-fg">Hire ahead of the org chart.</h1>
          <p className="mt-7 max-w-[58ch] text-body-lg text-fg-secondary">{hiring.intro}</p>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- roles */}
      <Section>
        <Container>
          <h2 className="max-w-[18ch] text-display-lg text-balance text-fg">
            Three kinds of people we build with.
          </h2>

          <div className="mt-16 border-b border-hair">
            {hiring.lookingFor.map((role) => (
              <IndexRow key={role.title} title={role.title}>
                <p>{role.body}</p>
              </IndexRow>
            ))}
          </div>

          <p className="mt-10 max-w-[56ch] border-t border-hair pt-5 text-small leading-relaxed text-fg-muted">
            {hiring.note}
          </p>
        </Container>
      </Section>

      {/* ------------------------------------------------------------- timeline */}
      <Section bordered>
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 className="max-w-[12ch] text-display-lg text-balance text-fg">Four steps, no puzzles.</h2>
              <p className="mt-6 max-w-[40ch] text-body text-fg-secondary">
                We do not use whiteboard puzzles, and we do not ask for free work. If we want to see how you build, we
                pay for a scoped piece of it.
              </p>
            </div>

            <ol className="relative border-l border-hair pl-8 sm:pl-10">
              {hiring.process.map((stage, i) => (
                <li key={stage.step} className="relative pb-12 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.22rem] top-[0.55rem] size-1.5 rounded-full bg-accent sm:-left-[2.72rem]"
                  />
                  <span className="text-data tabular-nums text-fg-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-title text-fg">{stage.step}</h3>
                  <p className="mt-2 max-w-[48ch] text-small leading-relaxed text-fg-secondary">{stage.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* ----------------------------------------------------------- apply form */}
      <Section bordered id="apply">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <h2 className="max-w-[12ch] text-display-lg text-balance text-fg">No role listed? Apply anyway.</h2>
              <p className="mt-6 max-w-[40ch] text-body text-fg-secondary">
                We keep a general pool and read it before we write a job description. A link to something you have
                built is worth more than a formatted CV.
              </p>
              <p className="mt-6 max-w-[40ch] text-small leading-relaxed text-fg-muted">
                Prefer email? Write to{" "}
                <a
                  href={mailtoHref("Application")}
                  className="text-fg-secondary underline decoration-hair-strong underline-offset-4 transition-colors hover:text-accent-deep hover:decoration-accent"
                >
                  {site.contact.email}
                </a>{" "}
                with the same information.
              </p>
            </div>

            <div className="border-t border-hair pt-8">
              <ApplyForm />
            </div>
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
