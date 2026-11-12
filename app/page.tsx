import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLink, ButtonLink, Container, Eyebrow, Section, SectionHeading, StatusPill } from "@/components/ui";
import { Horizon } from "@/components/horizon";
import { principles, product, researchThreads } from "@/lib/content";
import { site } from "@/lib/site";
import { InteractiveConsole } from "@/components/interactive-console";
import { TiltCard } from "@/components/tilt-card";
import { Spotlight } from "@/components/spotlight";
import { AmbientMesh } from "@/components/ambient-mesh";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const atAGlance = [
  { label: "Focus", value: "Computer vision, on-device inference, Indian-language speech" },
  { label: "Shipped", value: "Shikshak Sahayak — in alpha with 50 pilot schools" },
  { label: "Based", value: "Ahmedabad, Gujarat" },
];

const heroMetrics = [
  {
    value: "< 30s",
    label: "Full-Class Attendance",
    detail: "40 students marked in under thirty seconds from the existing room camera",
    badge: "18ms Latency",
  },
  {
    value: "100%",
    label: "On-Device Inference",
    detail: "Runs on ₹8,000 Android phones without cloud compute or steady bandwidth",
    badge: "Air-Gapped",
  },
  {
    value: "0",
    label: "Photographs Stored",
    detail: "Raw frames purged in transient RAM; only irreversible 512-float embeddings retained",
    badge: "AES-256",
  },
  {
    value: "3-in-1",
    label: "Trilingual Speech Index",
    detail: "Follows real classroom code-switching across Gujarati, Hindi, and English",
    badge: "Quantized INT8",
  },
];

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

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden">
        {/* Subtle interactive ambient constellation mesh behind horizon */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-60">
          <AmbientMesh glowStrength={0.7} maxDistance={100} speed={0.8} />
        </div>

        <div className="relative z-10">
          <Horizon strength={1} className="h-[clamp(120px,20vw,280px)]" />

          <Container className="relative z-10 flex min-h-[min(84vh,760px)] flex-col justify-center pb-20 pt-24 md:pt-28">
            {/* One entrance, four beats: eyebrow, headline, lede, doors */}
            <div className="animate-fade">
              <Eyebrow>Applied AI research · {site.location.city}</Eyebrow>
            </div>

            <div className="perspective-1000">
              <h1
                className="text-display-1 animate-rise-lg mt-8 max-w-4xl text-balance text-fg"
                style={{ animationDelay: "70ms" }}
              >
                Research that <span className="silver-text">leaves the lab.</span>
              </h1>
            </div>

            <p
              className="text-lede animate-rise mt-7 max-w-2xl text-fg-secondary"
              style={{ animationDelay: "150ms", animationDuration: "560ms" }}
            >
              {site.name} works on computer vision, on-device inference and Indian-language speech — then turns the
              parts that hold up into products people actually use. Our first, {product.name}, runs in classrooms
              where the WiFi does not.
            </p>

            <div
              className="animate-rise mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "230ms", animationDuration: "560ms" }}
            >
              <ButtonLink href="/products">See what we have built</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Talk to us
              </ButtonLink>
            </div>

            {/* 3D Floating Metallic Performance Metrics */}
            <div
              className="animate-rise mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              style={{ animationDelay: "320ms", animationDuration: "600ms" }}
            >
              {heroMetrics.map((metric, i) => (
                <TiltCard
                  key={metric.label}
                  maxTilt={8}
                  scale={1.02}
                  className="h-full rounded-xl"
                  innerClassName="flex flex-col justify-between h-full rounded-xl border border-hair-strong bg-ink-raised/90 p-5 backdrop-blur-md transition-shadow hover:shadow-[0_12px_32px_rgba(255,255,255,0.04)]"
                >
                  <div>
                    <div className="flex items-center justify-between text-micro text-fg-muted">
                      <span>METRIC // 0{i + 1}</span>
                      <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-silver-3 border border-hair">
                        {metric.badge}
                      </span>
                    </div>
                    <div className="mt-3 font-mono text-3xl font-semibold tracking-tight text-fg">
                      <span className="silver-text">{metric.value}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-fg-secondary">{metric.label}</p>
                  </div>
                  <p className="mt-4 border-t border-hair pt-3 text-xs leading-relaxed text-fg-muted">
                    {metric.detail}
                  </p>
                </TiltCard>
              ))}
            </div>
          </Container>
        </div>

        {/* at a glance — sits below the horizon line */}
        <Container className="pb-16 relative z-10">
          <dl className="grid gap-px overflow-hidden bg-hair sm:grid-cols-3 rounded-lg border border-hair">
            {atAGlance.map((item, i) => (
              <div
                key={item.label}
                className={`animate-fade bg-ink p-6 sm:p-7 ${i === 0 ? "sm:pr-8" : "sm:px-8"} ${i === 2 ? "sm:pr-0" : ""}`}
                style={{ animationDelay: `${300 + i * 55}ms` }}
              >
                <dt className="text-micro text-fg-muted">{item.label}</dt>
                <dd className="mt-3 max-w-[28ch] text-sm leading-relaxed text-fg-secondary">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* -------------------------------------------------------------- premise */}
      <Section bordered>
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.85fr_1fr] md:gap-20">
            <div className="reveal">
              <Eyebrow className="mb-7">The premise</Eyebrow>
              <h2 className="text-display-2 text-balance text-fg">
                A model that never meets a classroom is an opinion.
              </h2>
            </div>
            <div className="reveal space-y-6 text-[1.0625rem] leading-relaxed text-fg-secondary">
              <p>
                Most applied AI fails quietly — not because the model is wrong, but because the room it was built
                for does not exist. Good light, a steady hand, a reliable connection, a user who speaks English.
              </p>
              <p>
                We work the other way around. Start with a specific place, take its constraints as permanent, and
                let the research be defined by what survives there. That is slower and less flattering, but it
                produces things that keep working on a Tuesday morning.
              </p>
              <p className="text-fg font-medium">
                Everything we learn this way ships. It is the only honest test of whether the research was any
                good.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------- product showcase */}
      <Section bordered id="product">
        <Container>
          <div className="reveal">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Eyebrow>Product Showcase</Eyebrow>
                  <StatusPill>{product.status}</StatusPill>
                </div>
                <h2 className="text-display-2 mt-4 text-fg">{product.name}</h2>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <ArrowLink href="/products/shikshak-sahayak">Architecture deep-dive</ArrowLink>
                <ArrowLink href={site.product.url} external>
                  Visit live site
                </ArrowLink>
              </div>
            </div>

            <p className="mt-4 max-w-3xl text-lede text-fg-secondary">
              {product.summary}
            </p>
          </div>

          {/* Interactive Live Simulation Console */}
          <div className="reveal mt-12">
            <InteractiveConsole />
          </div>

          {/* Product Capabilities Grid with Spotlight interactive cards */}
          <div className="reveal mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {product.capabilities.map((cap) => (
              <Spotlight
                key={cap.title}
                className="rounded-xl border border-hair-strong bg-ink-raised p-6 transition-all hover:bg-white/[0.02]"
              >
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-base font-semibold text-fg">{cap.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary">{cap.body}</p>
                  </div>
                  <div className="mt-6 border-t border-hair pt-4">
                    <p className="font-mono text-xs leading-relaxed text-fg-muted">{cap.detail}</p>
                  </div>
                </div>
              </Spotlight>
            ))}
          </div>

          {/* Datasheet Overview */}
          <div className="reveal mt-10 rounded-xl border border-hair bg-ink-sunken p-6 sm:p-8">
            <p className="text-micro text-fg-muted mb-4">Classroom Deployment Specifications</p>
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Hardware", "Classroom camera already in place"],
                ["Deployment", "50 pilot schools across Gujarat"],
                ["Compute Model", "100% on-device (Qualcomm/Arm CPU)"],
                ["Biometric Storage", "Irreversible 512-float vector embeddings"],
              ].map(([label, value]) => (
                <div key={label} className="border-t border-hair pt-3 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-5 first:border-0 first:pl-0">
                  <dt className="text-xs uppercase tracking-wider text-fg-muted font-mono">{label}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-fg-secondary">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      {/* ------------------------------------------------------------ research */}
      <Section bordered id="research">
        <Container>
          <SectionHeading
            eyebrow="Research"
            title="Four problems we keep returning to."
            lede="Not a portfolio of capabilities — a short list of questions that our products keep forcing us to answer properly."
            className="reveal"
          />

          {/* Interactive Specular Chrome Cards for Research Threads */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {researchThreads.map((thread) => (
              <Spotlight
                key={thread.slug}
                className="reveal group flex flex-col justify-between rounded-xl border border-hair-strong bg-ink-raised p-7 transition-all duration-300 hover:border-silver-2/30 hover:bg-white/[0.02]"
              >
                <div>
                  <div className="flex items-center justify-between text-micro text-fg-muted">
                    <span className="font-mono text-silver-3 font-semibold">THREAD // {thread.index}</span>
                    <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-mono text-fg-muted uppercase">
                      ACTIVE LINE
                    </span>
                  </div>

                  <h3 className="text-display-3 mt-4 text-balance text-fg group-hover:text-silver-1 transition-colors">
                    {thread.title}
                  </h3>

                  <p className="mt-3 font-medium text-sm leading-relaxed text-silver-3">
                    &ldquo;{thread.question}&rdquo;
                  </p>

                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-fg-secondary">
                    {thread.body}
                  </p>
                </div>

                <div className="mt-8 border-t border-hair pt-4 font-mono text-xs">
                  <span className="text-fg-muted uppercase block text-[10px] tracking-wider mb-1">
                    In Production
                  </span>
                  <span className="text-silver-2">{thread.inProduction}</span>
                </div>
              </Spotlight>
            ))}
          </div>

          <div className="mt-10">
            <ArrowLink href="/research">Read the research notes</ArrowLink>
          </div>
        </Container>
      </Section>

      {/* ---------------------------------------------------------- principles */}
      <Section bordered id="principles">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="Four habits that decide what we build."
            className="reveal"
          />

          {/* Interactive 3D Tilt Cards for Principles */}
          <div className="stagger mt-14 grid gap-6 sm:grid-cols-2">
            {principles.map((principle, i) => (
              <TiltCard
                key={principle.title}
                maxTilt={7}
                scale={1.015}
                className="reveal h-full rounded-xl"
                innerClassName="flex flex-col justify-between h-full rounded-xl border border-hair-strong bg-ink-raised p-8 md:p-10 transition-colors hover:border-silver-2/30 hover:bg-white/[0.015]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-micro text-fg-muted">
                      RULE // {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="size-1.5 rounded-full bg-silver-3 opacity-60" />
                  </div>
                  <h3 className="text-display-3 mt-5 text-fg">{principle.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-secondary">
                    {principle.body}
                  </p>
                </div>

                <div className="mt-8 border-t border-hair pt-3 font-mono text-[10px] text-fg-muted flex items-center justify-between">
                  <span>DISCIPLINE VERIFIED</span>
                  <span className="text-silver-3">STRICT ADHERENCE</span>
                </div>
              </TiltCard>
            ))}
          </div>
        </Container>
      </Section>

      {/* ----------------------------------------------------------------- cta */}
      <section className="relative overflow-hidden border-t border-hair">
        <Horizon strength={0.9} />
        <Container className="relative z-10 py-24 md:py-32">
          <div className="reveal max-w-3xl">
            <Eyebrow className="mb-7">Work with us</Eyebrow>
            <h2 className="text-display-2 text-balance text-fg">
              Three doors, all of them open.
            </h2>
          </div>

          <div className="stagger mt-14 grid gap-6 md:grid-cols-3">
            {ways.map((way) => (
              <TiltCard
                key={way.title}
                maxTilt={6}
                scale={1.02}
                className="reveal h-full rounded-xl"
                innerClassName="flex flex-col justify-between h-full rounded-xl border border-hair-strong bg-ink-raised p-8 md:p-9 transition-colors hover:border-silver-2/30 hover:bg-white/[0.02]"
              >
                <Link
                  href={way.href}
                  className="group flex flex-col justify-between h-full gap-8 focus:outline-none"
                >
                  <div>
                    <h3 className="text-lg font-medium text-fg group-hover:text-silver-1 transition-colors">
                      {way.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-fg-secondary">{way.body}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm text-fg font-medium">
                    {way.cta}
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </TiltCard>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
