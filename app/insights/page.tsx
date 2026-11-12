import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui";
import { Horizon } from "@/components/horizon";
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
      <section className="relative overflow-hidden border-b border-hair">
        <Horizon strength={0.65} />
        <Container className="relative z-10 pb-28 pt-20 md:pt-28">
          <Eyebrow className="animate-rise">Lab notes</Eyebrow>
          <h1 className="text-display-1 animate-rise mt-8 max-w-3xl text-balance" style={{ animationDelay: "80ms" }}>
            Notes from the lab.
          </h1>
          <p className="text-lede animate-rise mt-7 max-w-2xl text-fg-secondary" style={{ animationDelay: "160ms" }}>
            Method notes, negative results and things we learned the hard way. Published when a thread produces
            something worth writing down — not on a schedule.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          {labNotes.length === 0 ? (
            <div className="reveal max-w-2xl rounded-2xl border border-hair bg-ink-raised p-8 md:p-12">
              <p className="text-micro text-fg-muted">Nothing published yet</p>
              <h2 className="text-display-3 mt-5">We would rather start late than start with filler.</h2>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-fg-secondary">
                The first notes will cover what the Shikshak Sahayak pilot is teaching us — offline sync in
                schools with intermittent power, and how enrolment works when a classroom has forty students and
                fifteen minutes.
              </p>
              <p className="mt-6 text-sm text-fg-secondary">
                Want them when they land? Write to{" "}
                <a
                  href={mailtoHref("Lab notes")}
                  className="text-fg underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white/80"
                >
                  {site.contact.email}
                </a>{" "}
                and we will send them directly.
              </p>
            </div>
          ) : (
            <ul>
              {labNotes.map((note) => (
                <li key={note.slug} className="reveal border-t border-hair py-8 last:border-b">
                  <article>
                    <p className="text-micro text-fg-muted">
                      {note.date} · {note.readingTime}
                    </p>
                    {/* Titles stay unlinked until an /insights/[slug] route exists,
                        so the site never links to a 404. */}
                    <h2 className="text-display-3 mt-4">{note.title}</h2>
                    <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-fg-secondary">{note.summary}</p>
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
