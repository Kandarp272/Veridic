"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface SpotlightProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** Size of the spotlight radial gradient in pixels. Default: 360 */
  size?: number;
  /** Color of the metallic border highlight. Default: "rgba(255, 255, 255, 0.45)" */
  borderColor?: string;
  /** Color of the subtle surface glare bloom. Default: "rgba(255, 255, 255, 0.035)" */
  surfaceColor?: string;
  /** Whether to show the crisp 1px metallic border highlight. Default: true */
  borderHighlight?: boolean;
  /** Whether to show the subtle surface radial sheen. Default: true */
  surfaceHighlight?: boolean;
  /** Class name for the inner content container */
  innerClassName?: string;
  /** Whether the spotlight is disabled */
  disabled?: boolean;
}

export function Spotlight({
  children,
  size = 360,
  borderColor = "rgba(255, 255, 255, 0.45)",
  surfaceColor = "rgba(255, 255, 255, 0.035)",
  borderHighlight = true,
  surfaceHighlight = true,
  className,
  innerClassName,
  disabled = false,
  style,
  onPointerEnter,
  onPointerMove,
  onPointerLeave,
  ...props
}: SpotlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const borderHighlightRef = useRef<HTMLDivElement>(null);
  const surfaceHighlightRef = useRef<HTMLDivElement>(null);

  const [isHovered, setIsHovered] = useState(false);
  const isHoveredRef = useRef(false);
  const prefersReducedMotionRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  const mouseX = useRef(0);
  const mouseY = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = mq.matches;

    const handler = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches;
      if (e.matches) {
        setIsHovered(false);
        isHoveredRef.current = false;
      }
    };

    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const updatePosition = useCallback(() => {
    const x = mouseX.current;
    const y = mouseY.current;

    if (borderHighlightRef.current) {
      borderHighlightRef.current.style.setProperty("--spotlight-x", `${x}px`);
      borderHighlightRef.current.style.setProperty("--spotlight-y", `${y}px`);
    }

    if (surfaceHighlightRef.current) {
      surfaceHighlightRef.current.style.setProperty("--spotlight-x", `${x}px`);
      surfaceHighlightRef.current.style.setProperty("--spotlight-y", `${y}px`);
    }

    rafIdRef.current = null;
  }, []);

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerEnter?.(e);
      if (prefersReducedMotionRef.current || disabled) return;

      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        mouseX.current = e.clientX - rect.left;
        mouseY.current = e.clientY - rect.top;
        updatePosition();
      }

      isHoveredRef.current = true;
      setIsHovered(true);
    },
    [disabled, onPointerEnter, updatePosition],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (prefersReducedMotionRef.current || disabled) return;

      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      mouseX.current = e.clientX - rect.left;
      mouseY.current = e.clientY - rect.top;

      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(updatePosition);
      }
    },
    [disabled, onPointerMove, updatePosition],
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e);
      isHoveredRef.current = false;
      setIsHovered(false);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    },
    [onPointerLeave],
  );

  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const borderMaskStyle: CSSProperties = {
    padding: "1px",
    background: `radial-gradient(${size}px circle at var(--spotlight-x, 0px) var(--spotlight-y, 0px), ${borderColor} 0%, transparent 68%)`,
    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    maskComposite: "exclude",
  };

  const surfaceStyle: CSSProperties = {
    background: `radial-gradient(${size}px circle at var(--spotlight-x, 0px) var(--spotlight-y, 0px), ${surfaceColor} 0%, transparent 65%)`,
  };

  return (
    <div
      ref={containerRef}
      className={cn("group/spotlight relative overflow-hidden rounded-2xl", className)}
      style={style}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {/* 1. Subtle radial surface glare highlight */}
      {surfaceHighlight && !disabled && (
        <div
          ref={surfaceHighlightRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ease-out",
            isHovered ? "opacity-100" : "opacity-0",
          )}
          style={surfaceStyle}
        />
      )}

      {/* 2. Content */}
      <div className={cn("relative z-10 h-full w-full", innerClassName)}>
        {children}
      </div>

      {/* 3. Razor-sharp 1px metallic border highlight */}
      {borderHighlight && !disabled && (
        <div
          ref={borderHighlightRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300 ease-out",
            isHovered ? "opacity-100" : "opacity-0",
          )}
          style={borderMaskStyle}
        />
      )}
    </div>
  );
}
