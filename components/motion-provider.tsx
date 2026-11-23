"use client";

import { MotionConfig } from "motion/react";
import { useEffect } from "react";
import type { ReactNode } from "react";

/**
 * Owns the two global motion decisions:
 *
 * - `MotionConfig reducedMotion="user"` makes every Motion primitive respect
 *   the OS setting without each component checking it.
 * - Lenis smooths wheel scrolling on desktop only, after hydration. Touch
 *   devices keep native scrolling and reduced-motion users never get it.
 *
 * No visual state lives here, so the server-rendered page is unchanged.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    let instance: import("lenis").default | null = null;
    let frame = 0;
    let started = false;
    let dead = false;

    const shouldRun = () => !reduce.matches && !coarse.matches;

    async function start() {
      if (started || dead || !shouldRun()) return;
      started = true;

      const { default: Lenis } = await import("lenis");

      // The media query can change while the chunk is loading.
      if (dead || !shouldRun()) {
        started = false;
        return;
      }

      instance = new Lenis({
        duration: 1.05,
        smoothWheel: true,
      });

      // Lenis stamps `lenis` onto <html> in its constructor. React may still
      // be hydrating the root element at this point, and an unexpected class
      // there is a hydration mismatch. Remove it now; Lenis re-adds its state
      // classes on the first scroll, after hydration is finished.
      instance.rootElement.classList.remove("lenis");

      const raf = (time: number) => {
        instance?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    }

    function stop() {
      started = false;
      cancelAnimationFrame(frame);
      instance?.destroy();
      instance = null;
    }

    function sync() {
      if (shouldRun()) {
        void start();
      } else {
        stop();
      }
    }

    sync();
    reduce.addEventListener("change", sync);
    coarse.addEventListener("change", sync);

    return () => {
      dead = true;
      reduce.removeEventListener("change", sync);
      coarse.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
