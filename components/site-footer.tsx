import Link from "next/link";
import { Container } from "@/components/ui";
import { Logo } from "@/components/logo";
import { Stagger, StaggerItem } from "@/components/motion-primitives";
import { footerColumns, legalLinks, mailtoHref, site, whatsappHref } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hair bg-ink-sunken text-fg">
      <Container className="pb-14 pt-20">
        <Stagger className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
          <StaggerItem>
            <Logo height={30} variant="light" />
            <p className="mt-5 max-w-xs text-small leading-relaxed text-fg-secondary">{site.tagline}</p>
            <p className="mt-5 text-small text-fg-muted">{site.location.label}</p>
          </StaggerItem>

          {footerColumns.map((column, index) => (
            <StaggerItem key={column.title} index={index + 1}>
              <nav aria-label={column.title}>
                <h2 className="text-small font-medium text-fg-muted">{column.title}</h2>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="link-underline text-small text-fg-secondary transition-colors duration-[var(--dur-hover)] can-hover:hover:text-accent-deep"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-16 flex flex-col gap-3 border-t border-hair pt-8 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={mailtoHref()}
              className="link-underline text-small font-medium text-fg transition-colors duration-[var(--dur-hover)] can-hover:hover:text-accent-deep"
            >
              {site.contact.email}
            </a>
            <a
              href={whatsappHref(`Hello ${site.name} - I'd like to talk.`)}
              target="_blank"
              rel="noreferrer noopener"
              className="link-underline text-small text-fg-secondary transition-colors duration-[var(--dur-hover)] can-hover:hover:text-accent-deep"
            >
              WhatsApp {site.contact.whatsappLabel}
            </a>
          </div>
          <p className="text-small text-fg-muted">{site.contact.responseTime}</p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-hair pt-8 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-small text-fg-muted">
            © {year} {site.legalName}
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-small text-fg-muted transition-colors duration-[var(--dur-hover)] can-hover:hover:text-fg"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
