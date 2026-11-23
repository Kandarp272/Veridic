import Link from "next/link";
import { Logo } from "@/components/logo";
import { HeaderCta, NavLinks } from "@/components/nav-links";
import { HeaderScroll } from "@/components/header-scroll";
import { MobileMenu } from "@/components/mobile-menu";

export function SiteHeader() {
  return (
    <header
      data-site-header
      className="site-header fixed inset-x-0 top-0 z-50 h-[calc(4rem+env(safe-area-inset-top,0px))] border-b border-hair/80 backdrop-blur-xl transition-[background-color,border-color] duration-300"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <HeaderScroll />

      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 px-6 sm:gap-4 md:px-10">
        {/* Left Side: Brand Lockup */}
        <Link href="/" className="inline-flex shrink-0 items-center py-1.5" aria-label="Veridic - home">
          <Logo height={24} className="logo-lockup" variant="light" />
        </Link>

        {/* Center: Broadsheet Navigation */}
        <NavLinks />

        {/* Right Side: CTA + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="hidden md:block">
            <HeaderCta />
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
