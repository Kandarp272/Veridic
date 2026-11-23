"use client";

import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { TransitionEvent } from "react";

/**
 * Route transition.
 *
 * Next's App Router swaps the page the moment the new RSC payload lands, so a
 * template-level exit animation has nothing left to animate. Instead a sheet of
 * the site's own paper closes over the old route on internal link intent, waits
 * for the new route, then lifts off it. Nothing white ever shows through.
 *
 * The sheet is transform-only, sits under the founder intro, and is inert with
 * JavaScript off or reduced motion on. Focus moves to the new page's main
 * landmark once the route has actually changed.
 */

type Phase = "idle" | "closing" | "closed" | "opening";

// Mirrors the CSS: closing is 0.66 of --dur-route, opening is the full token.
const EXIT_MS = 277;
const ENTER_MS = 420;
const CLOSE_GUARD_MS = 2400;

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function PageTransition() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");

  const phaseRef = useRef<Phase>("idle");
  const pendingOpen = useRef(false);
  const seenPath = useRef(pathname);
  const mounted = useRef(false);
  const reduceRef = useRef(Boolean(reduce));

  const commit = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const open = useCallback(() => {
    pendingOpen.current = false;
    if (reduceRef.current) return;
    commit("opening");
  }, [commit]);

  const close = useCallback(() => {
    if (reduceRef.current) return;
    if (phaseRef.current === "closing" || phaseRef.current === "closed") return;
    commit("closing");
  }, [commit]);

  // Keep the media query current without re-binding every listener.
  useEffect(() => {
    reduceRef.current = Boolean(reduce);
    if (reduce && phaseRef.current !== "idle") {
      pendingOpen.current = false;
      commit("idle");
    }
  }, [reduce, commit]);

  const onTransitionEnd = useCallback(
    (event: TransitionEvent<HTMLDivElement>) => {
      if (event.propertyName !== "transform") return;

      if (phaseRef.current === "closing") {
        commit("closed");
        if (pendingOpen.current) {
          pendingOpen.current = false;
          // Let the covered state paint once before lifting.
          requestAnimationFrame(() => open());
        }
      } else if (phaseRef.current === "opening") {
        commit("idle");
      }
    },
    [commit, open],
  );

  // Safety nets: a transitionend that never fires must not strand the sheet.
  useEffect(() => {
    if (phase === "closing") {
      const id = window.setTimeout(() => {
        if (phaseRef.current !== "closing") return;
        commit("closed");
        if (pendingOpen.current) {
          pendingOpen.current = false;
          open();
        }
      }, EXIT_MS + 90);
      return () => window.clearTimeout(id);
    }

    if (phase === "opening") {
      const id = window.setTimeout(() => {
        if (phaseRef.current === "opening") commit("idle");
      }, ENTER_MS + 90);
      return () => window.clearTimeout(id);
    }

    if (phase === "closed") {
      // If a navigation never arrives, uncover the old page again.
      const id = window.setTimeout(() => {
        if (phaseRef.current === "closed" && !pendingOpen.current) open();
      }, CLOSE_GUARD_MS);
      return () => window.clearTimeout(id);
    }
  }, [phase, commit, open]);

  // Close on intent, not on navigation. Next's Link still owns the navigation:
  // we only read the click, never prevent it.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (reduceRef.current) return;
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.protocol !== "http:" && url.protocol !== "https:") return;
      // Same document: hash or query navigation is not a route change.
      if (url.pathname === window.location.pathname) return;

      close();
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [close]);

  // Back/forward has no click intent. Cover in the popstate tick, before the
  // new route renders, then let the pathname effect lift the sheet.
  useEffect(() => {
    function onPopState() {
      if (reduceRef.current) return;
      if (window.location.pathname === seenPath.current) return;
      if (phaseRef.current === "idle") commit("closed");
    }

    function onPageShow(event: PageTransitionEvent) {
      if (!event.persisted) return;
      pendingOpen.current = false;
      commit("idle");
    }

    window.addEventListener("popstate", onPopState);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [commit]);

  useIsoLayoutEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      seenPath.current = pathname;
      return;
    }

    if (seenPath.current === pathname) return;
    seenPath.current = pathname;

    // The new route is mounted; hand the keyboard and the screen reader to it.
    document.getElementById("main-content")?.focus({ preventScroll: true });

    if (reduceRef.current) return;

    const current = phaseRef.current;
    if (current === "closing") {
      pendingOpen.current = true;
      return;
    }
    if (current === "opening") {
      commit("closed");
      requestAnimationFrame(() => open());
      return;
    }
    if (current === "closed") {
      open();
      return;
    }

    // Programmatic navigation with no link intent: cover, then lift.
    commit("closed");
    requestAnimationFrame(() => open());
  }, [pathname, commit, open]);

  return (
    <div
      className="route-veil"
      data-phase={phase}
      aria-hidden="true"
      onTransitionEnd={onTransitionEnd}
    />
  );
}
