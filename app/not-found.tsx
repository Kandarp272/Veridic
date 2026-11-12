import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/motion";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center overflow-hidden py-20 md:py-28">
      <Container className="relative z-10">
        <Reveal>
          <Eyebrow className="mb-6">ERROR 404</Eyebrow>
          <h1 className="font-display text-display-lg text-fg max-w-2xl text-balance">
            This page is not here.
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-fg-secondary leading-relaxed">
            Either it moved, or it was never written. The rest of the lab is still standing.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href="/">Back to the homepage</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Tell us what you were looking for
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
