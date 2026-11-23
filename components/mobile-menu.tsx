"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { MobileNavLinks } from "@/components/nav-links";

/**
 * The mobile menu is a native <details>. With JavaScript off it opens and
 * closes on its own. This wrapper only adds the parts a disclosure cannot give
 * itself: an exit beat, focus trapping, Escape, outside-click dismissal, and
 * closing when the route changes.
 *
 * No aria-expanded: native <details>/<summary> semantics handle expanded state.
 */

const CLOSE_MS = 180;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu() {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const lastPath = useRef(pathname);
  const [closing, setClosing] = useState(false);

  const finishClose = useCallback((focusSummary: boolean) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    closingRef.current = false;
    setClosing(false);

    const details = detailsRef.current;
    if (details) details.open = false;
    if (focusSummary) summaryRef.current?.focus();
  }, []);

  const close = useCallback(
    (focusSummary = true) => {
      const details = detailsRef.current;
      if (!details?.open || closingRef.current) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishClose(focusSummary);
        return;
      }

      closingRef.current = true;
      setClosing(true);
      timerRef.current = window.setTimeout(() => finishClose(focusSummary), CLOSE_MS);
    },
    [finishClose],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Close instantly when the shell navigates; the route veil takes over.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (detailsRef.current?.open) finishClose(false);
  }, [pathname, finishClose]);

  // The desktop nav replaces this disclosure at md.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      if (query.matches) finishClose(false);
    };
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, [finishClose]);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const details = detailsRef.current;
      if (!details?.open) return;
      if (details.contains(event.target as Node)) return;
      close(false);
    }

    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [close]);

  function handleToggle() {
    const details = detailsRef.current;
    if (!details) return;

    if (!details.open) {
      closingRef.current = false;
      setClosing(false);
      return;
    }

    closingRef.current = false;
    setClosing(false);
    const first = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
    requestAnimationFrame(() => {
      if (detailsRef.current?.open) first?.focus();
    });
  }

  function handleSummaryClick(event: MouseEvent<HTMLElement>) {
    if (!detailsRef.current?.open) return;
    event.preventDefault();
    close(true);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    const details = detailsRef.current;
    if (!details?.open) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close(true);
      return;
    }

    if (event.key !== "Tab") return;

    const items = [
      summaryRef.current,
      ...Array.from(panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []),
    ].filter((item): item is HTMLElement => Boolean(item));

    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <details
      ref={detailsRef}
      className="group md:hidden"
      onToggle={handleToggle}
      onKeyDown={handleKeyDown}
    >
      <summary
        ref={summaryRef}
        onClick={handleSummaryClick}
        className="flex min-h-11 cursor-pointer list-none items-center gap-2.5 text-small font-medium text-fg transition-colors duration-[var(--dur-hover)] can-hover:hover:text-accent-deep [&::-webkit-details-marker]:hidden"
      >
        <span aria-hidden="true" className="menu-icon">
          <span />
          <span />
        </span>
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline">Close</span>
      </summary>

      <div
        ref={panelRef}
        data-closing={closing ? "true" : undefined}
        className="menu-panel fixed inset-x-0 top-[calc(4rem+env(safe-area-inset-top,0px))] rounded-none border-b border-hair bg-ink p-5 shadow-none backdrop-blur-xl"
      >
        <MobileNavLinks />
      </div>
    </details>
  );
}
