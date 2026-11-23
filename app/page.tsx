import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { ArrowLink, Container, PullQuote, Section, StatusPill } from "@/components/ui";
import { Marquee } from "@/components/motion";
import { DrawRule, MaskLine, Reveal } from "@/components/motion-primitives";
import { HomeHero } from "@/components/home-hero";
import { principles, researchThreads } from "@/lib/content";
import { mailtoHref, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const ways = [
  {
    number: "01",
    title: "Schools",
    badge: "Free through the alpha, with priority to Gujarat",
    body: "Pilot Shikshak Sahayak, Veridic's education product, in your classrooms. It is an alpha deployment, not a claim about every school.",
    cta: "Apply for the pilot",
    href: "/contact#schools",
  },
  {
    number: "02",
    title: "Partners and researchers",
    badge: null,
    body: "Dataset collaborations, field studies, and applied research problems where Indian-language speech, vision, or edge systems meet the real world.",
    cta: "Start a conversation",
    href: "/contact",
  },
  {
    number: "03",
    title: "Builders",
    badge: null,
    body: "Applied ML, mobile, and systems engineering for models that have to run in the field.",
    cta: "See how we hire",
    href: "/careers",
  },
];

const marqueeQuestions = researchThreads.map((thread) => thread.question);

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Marquee items={marqueeQuestions} />

      <section className="border-b border-hair bg-ink-sunken py-28 md:py-40">
        <Container>
          <MaskLine>
            <p className="max-w-[26ch] text-display-lg text-balance text-fg md:text-[clamp(2.75rem,6vw,5.25rem)] md:leading-[1.02]">
              Forty students. Thirty seconds. An ₹8,000 phone. No photographs on disk. Three languages.
            </p>
          </MaskLine>
          <DrawRule className="mt-12" delay={0.1} />
          <Reveal
            className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-baseline sm:justify-between"
            delay={0.12}
            y={8}
          >
            <p className="max-w-[48ch] text-small text-fg-secondary">
              Measured in the rooms the models run in, not on a synthetic benchmark.
            </p>
            <StatusPill>50 partner schools in our first live field deployment</StatusPill>
          </Reveal>
        </Container>
      </section>

      <Section bordered id="research">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-hair bg-ink-raised px-3.5 py-1 font-mono text-xs text-accent-deep">
                <span>Research</span>
              </div>
              <h2 className="mt-4 max-w-[22ch] text-display-lg text-balance text-fg">
                Four problems we keep returning to.
              </h2>
            </div>
            <ArrowLink href="/research" className="shrink-0">
              Read the research notes
            </ArrowLink>
          </div>
          <p className="mt-4 max-w-[62ch] text-body text-fg-secondary">
            Four problems, tested in classrooms and other rooms we do not control.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
            {researchThreads.map((thread, index) => (
              <article
                key={thread.slug}
                className="flex min-h-[360px] flex-col rounded-2xl border border-hair bg-ink-raised p-6 md:p-8"
              >
                <div className="flex items-center justify-between border-b border-hair pb-4">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-fg-muted">{thread.title}</h3>
                  <span className="font-mono text-xs text-accent-deep">0{index + 1}</span>
                </div>
                <PullQuote className="mt-7">{thread.question}</PullQuote>
                <p className="mt-5 max-w-[48ch] text-small leading-relaxed text-fg-secondary">{thread.body}</p>
                <div className="mt-auto pt-8">
                  <div className="flex items-start gap-3 rounded-xl border border-hair-strong/70 bg-ink-soft px-4 py-3">
                    <span aria-label="Production status" className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" />
                    <p className="text-xs leading-relaxed text-fg-secondary">
                      <strong className="text-fg">In production.</strong> {thread.inProduction}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section bordered id="principles">
        <Container>
          <h2 className="max-w-[22ch] text-display-lg text-balance text-fg">
            Four habits that decide what we build.
          </h2>
          <div className="mt-14 grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => (
              <div key={principle.title} className="border-t border-hair pt-6">
                <h3 className="text-title text-fg">{principle.title}</h3>
                <p className="mt-3 max-w-[44ch] text-small leading-relaxed text-fg-secondary">{principle.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section bordered id="collaborate" band="sunken">
        <Container>
          <h2 className="max-w-[22ch] text-display-lg text-balance text-fg">
            Three doors, all of them open.
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
            {ways.map((way) => (
              <Link
                key={way.title}
                href={way.href}
                aria-label={`${way.title}: ${way.cta}`}
                className="group flex min-h-[340px] flex-col rounded-2xl border border-hair-strong bg-ink-raised p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_16px_40px_rgba(33,27,20,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:p-8"
              >
                <div className="flex items-center justify-between border-b border-hair pb-4">
                  <span className="font-mono text-xs text-fg-muted">{way.number} /</span>
                  {way.badge ? (
                    <span className="rounded-full bg-accent-deep px-3 py-1 text-[10px] font-semibold leading-tight text-[#FBF8F1]">
                      {way.badge}
                    </span>
                  ) : (
                    <ArrowRight size={16} className="text-accent-deep" />
                  )}
                </div>
                <h3 className="mt-7 font-display text-2xl font-medium text-fg">{way.title}</h3>
                <p className="mt-4 max-w-[38ch] text-small leading-relaxed text-fg-secondary">{way.body}</p>
                <div className="mt-auto flex items-center justify-between border-t border-hair pt-5 font-sans text-sm font-semibold text-fg">
                  <span>{way.cta}</span>
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-hair pt-10 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="max-w-[34ch] text-display-md text-balance text-fg">Tell us what you are trying to do.</h3>
              <p className="mt-4 max-w-[52ch] text-body text-fg-secondary">
                A school, a speech dataset, or a model that has to run in a real room.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-[10px] bg-accent-deep px-6 py-3 font-sans text-[15px] font-medium text-[#FBF8F1] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#8E3F18]"
            >
              Talk to us
              <ArrowRight size={16} weight="bold" />
            </Link>
          </div>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-hair bg-ink-raised p-4 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={mailtoHref()}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 font-mono text-xs text-fg transition-colors hover:text-accent-deep"
            >
              <ArrowRight size={14} />
              <span>{site.contact.email}</span>
            </a>
            <a
              href={whatsappHref("Hello Veridic, I would like to start a conversation.")}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 font-mono text-xs text-fg transition-colors hover:text-accent-deep"
            >
              <WhatsappLogo size={16} />
              <span>WhatsApp {site.contact.whatsappLabel} · {site.contact.responseTime}</span>
            </a>
          </div>
        </Container>
      </Section>
    </>
  );
}
