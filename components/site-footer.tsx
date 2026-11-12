import Link from "next/link";
import { Container } from "@/components/ui";
import { Horizon } from "@/components/horizon";
import { Logo } from "@/components/logo";
import { footerColumns, legalLinks, mailtoHref, site, whatsappHref } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-sunken text-fg border-t border-hair">
      <Container className="relative z-10 pb-16 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
          <div>
            <Logo height={30} variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-fg-secondary">{site.tagline}</p>
            <p className="mt-5 text-eyebrow text-fg-muted font-mono">{site.location.label}</p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-eyebrow text-fg-muted font-mono font-medium">{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-fg-secondary transition-colors duration-200 hover:text-accent-deep"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-hair pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={mailtoHref()}
              className="text-fg font-medium transition-colors duration-200 hover:text-accent-deep"
            >
              {site.contact.email}
            </a>
            <a
              href={whatsappHref(`Hello ${site.name} - I'd like to talk.`)}
              target="_blank"
              rel="noreferrer noopener"
              className="text-fg-secondary transition-colors duration-200 hover:text-accent-deep"
            >
              WhatsApp {site.contact.whatsappLabel}
            </a>
          </div>
          <p className="text-fg-muted text-xs font-mono">{site.contact.responseTime}</p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-hair pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-fg-muted font-mono">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-fg-muted transition-colors duration-200 hover:text-fg font-mono"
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
