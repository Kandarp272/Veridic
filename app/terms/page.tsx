import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui";
import { mailtoHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms that apply to using the Veridic website.",
  alternates: { canonical: "/terms" },
};

const updated = "November 2026";

export default function TermsPage() {
  return (
    <Container className="py-14 md:py-20">
      <Eyebrow>LEGAL</Eyebrow>
      <h1 className="text-display-lg mt-6 max-w-3xl text-balance text-fg leading-[1.1]">
        <span className="font-sans font-bold text-fg">Terms</span>{" "}
        <span className="font-serif font-normal text-fg/85">of use.</span>
      </h1>
      <p className="text-body-lg mt-6 max-w-2xl text-fg-secondary leading-relaxed">
        These terms cover this website only. Using a {site.name} product is governed by a separate agreement.
      </p>
      <p className="mt-4 text-sm text-fg-muted">Last updated: {updated}</p>
      <p className="mt-3 text-xs italic leading-relaxed text-fg-muted">
        These terms have been written in good faith and are accurate for this site. They have not yet been formally
        reviewed by legal counsel.
      </p>

      <article className="rich-text mt-14 max-w-2xl">
        <h2>Using this site</h2>
        <p>
          This website is operated by {site.legalName}. By using it you accept these terms. If you do not accept
          them, please do not use the site.
        </p>
        <p>
          You may read, quote and link to anything published here. You may not attempt to disrupt the site, gain
          unauthorised access to it, or use it to send unlawful, misleading or abusive material.
        </p>

        <h2>What is on the site</h2>
        <p>
          We describe our research and products here as accurately as we can. Descriptions are not a specification:
          products change, features move, and statements about work in progress are statements of intent, not
          commitments.
        </p>
        <p>
          Nothing on this site is advice (technical, legal or otherwise) and nothing here is an offer capable of
          acceptance. Commercial terms are agreed in writing, separately, and that agreement prevails over anything
          on this page.
        </p>

        <h2>Product status</h2>
        <p>
          {site.product.name} is in alpha. It is being tested with a limited group of schools and it will change.
          If you need a system with fixed behaviour and a long support history, it is not ready for you yet, and we
          would rather say so plainly.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The {site.name} name, the {site.name} mark, and the content of this site belong to {site.legalName} unless
          stated otherwise. You may not use our marks in a way that suggests endorsement or partnership without our
          written permission.
        </p>
        <p>Third-party names and logos mentioned on this site remain the property of their owners.</p>

        <h2>Links to other sites</h2>
        <p>
          We link to sites we do not control, including our product's own site. We are not responsible for their
          content, their availability or their privacy practices.
        </p>

        <h2>Availability</h2>
        <p>
          We aim to keep this site available, but we do not promise uninterrupted access. We may change or remove
          any part of it at any time without notice.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, {site.legalName} is not liable for any indirect or consequential loss
          arising from your use of this site, or from reliance on anything published on it. Nothing in these terms
          limits liability that cannot lawfully be limited.
        </p>

        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of India. The courts at {site.location.city}, {site.location.region}
          have exclusive jurisdiction over any dispute arising from them.
        </p>

        <h2>Changes</h2>
        <p>
          We may update these terms. The date at the top of the page shows the current version, and continued use of
          the site after a change means you accept the updated terms.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={mailtoHref("Terms")}>{site.contact.email}</a>.
        </p>
      </article>
    </Container>
  );
}
