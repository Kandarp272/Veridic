"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Reveal: Smooth scroll-reveal with soft blur-fade-rise.
 * Falls back cleanly when IntersectionObserver is not available or reduced-motion is requested.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: "600ms",
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={cn(
        "transition-all",
        isVisible
          ? "opacity-100 translate-y-0 filter-none"
          : "opacity-0 translate-y-4 blur-[3px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * CountUp: Animates a numeric stat when scrolled into view.
 * Supports prefixes (e.g. ₹), suffixes (e.g. s, +), and commas.
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  duration = 1200,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState<number>(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      setHasAnimated(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.unobserve(el);

          const startTime = performance.now();
          const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutCubic(progress);
            setCount(Math.round(eased * value));

            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration, hasAnimated]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

/**
 * Marquee: 45s infinite smooth ticker with hover-pause and aria-hidden duplicate track.
 */
export function Marquee({
  items,
  className,
  speed = 45,
}: {
  items: string[];
  className?: string;
  speed?: number;
}) {
  return (
    <div
      className={cn(
        "group relative flex w-full overflow-hidden select-none border-y border-hair bg-ink-sunken py-3.5",
        className,
      )}
    >
      <div
        className="flex shrink-0 items-center justify-around gap-8 whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s` }}
      >
        {items.map((item, idx) => (
          <div key={`m1-${idx}`} className="flex items-center gap-8">
            <span className="text-eyebrow text-fg-secondary font-medium tracking-[0.16em]">
              {item}
            </span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="flex shrink-0 items-center justify-around gap-8 whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s` }}
      >
        {items.map((item, idx) => (
          <div key={`m2-${idx}`} className="flex items-center gap-8">
            <span className="text-eyebrow text-fg-secondary font-medium tracking-[0.16em]">
              {item}
            </span>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Magnetic: Subtle button translate towards cursor on desktop pointers.
 */
export function Magnetic({
  children,
  className,
  maxOffset = 6,
}: {
  children: React.ReactNode;
  className?: string;
  maxOffset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    const distance = Math.sqrt(x * x + y * y);
    const maxDist = Math.max(rect.width, rect.height) / 2;
    const force = Math.min(distance / maxDist, 1);

    setOffset({
      x: (x / distance) * force * maxOffset || 0,
      y: (y / distance) * force * maxOffset || 0,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 ? "transform 350ms cubic-bezier(0.16, 1, 0.3, 1)" : "none",
      }}
      className={cn("inline-block", className)}
    >
      {children}
    </div>
  );
}
