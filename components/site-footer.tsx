import Link from "next/link";
import { Container } from "@/components/ui";
import { Horizon } from "@/components/horizon";
import { Logo } from "@/components/logo";
import { footerColumns, legalLinks, mailtoHref, site, whatsappHref } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-espresso text-espresso-fg border-t border-espresso-hair">
      <Container className="relative z-10 pb-16 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
          <div>
            <Logo height={30} variant="dark" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#D2C8BA]">{site.tagline}</p>
            <p className="mt-5 text-eyebrow text-[#9E9484] font-mono">{site.location.label}</p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-eyebrow text-[#9E9484] font-mono font-medium">{column.title}</h2>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#D2C8BA] transition-colors duration-200 hover:text-[#D97B4A]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-espresso-hair pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={mailtoHref()}
              className="text-espresso-fg transition-colors duration-200 hover:text-[#D97B4A]"
            >
              {site.contact.email}
            </a>
            <a
              href={whatsappHref(`Hello ${site.name} — I'd like to talk.`)}
              target="_blank"
              rel="noreferrer noopener"
              className="text-[#D2C8BA] transition-colors duration-200 hover:text-[#D97B4A]"
            >
              WhatsApp {site.contact.whatsappLabel}
            </a>
          </div>
          <p className="text-[#9E9484] text-xs font-mono">{site.contact.responseTime}</p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-espresso-hair pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#9E9484] font-mono">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-[#9E9484] transition-colors duration-200 hover:text-espresso-fg font-mono"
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
