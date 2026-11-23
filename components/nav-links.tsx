"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { nav, whatsappHref } from "@/lib/site";
import { playClick } from "@/lib/spatial-sound";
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
            onClick={() => playClick()}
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
            onClick={() => playClick()}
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
 * Header Call to Action.
 */
export function HeaderCta({ variant = "capsule" }: { variant?: "capsule" | "mobile" | "text" }) {
  const pathname = usePathname() ?? "";
  const onContact = isHere(pathname, "/contact");

  if (onContact) {
    return (
      <a
        href={whatsappHref("Hello Veridic, I want to ask about a classroom pilot.")}
        target="_blank"
        rel="noreferrer noopener"
        onClick={() => playClick()}
        className={cn(
          "group relative inline-flex items-center gap-2 rounded-full bg-accent-deep px-4 py-1.5 font-mono text-xs font-semibold text-[#FBF8F1] shadow-xs transition-all duration-200 hover:bg-accent hover:scale-[1.02] active:scale-[0.98]",
          variant === "mobile" && "w-full justify-center py-3 text-sm",
        )}
      >
        <ChatCircleDots size={14} weight="bold" />
        <span>WhatsApp</span>
      </a>
    );
  }

  return (
    <Link
      href="/contact"
      onClick={() => playClick()}
      className={cn(
        "group relative inline-flex items-center gap-2 rounded-full bg-accent-deep px-4 py-1.5 font-mono text-xs font-semibold text-[#FBF8F1] shadow-xs transition-all duration-200 hover:bg-accent hover:scale-[1.02] active:scale-[0.98]",
        variant === "mobile" && "w-full justify-center py-3 text-sm",
      )}
    >
      <PaperPlaneTilt size={14} weight="bold" />
      <span>Talk to us</span>
    </Link>
  );
}
