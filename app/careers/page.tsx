import type { Metadata } from "next";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui";
import { Horizon } from "@/components/horizon";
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
      <section className="relative overflow-hidden border-b border-hair">
        <Horizon strength={0.75} />
        <Container className="relative z-10 pb-24 pt-20 md:pt-28">
          <Eyebrow className="animate-rise">Careers</Eyebrow>
          <h1 className="text-display-1 animate-rise mt-8 max-w-3xl text-balance" style={{ animationDelay: "80ms" }}>
            Hire ahead of the org chart.
          </h1>
          <p className="text-lede animate-rise mt-7 max-w-2xl text-fg-secondary" style={{ animationDelay: "160ms" }}>
            {hiring.intro}
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <SectionHeading eyebrow="Who we are looking for" title="Three kinds of people." className="reveal" />

          <div className="stagger mt-14 grid gap-px bg-hair md:grid-cols-3">
            {hiring.lookingFor.map((role) => (
              <div key={role.title} className="reveal bg-ink p-8 md:p-9">
                <h3 className="text-base font-medium text-fg">{role.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary">{role.body}</p>
              </div>
            ))}
          </div>

          <p className="reveal mt-8 max-w-2xl text-sm leading-relaxed text-fg-muted">{hiring.note}</p>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="grid gap-12 md:grid-cols-[0.7fr_1fr] md:gap-20">
            <div className="reveal">
              <Eyebrow className="mb-7">The process</Eyebrow>
              <h2 className="text-display-2 text-balance">Four steps, no puzzles.</h2>
              <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-fg-secondary">
                We do not use whiteboard puzzles, and we do not ask for free work. If we want to see how you
                build, we pay for a scoped piece of it.
              </p>
            </div>

            <ol className="reveal">
              {hiring.process.map((stage, i) => (
                <li key={stage.step} className="grid gap-3 border-t border-hair py-7 last:border-b md:grid-cols-[3rem_1fr]">
                  <p className="text-micro text-fg-muted">{String(i + 1).padStart(2, "0")}</p>
                  <div>
                    <h3 className="text-base font-medium text-fg">{stage.step}</h3>
                    <p className="mt-2 max-w-lg text-[0.9375rem] leading-relaxed text-fg-secondary">{stage.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section bordered id="apply">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="reveal">
              <Eyebrow className="mb-7">Apply</Eyebrow>
              <h2 className="text-display-2 text-balance">No role listed? Apply anyway.</h2>
              <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-fg-secondary">
                We keep a general pool and read it before we write a job description. A link to something you have
                built is worth more than a formatted CV.
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-fg-muted">
                Prefer email? Write to{" "}
                <a
                  href={mailtoHref("Application")}
                  className="text-fg-secondary underline decoration-white/25 underline-offset-4 hover:text-fg"
                >
                  {site.contact.email}
                </a>{" "}
                with the same information.
              </p>
            </div>

            <div className="reveal">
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
