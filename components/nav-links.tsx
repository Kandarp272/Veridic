"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { nav, whatsappHref } from "@/lib/site";

/**
 * Navigation needs the current path to mark the section you are in. That is the
 * only reason these are client components: they render on the server with the
 * right path already resolved, so nothing shifts on hydration.
 */

function isHere(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks() {
  const pathname = usePathname() ?? "";

  return (
    <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
      {nav.map((item) => {
        const here = isHere(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={here ? "page" : undefined}
            className={cn(
              // py-1, not a taller look: a landscape phone gets this nav, and a
              // 20px-tall link is under the 24px target minimum.
              "relative py-1 text-sm transition-colors duration-200",
              here ? "text-fg" : "text-fg-secondary hover:text-fg",
            )}
          >
            {item.label}
            {/* The rule under the current section, in the same hairline language
                as everything else. Transform only, so it costs no layout. */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute -bottom-1 left-0 h-px w-full origin-left bg-fg/45 transition-transform duration-200 ease-enter",
                here ? "scale-x-100" : "scale-x-0",
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNavLinks() {
  const pathname = usePathname() ?? "";

  return (
    <nav aria-label="Mobile" className="flex flex-col">
      {nav.map((item) => {
        const here = isHere(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={here ? "page" : undefined}
            className={cn(
              "flex items-center justify-between border-b py-4 text-base transition-colors",
              here ? "border-white/25 text-fg" : "border-hair text-fg-secondary hover:text-fg",
            )}
          >
            {item.label}
            {here ? (
              <span aria-hidden="true" className="text-micro text-fg-muted">
                Here
              </span>
            ) : null}
          </Link>
        );
      })}
      <div className="pt-6">
        <HeaderCta variant="text" />
      </div>
    </nav>
  );
}

/**
 * The header call to action. On the contact page "Talk to us" pointed at the
 * page you were already on, so it becomes the faster channel instead.
 */
export function HeaderCta({ variant = "pill" }: { variant?: "pill" | "text" }) {
  const pathname = usePathname() ?? "";
  const onContact = isHere(pathname, "/contact");

  const pill =
    "inline-flex min-h-11 items-center rounded-full border border-hair-strong px-4 py-2 text-sm font-medium text-fg transition-colors duration-200 hover:border-white/35 hover:bg-white/5";
  const text = "text-base font-medium text-fg transition-colors hover:text-silver-2";

  if (onContact) {
    return (
      <a
        href={whatsappHref("Hello Veridic — I would like to talk about a pilot.")}
        target="_blank"
        rel="noreferrer noopener"
        className={variant === "pill" ? pill : text}
      >
        WhatsApp us
        {variant === "text" ? <span aria-hidden="true"> →</span> : null}
      </a>
    );
  }

  return (
    <Link href="/contact" className={variant === "pill" ? pill : text}>
      Talk to us
      {variant === "text" ? <span aria-hidden="true"> →</span> : null}
    </Link>
  );
}
