"use client";

import React, {
  useEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface AmbientMeshProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** Number of particles. Default: dynamic based on canvas area (~50-70) */
  particleCount?: number;
  /** Maximum distance in px for particles to connect with hairline mesh lines. Default: 110 */
  maxDistance?: number;
  /** Whether the mesh reacts to cursor proximity. Default: true */
  interactive?: boolean;
  /** Radius around the cursor that activates proximity glow. Default: 220 */
  proximityRadius?: number;
  /** Multiplier for overall glow and particle brightness (0 to 2). Default: 1 */
  glowStrength?: number;
  /** Particle drift speed multiplier. Default: 1 */
  speed?: number;
  /** Whether to show connecting constellation mesh lines. Default: true */
  showMeshLines?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  alpha: number;
  pulseSpeed: number;
  pulsePhase: number;
}

export function AmbientMesh({
  children,
  particleCount,
  maxDistance = 110,
  interactive = true,
  proximityRadius = 220,
  glowStrength = 1,
  speed = 1,
  showMeshLines = true,
  className,
  style,
  ...props
}: AmbientMeshProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number | null = null;
    let isVisible = true;
    let isRunning = false;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Viewport dimensions
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Cursor tracking
    let cursorX = -9999;
    let cursorY = -9999;
    let targetCursorX = -9999;
    let targetCursorY = -9999;
    let cursorActive = false;
    let cursorAlpha = 0;

    let particles: Particle[] = [];

    const initParticles = (w: number, h: number) => {
      const count =
        particleCount !== undefined
          ? particleCount
          : Math.min(75, Math.max(35, Math.floor((w * h) / 18000)));

      particles = [];
      for (let i = 0; i < count; i++) {
        const baseAlpha = 0.15 + Math.random() * 0.45;
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22 * speed,
          vy: (Math.random() - 0.5) * 0.22 * speed,
          radius: 0.75 + Math.random() * 1.3,
          baseAlpha,
          alpha: baseAlpha,
          pulseSpeed: 0.008 + Math.random() * 0.018,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      if (width === 0 || height === 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      initParticles(width, height);

      // If reduced motion, render a single pristine static constellation frame
      if (prefersReducedMotion) {
        renderFrame(0);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(container);

    // Mouse & Pointer events
    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      targetCursorX = e.clientX - rect.left;
      targetCursorY = e.clientY - rect.top;
      cursorActive = true;
    };

    const handlePointerLeave = () => {
      cursorActive = false;
    };

    if (interactive) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("pointerleave", handlePointerLeave);
    }

    // Render loop
    const renderFrame = (timestamp: number) => {
      if (!ctx || width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      // Smooth cursor lerp
      if (cursorActive) {
        if (cursorX === -9999) {
          cursorX = targetCursorX;
          cursorY = targetCursorY;
        } else {
          cursorX += (targetCursorX - cursorX) * 0.08;
          cursorY += (targetCursorY - cursorY) * 0.08;
        }
        cursorAlpha += (1 - cursorAlpha) * 0.06;
      } else {
        cursorAlpha += (0 - cursorAlpha) * 0.04;
      }

      // 1. Subtle ambient radial depth glow in background
      const ambientGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        20,
        width * 0.5,
        height * 0.35,
        Math.max(width, height) * 0.65,
      );
      ambientGrad.addColorStop(0, `rgba(220, 230, 245, ${0.035 * glowStrength})`);
      ambientGrad.addColorStop(0.5, `rgba(160, 175, 200, ${0.012 * glowStrength})`);
      ambientGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Cursor proximity glow
      if (interactive && cursorAlpha > 0.005 && cursorX > -500 && cursorY > -500) {
        const cursorGrad = ctx.createRadialGradient(
          cursorX,
          cursorY,
          0,
          cursorX,
          cursorY,
          proximityRadius,
        );
        cursorGrad.addColorStop(0, `rgba(255, 255, 255, ${0.075 * glowStrength * cursorAlpha})`);
        cursorGrad.addColorStop(0.4, `rgba(220, 228, 240, ${0.03 * glowStrength * cursorAlpha})`);
        cursorGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = cursorGrad;
        ctx.beginPath();
        ctx.arc(cursorX, cursorY, proximityRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Update & render particles
      const pLen = particles.length;

      for (let i = 0; i < pLen; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          // Drift
          p.x += p.vx;
          p.y += p.vy;

          // Wrap around edges cleanly
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          // Pulsing twinkle
          p.pulsePhase += p.pulseSpeed;
          const pulse = (Math.sin(p.pulsePhase) + 1) * 0.5; // 0 to 1
          p.alpha = p.baseAlpha * (0.7 + pulse * 0.5);
        }

        // Proximity calculation with cursor
        let extraBrightness = 0;
        let repelX = 0;
        let repelY = 0;

        if (interactive && cursorAlpha > 0.01) {
          const dx = p.x - cursorX;
          const dy = p.y - cursorY;
          const distSq = dx * dx + dy * dy;
          const proxSq = proximityRadius * proximityRadius;

          if (distSq < proxSq) {
            const dist = Math.sqrt(distSq);
            const factor = 1 - dist / proximityRadius;
            extraBrightness = factor * 0.45 * cursorAlpha;

            // Gentle organic repulsion
            if (!prefersReducedMotion && dist > 1) {
              const force = (factor * 0.4) / dist;
              repelX = dx * force;
              repelY = dy * force;
              p.x += repelX;
              p.y += repelY;
            }

            // Draw hairline connection to cursor if close
            if (showMeshLines && dist < proximityRadius * 0.65) {
              const lineAlpha = (1 - dist / (proximityRadius * 0.65)) * 0.14 * cursorAlpha * glowStrength;
              ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.65;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(cursorX, cursorY);
              ctx.stroke();
            }
          }
        }

        // Draw particle dot
        const finalAlpha = Math.min(1, (p.alpha + extraBrightness) * glowStrength);
        ctx.fillStyle = `rgba(255, 255, 255, ${finalAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // 4. Connecting mesh lines between particles
        if (showMeshLines) {
          const maxDistSq = maxDistance * maxDistance;
          for (let j = i + 1; j < pLen; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxDistSq) {
              const dist = Math.sqrt(distSq);
              const meshAlpha = (1 - dist / maxDistance) * 0.08 * glowStrength;
              if (meshAlpha > 0.005) {
                ctx.strokeStyle = `rgba(225, 232, 245, ${meshAlpha.toFixed(3)})`;
                ctx.lineWidth = 0.6;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
              }
            }
          }
        }
      }
    };

    const loop = (timestamp: number) => {
      if (!isVisible || prefersReducedMotion) {
        isRunning = false;
        return;
      }
      renderFrame(timestamp);
      animationFrameId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (!isRunning && isVisible && !prefersReducedMotion) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      isRunning = false;
    };

    // Pause when off-screen
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    // Pause on visibilitychange (e.g. tab hidden)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Initial start
    resize();
    if (!prefersReducedMotion) {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (interactive) {
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, [
    glowStrength,
    interactive,
    maxDistance,
    particleCount,
    proximityRadius,
    showMeshLines,
    speed,
  ]);

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden", className)}
      style={style}
      {...props}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block h-full w-full"
      />
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}
