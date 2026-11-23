import type { Metadata } from "next";
import { Container, Section } from "@/components/ui";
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
      <section className="relative overflow-hidden border-b border-hair pt-8 pb-16 md:pt-16 md:pb-20">
        <Container>
          <h1 className="max-w-[12ch] text-display-lg text-balance text-fg">Notes from the lab.</h1>
          <p className="mt-7 max-w-[58ch] text-body-lg text-fg-secondary">
            Method notes, negative results and things we learned the hard way. Published when a thread produces
            something worth writing down, not on a schedule.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          {labNotes.length === 0 ? (
            <div className="max-w-[52ch]">
              <h2 className="text-display-md text-balance text-fg">
                We would rather start late than start with filler.
              </h2>
              <p className="mt-5 text-body text-fg-secondary">
                The first notes will cover what the Veridic lab is learning in the field: offline sync in schools with
                intermittent power, and what enrolment looks like when a classroom has forty students and fifteen
                minutes.
              </p>
              <p className="mt-8 border-t border-hair pt-5 text-small text-fg-secondary">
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
          ) : (
            <ul className="border-b border-hair">
              {labNotes.map((note) => (
                <li key={note.slug} className="border-t border-hair py-8">
                  <article>
                    <p className="text-small text-fg-muted">
                      {note.date} · {note.readingTime}
                    </p>
                    <h2 className="mt-2 text-title text-fg">{note.title}</h2>
                    <p className="mt-2 max-w-[58ch] text-body text-fg-secondary">{note.summary}</p>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>
    </>
  );
}
