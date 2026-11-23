import { ButtonLink, Container } from "@/components/ui";
import { site } from "@/lib/site";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24">
      <Container>
        <div className="max-w-[820px]">
          {/* Left Column: Claude-Tier Specimen Hybrid Typography */}
          <div className="flex flex-col justify-center">
            <div className="hero-eyebrow flex items-center gap-2 font-mono text-xs text-fg-muted">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              <span>Applied AI Research Lab · {site.location.city}</span>
            </div>

            {/* Claude-style Hybrid Typography: Bold Sans Anchor transitioning into Newsreader Serif */}
            <div className="mt-6">
              <h1 className="font-sans text-3xl font-extrabold tracking-tight text-fg sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
                AI research and edge systems that leave the lab.
              </h1>
              <p className="mt-5 max-w-[62ch] font-serif text-xl leading-relaxed text-fg-secondary sm:text-2xl sm:leading-relaxed">
                Perception and speech models for ₹8,000 Android phones, noisy rooms, and schools the network does not reach.
              </p>
            </div>

            <div className="hero-actions mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="/contact" className="shadow-[0_8px_24px_rgba(142,63,24,0.18)] can-hover:hover:-translate-y-0.5 can-hover:hover:shadow-[0_12px_28px_rgba(142,63,24,0.24)]">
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
        </div>
      </Container>
    </section>
  );
}
