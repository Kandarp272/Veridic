"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { nav, whatsappHref } from "@/lib/site";
import { PaperPlaneTilt, ChatCircleDots } from "@phosphor-icons/react";

function isHere(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks() {
  const pathname = usePathname() ?? "";

  return (
    <nav
      aria-label="Primary"
      className="hidden h-full items-center gap-0 md:flex"
    >
      {nav.map((item) => {
        const here = isHere(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={here ? "page" : undefined}
            className={cn(
              "relative flex h-full items-center px-3 font-sans text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent-deep focus-visible:outline-offset-[-2px]",
              here ? "text-fg" : "text-fg-secondary hover:text-fg",
            )}
          >
            <span>{item.label}</span>

            {/* Active bar: 2px accent bar at the bottom of the link, overlapping the header hairline */}
            {here && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNavLinks() {
  const pathname = usePathname() ?? "";

  return (
    <nav aria-label="Mobile" className="flex flex-col gap-2">
      {nav.map((item) => {
        const here = isHere(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={here ? "page" : undefined}
            className={cn(
              "flex items-center justify-between rounded-xl px-4 py-3 font-sans text-sm font-medium transition-colors",
              here
                ? "bg-accent-wash text-accent-deep"
                : "text-fg-secondary hover:bg-ink-soft hover:text-fg",
            )}
          >
            <span>{item.label}</span>
            {here && (
              <span className="size-1.5 rounded-full bg-accent" />
            )}
          </Link>
        );
      })}

      <div className="mt-4 border-t border-hair pt-4">
        <HeaderCta variant="mobile" />
      </div>
    </nav>
  );
}

/**
 * Header Call to Action:
 * Flat accent button, 1px border, color change only on hover, translateY(1px) active, min-h-[44px].
 */
export function HeaderCta({ variant = "capsule" }: { variant?: "capsule" | "mobile" | "text" }) {
  const pathname = usePathname() ?? "";
  const onContact = isHere(pathname, "/contact");

  const baseClasses =
    "group relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-accent-deep bg-accent-deep px-5 py-2.5 font-sans text-xs font-semibold text-[#FBF8F1] transition-colors duration-150 hover:border-[#8E3F18] hover:bg-[#8E3F18] active:translate-y-px motion-reduce:active:translate-y-0 focus-visible:outline-2 focus-visible:outline-accent-deep focus-visible:outline-offset-2";

  if (onContact) {
    return (
      <a
        href={whatsappHref("Hello Veridic, I want to ask about a classroom pilot.")}
        target="_blank"
        rel="noreferrer noopener"
        className={cn(baseClasses, variant === "mobile" && "w-full py-3 text-sm")}
      >
        <ChatCircleDots size={14} weight="bold" />
        <span>WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact"
      className={cn(baseClasses, variant === "mobile" && "w-full py-3 text-sm")}
    >
      <PaperPlaneTilt size={14} weight="bold" />
      <span>Talk to us</span>
    </Link>
  );
}
