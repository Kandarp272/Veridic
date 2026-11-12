"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface TiltCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** Maximum tilt rotation angle in degrees. Default: 12 */
  maxTilt?: number;
  /** 3D Perspective depth in pixels. Default: 1000 */
  perspective?: number;
  /** Scale multiplier on hover. Default: 1.02 */
  scale?: number;
  /** Spring smoothing factor (0.05 to 0.3). Higher is snappier, lower is smoother. Default: 0.12 */
  speed?: number;
  /** Whether to render specular glare reflection. Default: true */
  glare?: boolean;
  /** Maximum opacity of the specular glare reflection. Default: 0.18 */
  glareMaxOpacity?: number;
  /** Glare color in RGB/RGBA format. Default: "255, 255, 255" */
  glareColor?: string;
  /** Class name applied to the inner 3D transforming element */
  innerClassName?: string;
  /** Class name applied to the glare layer */
  glareClassName?: string;
  /** Whether tilt effect is disabled. Default: false */
  disabled?: boolean;
}

export function TiltCard({
  children,
  maxTilt = 12,
  perspective = 1000,
  scale = 1.02,
  speed = 0.12,
  glare = true,
  glareMaxOpacity = 0.18,
  glareColor = "255, 255, 255",
  className,
  innerClassName,
  glareClassName,
  disabled = false,
  style,
  onPointerEnter,
  onPointerMove,
  onPointerLeave,
  ...props
}: TiltCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  // Animation state refs (avoid React re-renders during high-frequency pointer movement)
  const isHoveredRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const prefersReducedMotionRef = useRef(false);

  // Current animated values
  const currentRotX = useRef(0);
  const currentRotY = useRef(0);
  const currentScale = useRef(1);
  const currentGlareOpacity = useRef(0);
  const currentGlareX = useRef(50);
  const currentGlareY = useRef(50);

  // Target values
  const targetRotX = useRef(0);
  const targetRotY = useRef(0);
  const targetScale = useRef(1);
  const targetGlareOpacity = useRef(0);
  const targetGlareX = useRef(50);
  const targetGlareY = useRef(50);

  // Check prefers-reduced-motion on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = mq.matches;

    const handler = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches;
      if (e.matches) {
        // Reset immediately
        resetCardState();
      }
    };

    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const resetCardState = useCallback(() => {
    if (innerRef.current) {
      innerRef.current.style.transform = "";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
      glareRef.current.style.background = "";
    }
    currentRotX.current = 0;
    currentRotY.current = 0;
    currentScale.current = 1;
    currentGlareOpacity.current = 0;
    targetRotX.current = 0;
    targetRotY.current = 0;
    targetScale.current = 1;
    targetGlareOpacity.current = 0;
  }, []);

  // Spring animation loop
  const animate = useCallback(() => {
    if (prefersReducedMotionRef.current || disabled) {
      resetCardState();
      return;
    }

    const k = Math.min(Math.max(speed, 0.02), 0.5);

    // Lerp towards target
    currentRotX.current += (targetRotX.current - currentRotX.current) * k;
    currentRotY.current += (targetRotY.current - currentRotY.current) * k;
    currentScale.current += (targetScale.current - currentScale.current) * k;
    currentGlareOpacity.current += (targetGlareOpacity.current - currentGlareOpacity.current) * k;
    currentGlareX.current += (targetGlareX.current - currentGlareX.current) * k;
    currentGlareY.current += (targetGlareY.current - currentGlareY.current) * k;

    // Apply 3D transform to inner element
    if (innerRef.current) {
      innerRef.current.style.transform = `perspective(${perspective}px) rotateX(${currentRotX.current.toFixed(
        3,
      )}deg) rotateY(${currentRotY.current.toFixed(3)}deg) scale3d(${currentScale.current.toFixed(
        4,
      )}, ${currentScale.current.toFixed(4)}, 1)`;
    }

    // Apply specular glare gradient
    if (glare && glareRef.current) {
      const opacity = currentGlareOpacity.current.toFixed(3);
      glareRef.current.style.opacity = opacity;
      glareRef.current.style.background = `radial-gradient(circle 380px at ${currentGlareX.current.toFixed(
        1,
      )}% ${currentGlareY.current.toFixed(
        1,
      )}%, rgba(${glareColor}, 0.22) 0%, rgba(${glareColor}, 0.07) 35%, transparent 70%)`;
    }

    // Check if we are at resting state when not hovered
    if (!isHoveredRef.current) {
      const deltaX = Math.abs(currentRotX.current);
      const deltaY = Math.abs(currentRotY.current);
      const deltaScale = Math.abs(currentScale.current - 1);
      const deltaGlare = currentGlareOpacity.current;

      if (deltaX < 0.01 && deltaY < 0.01 && deltaScale < 0.001 && deltaGlare < 0.002) {
        resetCardState();
        rafIdRef.current = null;
        return; // Stop animation loop
      }
    }

    rafIdRef.current = requestAnimationFrame(animate);
  }, [disabled, glare, glareColor, perspective, resetCardState, scale, speed]);

  const startAnimationLoop = useCallback(() => {
    if (rafIdRef.current === null) {
      rafIdRef.current = requestAnimationFrame(animate);
    }
  }, [animate]);

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerEnter?.(e);
      if (prefersReducedMotionRef.current || disabled) return;
      isHoveredRef.current = true;
      targetScale.current = scale;
      targetGlareOpacity.current = glareMaxOpacity;
      startAnimationLoop();
    },
    [disabled, glareMaxOpacity, onPointerEnter, scale, startAnimationLoop],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (prefersReducedMotionRef.current || disabled) return;

      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relativeX = (e.clientX - rect.left) / rect.width;
      const relativeY = (e.clientY - rect.top) / rect.height;

      // Clamp between 0 and 1
      const clampedX = Math.max(0, Math.min(1, relativeX));
      const clampedY = Math.max(0, Math.min(1, relativeY));

      // Calculate tilt angles:
      // When cursor is at top (clampedY = 0), tilt up: rotateX is positive.
      // When cursor is at bottom (clampedY = 1), tilt down: rotateX is negative.
      targetRotX.current = (0.5 - clampedY) * (maxTilt * 2);
      // When cursor is at right (clampedX = 1), tilt right: rotateY is positive.
      // When cursor is at left (clampedX = 0), tilt left: rotateY is negative.
      targetRotY.current = (clampedX - 0.5) * (maxTilt * 2);

      // Glare follows cursor coordinates directly
      targetGlareX.current = clampedX * 100;
      targetGlareY.current = clampedY * 100;
      targetGlareOpacity.current = glareMaxOpacity;

      startAnimationLoop();
    },
    [disabled, glareMaxOpacity, maxTilt, onPointerMove, startAnimationLoop],
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e);
      isHoveredRef.current = false;
      targetRotX.current = 0;
      targetRotY.current = 0;
      targetScale.current = 1;
      targetGlareOpacity.current = 0;
      startAnimationLoop();
    },
    [onPointerLeave, startAnimationLoop],
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const containerStyle: CSSProperties = {
    perspective: `${perspective}px`,
    ...style,
  };

  return (
    <div
      ref={containerRef}
      data-tilt-card=""
      className={cn("group/tilt relative", className)}
      style={containerStyle}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      <div
        ref={innerRef}
        className={cn(
          "tilt-card-inner relative h-full w-full preserve-3d will-change-transform",
          innerClassName,
        )}
      >
        {children}

        {glare && (
          <div
            ref={glareRef}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 ease-out",
              glareClassName,
            )}
          />
        )}
      </div>
    </div>
  );
}

/**
 * Helper component for elements inside a TiltCard that float above the card surface
 * using CSS translateZ.
 */
export function TiltItem({
  children,
  depth = 24,
  className,
  style,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
  /** Translation along Z-axis in pixels. Default: 24 */
  depth?: number;
}) {
  return (
    <div
      className={cn("preserve-3d will-change-transform", className)}
      style={{
        transform: `translateZ(${depth}px)`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
