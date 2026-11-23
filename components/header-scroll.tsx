"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Marks the header as scrolled so CSS can shift its background, hairline and
 * optical scale. No React state: the header never re-renders while scrolling,
 * and with JS off it simply keeps its resting treatment.
 */
export function HeaderScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const found = document.querySelector<HTMLElement>("[data-site-header]");
    if (!found) return;
    const header = found;

    let frame = 0;

    function sync() {
      frame = 0;
      const next = window.scrollY > 12 ? "true" : "false";
      if (header.dataset.scrolled !== next) header.dataset.scrolled = next;
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(sync);
    }

    sync();
    const initial = window.requestAnimationFrame(sync);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(initial);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
