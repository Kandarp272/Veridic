import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { labNotes } from "@/lib/content";
import { mailtoHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lab notes",
  description:
    "Notes from the Veridic lab: what our research threads produce, published when there is something worth saying.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-hair pt-20 pb-20 md:pt-28 md:pb-28">
        <Container className="relative z-10">
          <Reveal>
            <Eyebrow className="mb-6">LAB NOTES</Eyebrow>
            <h1 className="font-display text-display-lg text-fg max-w-3xl text-balance">
              Notes from the lab.
            </h1>
            <p className="mt-7 max-w-2xl text-body-lg text-fg-secondary leading-relaxed">
              Method notes, negative results and things we learned the hard way. Published when a thread produces
              something worth writing down — not on a schedule.
            </p>
          </Reveal>
        </Container>
      </section>

      <Section>
        <Container>
          {labNotes.length === 0 ? (
            <Reveal>
              <div className="max-w-2xl rounded-2xl border border-hair bg-ink-soft p-8 md:p-12 shadow-warm-sm">
                <p className="font-mono text-eyebrow text-fg-muted uppercase">Nothing published yet</p>
                <h2 className="font-display text-display-md text-fg mt-4">
                  We would rather start late than start with filler.
                </h2>
                <p className="mt-4 text-body text-fg-secondary leading-relaxed">
                  The first notes will cover what the Shikshak Sahayak pilot is teaching us — offline sync in
                  schools with intermittent power, and how enrolment works when a classroom has forty students and
                  fifteen minutes.
                </p>
                <p className="mt-6 text-small text-fg-secondary">
                  Want them when they land? Write to{" "}
                  <a
                    href={mailtoHref("Lab notes")}
                    className="text-fg underline decoration-hair-strong underline-offset-4 transition-colors hover:text-accent-deep hover:decoration-accent"
                  >
                    {site.contact.email}
                  </a>{" "}
                  and we will send them directly.
                </p>
              </div>
            </Reveal>
          ) : (
            <ul className="divide-y divide-hair border-y border-hair">
              {labNotes.map((note) => (
                <li key={note.slug} className="py-8">
                  <Reveal>
                    <article>
                      <p className="font-mono text-eyebrow text-fg-muted uppercase">
                        {note.date} · {note.readingTime}
                      </p>
                      <h2 className="font-display text-title text-fg mt-3">{note.title}</h2>
                      <p className="mt-2.5 max-w-2xl text-body text-fg-secondary leading-relaxed">{note.summary}</p>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
    </>
  );
}
