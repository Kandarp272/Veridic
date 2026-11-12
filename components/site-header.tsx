import Link from "next/link";
import { headers } from "next/headers";
import { Container } from "@/components/ui";
import { Logo } from "@/components/logo";
import { HeaderCta, MobileNavLinks, NavLinks } from "@/components/nav-links";

/**
 * Sticky header. The mobile menu is a native <details> element, so navigation
 * works with JavaScript disabled and there is no hydration cost.
 */
export async function SiteHeader() {
  const headersList = await headers();
  const nonce = headersList.get("x-nonce") ?? undefined;

  return (
    <header className="header-solidify sticky top-0 z-50 border-b border-hair bg-ink/72 backdrop-blur-xl backdrop-saturate-150">
      {/* Runs while the header is still parsing — before the lockup appears —
          so the draw starts at first paint instead of after hydration. Once
          per session; if storage is unavailable nothing is hidden and the
          static mark simply renders. */}
      <script
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html:
            '(function(){try{if(sessionStorage.getItem("veridic:logo"))return;' +
            'sessionStorage.setItem("veridic:logo","1")}catch(e){return}' +
            'var d=document.documentElement;d.classList.add("logo-draw");' +
            'var end=function(e){if(e.animationName!=="draw-lockup")return;' +
            'document.removeEventListener("animationend",end);d.classList.remove("logo-draw")};' +
            'document.addEventListener("animationend",end)})()',
        }}
      />

      <Container className="relative z-10 flex h-16 items-center justify-between gap-6">
        {/* Padding, not size: the mark stays 30px while the link itself becomes
            a 46px target. Invisible in a 64px header, easier on a thumb. */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center py-2"
          aria-label={`${"Veridic"} — home`}
        >
          <Logo height={30} className="logo-lockup" />
        </Link>

        <NavLinks />

        <div className="hidden md:block">
          <HeaderCta />
        </div>

        {/* Mobile: no JavaScript required.
            Deliberately not `relative`: the panel must anchor to the Container
            and span the viewport, not shrink to the width of this button. */}
        <details className="group md:hidden">
          <summary
            className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-hair-strong px-4 text-sm text-fg [&::-webkit-details-marker]:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-3">
              <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-fg" />
              <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-fg transition-transform duration-200 group-open:rotate-90 group-open:opacity-0" />
            </span>
            Menu
          </summary>

          {/* Opaque on purpose: at 97% the page headline underneath still read
              through the menu on a phone. There is nothing worth blurring. */}
          <div className="menu-panel absolute inset-x-0 top-full border-b border-hair bg-ink px-6 pb-8 pt-6">
            <MobileNavLinks />
          </div>
        </details>
      </Container>
    </header>
  );
}
