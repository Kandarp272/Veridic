import type { Metadata } from "next";
import { Container, IndexRow, Section } from "@/components/ui";
import { ContactForm } from "@/components/forms";
import { mailtoHref, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Veridic about piloting its first product in your school, partnering on research, or anything else. Email, WhatsApp, or the form.",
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
    href: whatsappHref("Hello Veridic - I would like to talk about a pilot."),
    external: true,
  },
];

const audiences = [
  {
    id: "schools",
    title: "Schools",
    body: "You want to pilot Veridic&rsquo;s first product, Shikshak Sahayak. Free through the alpha, with priority to Gujarat schools. Tell us how many classrooms and where you are.",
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
      <section className="relative overflow-hidden border-b border-hair pt-8 pb-16 md:pt-16 md:pb-20">
        <Container>
          <h1 className="max-w-[18ch] text-display-lg text-balance text-fg animate-fade-ui">
            Tell us what you are trying to do.
          </h1>
          <p className="mt-7 max-w-[58ch] text-body-lg text-fg-secondary">
            A real person reads everything that arrives here. {site.contact.responseTime}
          </p>
        </Container>
      </section>

      {/* ------------------------------------------------------- form & channels */}
      <Section>
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div>
              <h2 className="max-w-[16ch] text-display-lg text-balance text-fg">
                Send a message.
              </h2>
              <p className="mt-6 max-w-[48ch] text-body text-fg-secondary">
                The form goes straight to our inbox. If you would rather use your own mail client, the direct
                addresses are beside it.
              </p>
              <div className="mt-10 border-t border-hair pt-8">
                <ContactForm />
              </div>
            </div>

            <div>
              <h2 className="max-w-[14ch] text-display-lg text-balance text-fg">
                Or skip the form.
              </h2>
              <p className="mt-6 max-w-[42ch] text-body text-fg-secondary">
                Email or WhatsApp. Same people.
              </p>

              <dl className="mt-8 border-b border-hair">
                {channels.map((channel) => (
                  <div key={channel.label} className="border-t border-hair py-5">
                    <dt className="text-label text-fg-muted">{channel.label}</dt>
                    <dd className="mt-2">
                      <a
                        href={channel.href}
                        {...(channel.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                        className="font-display text-title text-fg transition-colors hover:text-accent-deep"
                      >
                        {channel.value}
                      </a>
                    </dd>
                  </div>
                ))}

                <div className="border-t border-hair py-5">
                  <dt className="text-label text-fg-muted">Where we are</dt>
                  <dd className="mt-2">
                    <span className="block font-display text-title text-fg">{site.location.label}</span>
                    <span className="mt-2 block text-small leading-relaxed text-fg-muted">
                      We work IST (UTC+5:30). Visits to the lab are welcome by arrangement.
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      {/* -------------------------------------------------------- what to expect */}
      <Section bordered>
        <Container>
          <h2 className="max-w-[20ch] text-display-lg text-balance text-fg">
            Schools, research, press. We reply within two working days.
          </h2>

          <div className="mt-16 border-b border-hair">
            {audiences.map((audience) => (
              <div key={audience.id} id={audience.id}>
                <IndexRow title={audience.title}>
                  <p>{audience.body}</p>
                </IndexRow>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
