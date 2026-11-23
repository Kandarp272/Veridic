import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Section, StatusPill } from "@/components/ui";
import {
  ClipReveal,
  DrawRule,
  MaskLine,
  Reveal,
  Scrub,
  Stagger,
  StaggerItem,
} from "@/components/motion-primitives";

export const metadata: Metadata = {
  title: "Motion lab",
  robots: { index: false, follow: false },
};

const rows = [
  ["01", "Settle", "Content arrives from 12px below, once."],
  ["02", "Mask", "A line of type rises inside its own clip window."],
  ["03", "Draw", "A hairline measures itself from the left."],
  ["04", "Clip", "A surface opens from one edge."],
];

export default function MotionLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="pb-24">
      <Section className="pt-8 pb-12 md:pt-16 md:pb-16">
        <Container>
          <StatusPill>Internal · Phase 1</StatusPill>
          <h1 className="mt-5 max-w-[16ch] text-display-xl text-balance text-fg">Motion lab.</h1>
          <p className="mt-6 max-w-[56ch] text-body text-fg-secondary">
            Every primitive, at the shared scale. Scroll slowly, resize to 360, turn on reduced motion,
            then turn JavaScript off. Each section should read completely in all four states.
          </p>
          <div className="mt-10">
            <DrawRule />
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <p className="text-label text-fg-muted">01 · Reveal</p>
          <Reveal className="mt-5">
            <h2 className="max-w-[22ch] text-display-lg text-balance text-fg">
              Precision is a sequence, not an effect.
            </h2>
            <p className="mt-6 max-w-[56ch] text-body text-fg-secondary">
              The primitive hides content only while it is below the fold. If it is already on screen at
              load, it stays final and does not wait for JavaScript. That is what keeps the first paint
              and the LCP element honest.
            </p>
          </Reveal>

          <Stagger className="mt-14 grid gap-px border-t border-hair sm:grid-cols-3" gap={0.08}>
            {[
              ["12px", "arrival distance"],
              ["560ms", "shared beat"],
              ["once", "then still"],
            ].map(([value, label], index) => (
              <StaggerItem key={label} index={index} className="border-b border-hair py-6 sm:border-b-0">
                <p className="font-serif text-[2rem] leading-none tracking-tight text-fg">{value}</p>
                <p className="mt-2 text-small text-fg-muted">{label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section bordered band="sunken">
        <Container>
          <p className="text-label text-fg-muted">02 · MaskLine</p>
          <div className="mt-6 max-w-[42rem]">
            {["A line of type", "waits inside", "its own height."].map((line, index) => (
              <MaskLine key={line} delay={index * 0.055}>
                <h2 className="text-display-xl text-fg">{line}</h2>
              </MaskLine>
            ))}
          </div>
          <p className="mt-8 max-w-[52ch] text-body text-fg-secondary">
            The text is opaque the whole time; only the window moves. No headline fades in from zero.
          </p>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <p className="text-label text-fg-muted">03 · DrawRule</p>
          <div className="mt-8 grid gap-8">
            {rows.map(([n, name, note], index) => (
              <div key={name}>
                <DrawRule delay={index * 0.06} />
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                  <p className="font-serif text-title text-fg">
                    <span className="mr-3 font-sans text-data text-fg-muted">{n}</span>
                    {name}
                  </p>
                  <p className="text-small text-fg-secondary">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section bordered band="sunken">
        <Container>
          <p className="text-label text-fg-muted">04 · ClipReveal</p>
          <ClipReveal
            wrapperClassName="mt-8"
            className="border border-hair bg-paper p-7 shadow-warm-sm md:p-10"
          >
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <p className="text-label text-fg-muted">Specimen</p>
                <p className="mt-3 max-w-[20ch] text-display-md text-fg">
                  The surface opens from its bottom edge.
                </p>
              </div>
              <span className="text-data text-fg-muted">560ms</span>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-px bg-hair">
              {[42, 68, 31].map((n) => (
                <div key={n} className="bg-paper p-4">
                  <p className="font-serif text-2xl text-fg">{n}</p>
                  <p className="mt-1 text-data text-fg-muted">reading</p>
                </div>
              ))}
            </div>
          </ClipReveal>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <p className="text-label text-fg-muted">05 · Stagger</p>
          <Stagger className="mt-8 border-b border-hair">
            {rows.map(([n, name, note], index) => (
              <StaggerItem key={name} index={index} className="grid gap-2 border-t border-hair py-6 sm:grid-cols-[4rem_1fr] sm:gap-8">
                <span className="text-data text-fg-muted">{n}</span>
                <div>
                  <p className="font-serif text-title text-fg">{name}</p>
                  <p className="mt-2 max-w-[46ch] text-small text-fg-secondary">{note}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section bordered band="sunken">
        <Container>
          <p className="text-label text-fg-muted">06 · Scrub</p>
          <div className="mt-6 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <Reveal>
              <h2 className="max-w-[16ch] text-display-lg text-fg">A measurement, not a parallax.</h2>
              <p className="mt-5 max-w-[44ch] text-body text-fg-secondary">
                Desktop only, capped at 28px of travel, disabled below 768 and on coarse pointers. On a
                phone the section is simply still.
              </p>
            </Reveal>
            <Scrub distance={28}>
              <div className="border border-hair bg-paper p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-label text-fg-muted">Scroll offset</span>
                  <span className="text-data text-fg-muted">±28px</span>
                </div>
                <div className="mt-8 h-px w-full bg-hair">
                  <div className="h-px w-2/3 bg-accent-deep" />
                </div>
                <p className="mt-6 font-serif text-display-md text-fg">The page keeps its own speed.</p>
              </div>
            </Scrub>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <DrawRule />
          <p className="mt-6 max-w-[58ch] text-small text-fg-secondary">
            Reduced motion: everything is final and still. JavaScript off: everything is final and
            still. Neither state loses content, order, or the ability to navigate.
          </p>
        </Container>
      </Section>
    </div>
  );
}
