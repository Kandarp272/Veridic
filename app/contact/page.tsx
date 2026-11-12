import type { Metadata } from "next";
import { Container, Eyebrow, Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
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
      {/* ---------------------------------------------------------------- head */}
      <section className="relative overflow-hidden border-b border-hair pt-20 pb-20 md:pt-28 md:pb-28">
        <Container className="relative z-10">
          <Reveal>
            <Eyebrow className="mb-6">CONTACT</Eyebrow>
            <h1 className="text-display-lg text-fg max-w-3xl text-balance leading-[1.1]">
              <span className="font-sans font-bold text-fg">Tell us</span>{" "}
              <span className="font-serif font-normal text-fg/85">what you are trying to do.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-body-lg text-fg-secondary leading-relaxed">
              A real person reads everything that arrives here. {site.contact.responseTime}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- form & channels */}
      <Section>
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 items-start">
            {/* Form Column */}
            <Reveal>
              <div>
                <h2 className="text-display-md text-fg leading-[1.12]">
                  <span className="font-sans font-bold text-fg">Send a message</span>{" "}
                  <span className="font-serif font-normal text-fg/85">directly to the team.</span>
                </h2>
                <p className="mt-3 max-w-lg text-body text-fg-secondary leading-relaxed">
                  The form goes straight to our inbox. If you would rather use your own mail client, the direct
                  addresses are beside it.
                </p>
                <div className="mt-9 rounded-2xl border border-hair bg-ink-soft p-8 md:p-10 shadow-warm-sm">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            {/* Direct Channels Column */}
            <Reveal delay={120}>
              <div>
                <h2 className="text-display-md text-fg leading-[1.12]">
                  <span className="font-sans font-bold text-fg">Direct channels</span>{" "}
                  <span className="font-serif font-normal text-fg/85">without the form.</span>
                </h2>
                <p className="mt-3 text-body text-fg-secondary leading-relaxed">
                  Reach out through whichever medium you prefer.
                </p>

                <dl className="mt-8 divide-y divide-hair border-y border-hair">
                  {channels.map((channel) => (
                    <div key={channel.label} className="py-6">
                      <dt className="font-mono text-eyebrow text-fg-muted uppercase">{channel.label}</dt>
                      <dd className="mt-2">
                        <a
                          href={channel.href}
                          {...(channel.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                          className="font-serif text-lg text-fg hover:text-accent-deep transition-colors"
                        >
                          {channel.value}
                        </a>
                      </dd>
                    </div>
                  ))}

                  <div className="py-6">
                    <dt className="font-mono text-eyebrow text-fg-muted uppercase">Where we are</dt>
                    <dd className="mt-2">
                      <span className="block font-serif text-lg text-fg">{site.location.label}</span>
                      <span className="mt-2 block text-small leading-relaxed text-fg-muted">
                        We work IST (UTC+5:30). Visits to the lab are welcome by arrangement.
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- what to expect */}
      <Section bordered>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 items-start">
            <Reveal>
              <Eyebrow className="mb-4">WHAT TO EXPECT</Eyebrow>
              <h2 className="text-display-md text-fg text-balance leading-[1.12]">
                <span className="font-sans font-bold text-fg">Pick the closest door.</span>{" "}
                <span className="font-serif font-normal text-fg/85">We reply within two working days.</span>
              </h2>
            </Reveal>

            <div className="divide-y divide-hair border-y border-hair">
              {audiences.map((audience, i) => (
                <Reveal key={audience.id} delay={i * 70}>
                  <div id={audience.id} className="py-7 md:py-8 group transition-colors duration-200 hover:bg-accent-wash/30 px-4 -mx-4 rounded-lg">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-title text-fg group-hover:text-accent-deep transition-colors">
                        {audience.title}
                      </h3>
                      <span className="font-mono text-eyebrow text-accent uppercase">0{i + 1}</span>
                    </div>
                    <p className="mt-2.5 max-w-xl text-body text-fg-secondary leading-relaxed">{audience.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
