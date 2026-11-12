import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui";
import { mailtoHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What the Veridic website collects, why, how long it is kept, and who processes it. Plain language, no tracking.",
  alternates: { canonical: "/privacy" },
};

const updated = "November 2026";

export default function PrivacyPage() {
  return (
    <Container className="py-14 md:py-20">
      <Eyebrow>LEGAL</Eyebrow>
      <h1 className="text-display-lg mt-6 max-w-3xl text-balance text-fg leading-[1.1]">
        <span className="font-sans font-bold text-fg">Privacy</span>{" "}
        <span className="font-serif font-normal text-fg/85">notice.</span>
      </h1>
      <p className="text-body-lg mt-6 max-w-2xl text-fg-secondary leading-relaxed">
        This site is run by {site.legalName} in {site.location.label}. It does not track you. Here is exactly what
        it does collect, and what happens to it.
      </p>
      <p className="mt-4 text-sm text-fg-muted">Last updated: {updated}</p>
      <p className="mt-3 text-xs italic leading-relaxed text-fg-muted">
        This notice has been written in good faith and is accurate for the technology described. It has not yet been
        formally reviewed by legal counsel.
      </p>

      <article className="rich-text mt-14 max-w-2xl">
        <h2>Short version</h2>
        <ul>
          <li>We collect what you type into the contact and careers forms, and nothing else.</li>
          <li>We use it to reply to you. We do not sell it, rent it, or add you to a mailing list.</li>
          <li>No advertising trackers, no third-party analytics scripts, and no cookies of our own.</li>
          <li>Our hosting and email providers process data on our behalf, and only for that purpose.</li>
        </ul>

        <h2>What we collect</h2>
        <h3>Information you send us</h3>
        <p>If you use a form on this site, we receive the fields you fill in:</p>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, email address, an optional school or organisation name, the
            reason you selected, and your message.
          </li>
          <li>
            <strong>Careers form:</strong> your name, email address, the area you selected, an optional link to
            your work or CV, and your message.
          </li>
        </ul>
        <p>
          Providing this information is voluntary. If you would rather not use a form, the direct email address is
          in the footer and on the contact page.
        </p>

        <h3>Technical information</h3>
        <p>
          Like any website, our hosting provider records standard request logs (IP address, user agent, the page
          requested and the time of the request) to serve the site, prevent abuse and diagnose faults. These logs
          are not used to build profiles of visitors, and we do not combine them with form submissions.
        </p>

        <h3>What we do not collect</h3>
        <ul>
          <li>
            No advertising, social, or cross-site tracking cookies. We count page views using Vercel Analytics,
            which does not use cookies, does not identify you, and does not build profiles.
          </li>
          <li>No cross-site identifiers or fingerprinting.</li>
          <li>No payment details: we do not take payments through this site.</li>
        </ul>

        <h2>Why we process it</h2>
        <p>
          To answer your enquiry, to assess an application, and to keep a record of that correspondence. Where the
          law requires a lawful basis, we rely on your consent (given by submitting the form) and our legitimate
          interest in responding to people who contact us.
        </p>

        <h2>How long we keep it</h2>
        <ul>
          <li>
            <strong>Enquiries:</strong> kept while the conversation is active, then for up to two years so that we
            can pick it up again if you return.
          </li>
          <li>
            <strong>Applications:</strong> kept for six months, then deleted unless you ask us to keep them longer.
          </li>
        </ul>
        <p>You can ask us to delete either at any time.</p>

        <h2>Who processes it</h2>
        <p>We keep the list short and we do not add to it silently:</p>
        <ul>
          <li>
            <strong>Hosting:</strong> Vercel, which serves this site and holds request logs.
          </li>
          <li>
            <strong>Email delivery:</strong> Resend, which transmits form submissions to our inbox.
          </li>
          <li>
            <strong>Analytics:</strong> Vercel Analytics, which counts page views without cookies or personal
            identifiers.
          </li>
        </ul>
        <p>
          Both are data processors acting on our instructions. Because they operate infrastructure outside India,
          your information may be transferred to and processed in other countries. We choose providers that apply
          recognised contractual safeguards to such transfers.
        </p>
        <p>We will not share your information with anyone else, except where the law compels us to.</p>

        <h2>Children</h2>
        <p>
          This website is aimed at adults: school administrators, researchers, journalists and candidates. We do
          not knowingly accept personal information about children through it, and we ask that you do not send any.
        </p>
        <p>
          Our product, {site.product.name}, is used by schools and does involve student data. That data is governed
          by the product's own privacy policy and by the agreement between the school and us, not by this notice.
          Schools remain responsible for the consent they collect from parents. If your question concerns a
          specific school's deployment, write to us and we will point you to the right document.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask us for a copy of what we hold about you, ask us to correct it, or ask us to delete it. Under
          India's Digital Personal Data Protection Act, 2023 you also have the right to nominate someone to act for
          you, and to complain to the Data Protection Board of India. We would rather you came to us first.
        </p>
        <p>
          Write to{" "}
          <a href={mailtoHref("Data request")}>{site.contact.email}</a> with the subject line "Data request". We
          reply within a reasonable period, normally within thirty days.
        </p>

        <h2>Security</h2>
        <p>
          The site is served over HTTPS, form submissions are transmitted over TLS, and access to our inbox is
          restricted to the team. No system is perfect; if we ever become aware of a breach affecting your
          information, we will tell you directly and inform the relevant authority as required.
        </p>

        <h2>Changes</h2>
        <p>
          If this notice changes in a way that matters, we will update the date at the top of this page. We will not
          retroactively change how we treat information we already hold.
        </p>

        <h2>Contact</h2>
        <p>
          {site.legalName}, {site.location.label}.{" "}
          <a href={mailtoHref("Privacy")}>{site.contact.email}</a>.
        </p>
      </article>
    </Container>
  );
}
