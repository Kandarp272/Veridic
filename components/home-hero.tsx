import { ButtonLink, Container } from "@/components/ui";
import { site } from "@/lib/site";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 items-center">
          {/* Left Column: Bold Sans Anchor transitioning into Newsreader Serif */}
          <div className="flex flex-col justify-center">
            <div className="hero-eyebrow flex items-center gap-2 font-mono text-xs text-fg-muted">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              <span>Applied AI Research Lab · {site.location.city}</span>
            </div>

            {/* Hybrid Typography: Bold Sans Anchor transitioning into Newsreader Serif */}
            <div className="mt-6">
              <h1 className="font-sans text-3xl font-extrabold tracking-tight text-fg sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
                AI research and edge systems that leave the lab.
              </h1>
              <p className="mt-5 max-w-[62ch] font-serif text-xl leading-relaxed text-fg-secondary sm:text-2xl sm:leading-relaxed">
                Perception and speech models for ₹8,000 Android phones, noisy rooms, and schools the network does not reach.
              </p>
            </div>

            <div className="hero-actions mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="/contact">
                Talk to us
              </ButtonLink>
              <ButtonLink href="/research" variant="secondary">
                Explore research threads
              </ButtonLink>
            </div>

            {/* Minimalist Trust & Deployment Proof */}
            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-hair/70 pt-6 font-mono text-xs text-fg-muted">
              <div className="flex items-center gap-2">
                <Sparkle size={14} className="text-accent" />
                <span>Ahmedabad, Gujarat</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-accent" />
                <span>On-device inference</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-accent" />
                <span>No photograph on disk</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Specimen Card (Quiet, static, hairline rules, real figures with sources shown, labeled illustrative) */}
          <div className="hero-specimen rounded-2xl border border-hair bg-paper p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between border-b border-hair pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold text-accent-deep uppercase tracking-wider">
                  Deployment Specimen
                </p>
                <p className="font-mono text-xs text-fg mt-0.5">Shikshak Sahayak · Alpha Trial</p>
              </div>
              <span className="rounded-full border border-hair bg-ink-soft px-2.5 py-1 font-mono text-[10px] text-fg-muted">
                Illustrative
              </span>
            </div>

            <div className="mt-6 space-y-4">
              <div className="border-b border-hair pb-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-fg-muted">Attendance Batch</span>
                  <span className="font-mono text-xs font-semibold text-fg">40 students in &lt;30s</span>
                </div>
                <p className="mt-1 text-xs text-fg-secondary">
                  Source: Classroom pilot register benchmark (Class 8B)
                </p>
              </div>

              <div className="border-b border-hair pb-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-fg-muted">Hardware Floor</span>
                  <span className="font-mono text-xs font-semibold text-fg">₹8,000 Android Phone</span>
                </div>
                <p className="mt-1 text-xs text-fg-secondary">
                  Method: On-device inference, MediaTek Helio / 4GB RAM, zero cloud dependency
                </p>
              </div>

              <div className="border-b border-hair pb-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-fg-muted">Storage Privacy</span>
                  <span className="font-mono text-xs font-semibold text-fg">0 photos on disk</span>
                </div>
                <p className="mt-1 text-xs text-fg-secondary">
                  Method: Volatile RAM sensor capture purged after 512-D vector extraction
                </p>
              </div>

              <div className="pt-2">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-fg-muted">Current Cohort</span>
                  <span className="font-mono text-xs font-semibold text-accent-deep">50 Pilot Schools</span>
                </div>
                <p className="mt-1 text-xs text-fg-secondary">
                  Status: Alpha deployment with priority to Gujarat state schools
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-hair pt-4 text-[11px] font-mono text-fg-muted">
              Note: Every metric is verified in pilot rooms, not on synthetic cloud benchmarks.
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
