"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DURATION, EASE, OFFSET, STAGGER } from "@/lib/motion";

/**
 * Shared motion kit.
 *
 * Every primitive renders its final, readable state on the server. After
 * hydration it only hides content that is still below the fold, so the first
 * paint — and the LCP element — is never gated by JavaScript. With JS off, or
 * with reduced motion on, nothing is hidden and nothing moves.
 */

type Phase = "final" | "hidden" | "shown";

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("final");

  useEffect(() => {
    if (reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("final");
      return;
    }

    const element = ref.current;
    if (!element) return;

    // Anything already on screen keeps its final state. Only content that is
    // genuinely below the fold is armed, so hydration cannot flash the hero.
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setPhase("final");
      return;
    }

    setPhase("hidden");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("shown");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reduce]);

  return { ref, phase, reduce: Boolean(reduce) };
}

function arrival(phase: Phase, reduce: boolean, delay = 0) {
  if (phase === "hidden" || reduce) return { duration: 0 };
  return {
    duration: DURATION.beat,
    ease: EASE.enter,
    delay: phase === "shown" ? delay : 0,
  };
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = OFFSET.settle,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const { ref, phase, reduce } = useScrollReveal();
  const hidden = phase === "hidden";

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? y : 0 }}
      transition={arrival(phase, reduce, delay)}
    >
      {children}
    </motion.div>
  );
}

export function MaskLine({
  children,
  className,
  innerClassName,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  delay?: number;
}) {
  const { ref, phase, reduce } = useScrollReveal();
  const hidden = phase === "hidden";

  return (
    <div
      ref={ref}
      // The padding gives descenders room inside the mask; the negative margin
      // removes it from the layout so line rhythm is unchanged.
      className={cn("overflow-hidden pb-[0.12em] -mb-[0.12em]", className)}
    >
      <motion.div
        className={cn("will-change-transform", innerClassName)}
        initial={false}
        animate={{ y: hidden ? `${OFFSET.mask}%` : "0%", opacity: hidden ? 0 : 1 }}
        transition={arrival(phase, reduce, delay)}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function DrawRule({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const { ref, phase, reduce } = useScrollReveal();
  const hidden = phase === "hidden";

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={cn("h-px w-full origin-left bg-hair", className)}
      initial={false}
      animate={{ scaleX: hidden ? 0 : 1 }}
      transition={arrival(phase, reduce, delay)}
    />
  );
}

const HIDDEN_CLIP = {
  bottom: "inset(100% 0 0 0)",
  top: "inset(0 0 100% 0)",
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
} as const;

export function ClipReveal({
  children,
  className,
  wrapperClassName,
  delay = 0,
  from = "bottom",
}: {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  delay?: number;
  from?: keyof typeof HIDDEN_CLIP;
}) {
  const { ref, phase, reduce } = useScrollReveal();
  const hidden = phase === "hidden";

  return (
    // The observer sits on an unclipped wrapper: a 100% clip on the target
    // makes IntersectionObserver report zero intersection, so the target would
    // never be seen and could never reveal itself.
    <div ref={ref} className={wrapperClassName}>
      <motion.div
        className={className}
        initial={false}
        animate={{ clipPath: hidden ? HIDDEN_CLIP[from] : "inset(0 0 0 0)" }}
        transition={arrival(phase, reduce, delay)}
        style={{ willChange: "clip-path" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

type StaggerValue = {
  phase: Phase;
  reduce: boolean;
  delay: number;
  gap: number;
};

const StaggerContext = createContext<StaggerValue>({
  phase: "final",
  reduce: true,
  delay: 0,
  gap: 0,
});

export function Stagger({
  children,
  className,
  delay = 0,
  gap = STAGGER.base,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  gap?: number;
}) {
  const { ref, phase, reduce } = useScrollReveal();

  return (
    <StaggerContext.Provider value={{ phase, reduce, delay, gap }}>
      <div ref={ref} className={className}>
        {children}
      </div>
    </StaggerContext.Provider>
  );
}

export function StaggerItem({
  children,
  className,
  index = 0,
  y = OFFSET.settle,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
  y?: number;
}) {
  const { phase, reduce, delay, gap } = useContext(StaggerContext);
  const hidden = phase === "hidden";

  return (
    <motion.div
      className={className}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? y : 0 }}
      transition={arrival(phase, reduce, delay + index * gap)}
    >
      {children}
    </motion.div>
  );
}

export function Scrub({
  children,
  className,
  distance = OFFSET.scrub,
  axis = "y",
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  axis?: "x" | "y";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [allowed, setAllowed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const value = useSpring(raw, { stiffness: 140, damping: 30, mass: 0.35 });

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const sync = () => setAllowed(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const active = allowed && !reduce;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={active ? (axis === "x" ? { x: value } : { y: value }) : undefined}
    >
      {children}
    </motion.div>
  );
}
