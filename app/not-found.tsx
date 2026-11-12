import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { Horizon } from "@/components/horizon";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center overflow-hidden">
      <Horizon strength={0.9} />
      <Container className="relative z-10 py-24">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="text-display-1 mt-8 max-w-2xl text-balance">This page is not here.</h1>
        <p className="text-lede mt-6 max-w-xl text-fg-secondary">
          Either it moved, or it was never written. The rest of the lab is still standing.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href="/">Back to the homepage</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Tell us what you were looking for
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
