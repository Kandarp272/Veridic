import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui";
import { Horizon } from "@/components/horizon";
import { ContactForm } from "@/components/forms";
import { mailtoHref, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Veridic about piloting Shikshak Sahayak in your school, partnering on research, or anything else. Email, WhatsApp, or the form.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    label: "Email",
    value: site.contact.email,
    href: mailtoHref("Hello Veridic"),
    external: false,
  },
  {
    label: "WhatsApp",
    value: site.contact.whatsappLabel,
    href: whatsappHref("Hello Veridic — I would like to talk about a pilot."),
    external: true,
  },
];

const audiences = [
  {
    id: "schools",
    title: "Schools",
    body: "You want to pilot Shikshak Sahayak. Free through the alpha, with priority to Gujarat schools. Tell us how many classrooms and where you are.",
  },
  {
    id: "research",
    title: "Research and partners",
    body: "Field studies, datasets, or a problem worth pointing us at. Tell us what you have and what you need.",
  },
  {
    id: "press",
    title: "Press and everything else",
    body: "Questions about the company, the product, or the work. Say what you need and by when.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-hair">
        <Horizon strength={0.75} />
        <Container className="relative z-10 pb-24 pt-20 md:pt-28">
          <Eyebrow className="animate-rise">Contact</Eyebrow>
          <h1 className="text-display-1 animate-rise mt-8 max-w-3xl text-balance" style={{ animationDelay: "80ms" }}>
            Tell us what you are trying to do.
          </h1>
          <p className="text-lede animate-rise mt-7 max-w-2xl text-fg-secondary" style={{ animationDelay: "160ms" }}>
            A real person reads everything that arrives here. {site.contact.responseTime}
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div className="reveal">
              <h2 className="text-display-3">Send a message</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-fg-secondary">
                The form goes straight to our inbox. If you would rather use your own mail client, the direct
                addresses are beside it.
              </p>
              <div className="mt-9">
                <ContactForm />
              </div>
            </div>

            <div className="reveal">
              <h2 className="text-display-3">Direct</h2>
              {/* One system for the whole column: hairline rows, no box. Mixing
                  a bordered panel in here made a second, competing frame. */}
              <dl className="mt-5">
                {channels.map((channel) => (
                  <div key={channel.label} className="border-t border-hair py-6">
                    <dt className="text-micro text-fg-muted">{channel.label}</dt>
                    <dd className="mt-3">
                      <a
                        href={channel.href}
                        {...(channel.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                        className="text-[1.0625rem] text-fg transition-colors hover:text-silver-2"
                      >
                        {channel.value}
                      </a>
                    </dd>
                  </div>
                ))}

                <div className="border-y border-hair py-6">
                  <dt className="text-micro text-fg-muted">Where we are</dt>
                  <dd className="mt-3">
                    <span className="block text-[1.0625rem] text-fg">{site.location.label}</span>
                    <span className="mt-3 block text-xs leading-relaxed text-fg-muted">
                      We work IST (UTC+5:30). Visits to the lab are welcome by arrangement.
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="reveal grid gap-10 md:grid-cols-[0.7fr_1fr] md:gap-20">
            <div>
              <Eyebrow className="mb-7">What to expect</Eyebrow>
              <h2 className="text-display-2 text-balance">Pick the closest door.</h2>
            </div>
            <div>
              {audiences.map((audience) => (
                <div key={audience.id} id={audience.id} className="border-t border-hair py-7 last:border-b">
                  <h3 className="text-base font-medium text-fg">{audience.title}</h3>
                  <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-fg-secondary">{audience.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
