import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, Eyebrow, IndexRow, PullQuote, Section, StatCell, StatusPill } from "@/components/ui";
import { Magnetic, Marquee, Reveal } from "@/components/motion";
import { principles, product, researchThreads } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const ways = [
  {
    title: "Schools",
    body: "Pilot Shikshak Sahayak in your classrooms. Free through the alpha, with our team on the floor for setup.",
    cta: "Apply for the pilot",
    href: "/contact#schools",
  },
  {
    title: "Partners and researchers",
    body: "Dataset collaborations, field studies, or a problem you think we should be working on.",
    cta: "Start a conversation",
    href: "/contact",
  },
  {
    title: "Builders",
    body: "Applied ML, mobile, or field deployment. We hire ahead of the org chart.",
    cta: "See how we hire",
    href: "/careers",
  },
];

const marqueeQuestions = researchThreads.map((t) => t.question);

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24">
        <Container className="relative z-10">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 items-center">
            {/* Left: Editorial Hero Content */}
            <div>
              <Reveal delay={0}>
                <Eyebrow className="mb-6">APPLIED AI RESEARCH · {site.location.city.toUpperCase()}</Eyebrow>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="font-display text-display-xl text-fg max-w-3xl tracking-tight leading-[1.03] text-balance">
                  Research that{" "}
                  <span className="font-display italic text-accent font-normal">leaves the lab.</span>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-7 max-w-2xl text-body-lg text-fg-secondary leading-relaxed">
                  {site.name} works on computer vision, on-device inference and Indian-language speech — then turns the
                  parts that hold up into products people actually use. Our first, {product.name}, runs in classrooms
                  where the WiFi does not.
                </p>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Magnetic>
                    <ButtonLink href="/contact" variant="primary">
                      Talk to us
                    </ButtonLink>
                  </Magnetic>
                  <ButtonLink href="/products" variant="secondary">
                    See what we have built
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            {/* Right: Framed Specimen Card */}
            <Reveal delay={300}>
              <div className="relative rounded-2xl border border-hair bg-ink-soft p-8 md:p-10 shadow-warm-md transition-all duration-300 hover:border-hair-strong hover:shadow-warm-lg">
                <div className="flex items-center justify-between border-b border-hair pb-4">
                  <span className="font-mono text-eyebrow text-fg-muted uppercase">SPECIMEN // 01</span>
                  <StatusPill>ALPHA · 50 PILOT SCHOOLS</StatusPill>
                </div>

                <div className="my-8 text-center sm:text-left">
                  <div className="font-display text-4xl sm:text-5xl text-fg tracking-tight">
                    शिक्षक सहायक
                  </div>
                  <div className="font-display italic text-base sm:text-lg text-accent mt-2">
                    {product.name} — On-Device Classroom Layer
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-fg-secondary max-w-md">
                    Engineered to function entirely offline on low-cost Android hardware while 40 students move naturally across a backlit classroom.
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-4 border-t border-hair pt-5 font-mono text-xs">
                  <div>
                    <dt className="text-eyebrow text-fg-muted uppercase">HARDWARE TARGET</dt>
                    <dd className="mt-1 font-medium text-fg">₹8,000 Android phones</dd>
                  </div>
                  <div>
                    <dt className="text-eyebrow text-fg-muted uppercase">INFERENCE</dt>
                    <dd className="mt-1 font-medium text-fg">100% on-device (Qualcomm/Arm)</dd>
                  </div>
                  <div>
                    <dt className="text-eyebrow text-fg-muted uppercase">SPEED</dt>
                    <dd className="mt-1 font-medium text-fg">&lt; 30s full-class roll</dd>
                  </div>
                  <div>
                    <dt className="text-eyebrow text-fg-muted uppercase">PRIVACY</dt>
                    <dd className="mt-1 font-medium text-fg">AES-256 · 0 photos stored</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- marquee */}
      <Marquee items={marqueeQuestions} speed={45} />

      {/* ---------------------------------------------------------------- stat band */}
      <section className="border-b border-hair bg-ink py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hair">
            <Reveal delay={0}>
              <StatCell
                label="Full-Class Attendance"
                value={40}
                suffix=" students"
                footnote="Marked in under thirty seconds from existing room camera"
                className="py-6 sm:py-0 sm:px-6 first:pl-0"
              />
            </Reveal>

            <Reveal delay={100}>
              <StatCell
                label="On-Device Inference"
                value="₹8,000"
                footnote="Runs on entry Android phones without cloud compute or steady bandwidth"
                className="py-6 sm:py-0 sm:px-6"
              />
            </Reveal>

            <Reveal delay={200}>
              <StatCell
                label="Photographs Stored"
                value={0}
                footnote="Raw frames purged; irreversible 512-float embeddings retained under AES-256"
                className="py-6 sm:py-0 sm:px-6"
              />
            </Reveal>

            <Reveal delay={300}>
              <StatCell
                label="Speech Index"
                value={3}
                suffix=" languages"
                footnote="Follows real classroom code-switching across Gujarati, Hindi, and English"
                className="py-6 sm:py-0 sm:px-6 last:pr-0"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- product story */}
      <Section bordered id="product">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* Sticky Left Column */}
            <div className="lg:sticky lg:top-28 self-start">
              <Reveal>
                <Eyebrow className="mb-4">01 · PRODUCT</Eyebrow>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusPill>{product.status}</StatusPill>
                  <span className="font-mono text-xs text-fg-muted">50 PILOT SCHOOLS · GUJARAT PRIORITY</span>
                </div>
                <h2 className="font-display text-display-lg text-fg mt-6">The first one out.</h2>
                <p className="mt-4 text-body-lg text-fg-secondary leading-relaxed">
                  {product.summary}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <ArrowLink href="/products/shikshak-sahayak">Architecture deep-dive</ArrowLink>
                  <ArrowLink href={site.product.url} external>
                    Visit live site
                  </ArrowLink>
                </div>
              </Reveal>
            </div>

            {/* Feature definition-list as hairline rows */}
            <div className="divide-y divide-hair border-y border-hair">
              {product.capabilities.map((cap, i) => (
                <Reveal key={cap.title} delay={i * 60}>
                  <div className="py-7 md:py-8 group transition-colors duration-200 hover:bg-accent-wash/30 px-4 -mx-4 rounded-lg">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-title text-fg group-hover:text-accent-deep transition-colors">
                        {cap.title}
                      </h3>
                      <span className="font-mono text-eyebrow text-fg-muted uppercase">0{i + 1}</span>
                    </div>
                    <p className="mt-2.5 text-body text-fg-secondary leading-relaxed">
                      {cap.body}
                    </p>
                    <p className="mt-3 text-small text-fg-muted italic border-l-2 border-hair-strong pl-3">
                      {cap.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- research threads */}
      <Section bordered id="research">
        <Container>
          <Reveal>
            <Eyebrow className="mb-4">02 · RESEARCH</Eyebrow>
            <h2 className="font-display text-display-lg text-fg">Four problems we keep returning to.</h2>
            <p className="mt-4 text-body-lg text-fg-secondary max-w-2xl leading-relaxed">
              Not a portfolio of capabilities — a short list of questions that our products keep forcing us to answer properly.
            </p>
          </Reveal>

          <div className="mt-14">
            {researchThreads.map((thread) => (
              <IndexRow
                key={thread.slug}
                index={thread.index}
                title={thread.title}
              >
                <div className="space-y-4">
                  <PullQuote>&ldquo;{thread.question}&rdquo;</PullQuote>
                  <p className="text-body text-fg-secondary leading-relaxed max-w-2xl">
                    {thread.body}
                  </p>
                  <div className="pt-2 font-mono text-xs text-fg-muted flex items-center gap-2">
                    <span className="uppercase text-eyebrow text-accent font-semibold">IN PRODUCTION:</span>
                    <span>{thread.inProduction}</span>
                  </div>
                </div>
              </IndexRow>
            ))}
          </div>

          <div className="mt-10">
            <ArrowLink href="/research">Read the research notes</ArrowLink>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- principles */}
      <Section bordered id="principles">
        <Container>
          <Reveal>
            <Eyebrow className="mb-4">03 · HOW WE WORK</Eyebrow>
            <h2 className="font-display text-display-lg text-fg">Four habits that decide what we build.</h2>
          </Reveal>

          <div className="mt-14 grid gap-px bg-hair sm:grid-cols-2 rounded-2xl overflow-hidden border border-hair">
            {principles.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 70}>
                <div className="bg-ink p-8 md:p-10 h-full flex flex-col justify-between hover:bg-ink-soft transition-colors duration-200">
                  <div>
                    <span className="font-display text-4xl text-accent font-light">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-title text-fg mt-4">{principle.title}</h3>
                    <p className="mt-3 text-body text-fg-secondary leading-relaxed">
                      {principle.body}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-hair font-mono text-eyebrow text-fg-muted flex items-center justify-between">
                    <span>OPERATING PRINCIPLE</span>
                    <span className="text-accent font-semibold">NON-NEGOTIABLE</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- stakeholders */}
      <Section bordered id="collaborate">
        <Container>
          <Reveal>
            <Eyebrow className="mb-4">04 · WORK WITH US</Eyebrow>
            <h2 className="font-display text-display-lg text-fg">Three doors, all of them open.</h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {ways.map((way, i) => (
              <Reveal key={way.title} delay={i * 80}>
                <div className="rounded-2xl border border-hair bg-ink-soft p-8 md:p-9 h-full flex flex-col justify-between hover:border-hair-strong hover:shadow-warm-md hover:-translate-y-0.5 transition-all duration-200">
                  <div>
                    <h3 className="font-display text-title text-fg">
                      {way.title}
                    </h3>
                    <p className="mt-3 text-body text-fg-secondary leading-relaxed">{way.body}</p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-hair">
                    <Link
                      href={way.href}
                      className="group inline-flex items-center gap-2 text-small font-medium text-accent-deep hover:text-accent transition-colors"
                    >
                      {way.cta}
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------------- cta band */}
      <Section band="sunken" className="border-t border-hair">
        <Container>
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="font-display text-display-md text-fg">
                Tell us what you are trying to do.
              </h2>
              <p className="mt-4 text-body-lg text-fg-secondary leading-relaxed">
                Whether you run a school, work on Indian-language speech, or want to build things that survive the real world.
              </p>
              <div className="mt-8">
                <Magnetic>
                  <ButtonLink href="/contact" variant="primary">
                    Talk to us
                  </ButtonLink>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
