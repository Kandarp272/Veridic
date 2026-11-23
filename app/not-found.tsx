import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center overflow-hidden pt-8 pb-20 md:pt-16 md:pb-28">
      <Container>
        <h1 className="max-w-[16ch] text-display-lg text-balance text-fg">This page is not here.</h1>
        <p className="mt-6 max-w-[48ch] text-body-lg text-fg-secondary">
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
