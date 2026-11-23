import Image from "next/image";
import { cn } from "@/lib/cn";

const LOCKUP_W = 2426;
const LOCKUP_H = 476;
const MARK_W = 843;
const MARK_H = 472;

/**
 * Full lockup: chrome mark, divider and wordmark, as drawn in the source art.
 * Supports "light" (warm ink for the cream canvas) and "dark" (silver, for a
 * dark ground if one is ever used again).
 */
export function Logo({
  height = 32,
  className,
  variant = "light",
}: {
  height?: number;
  className?: string;
  variant?: "light" | "dark";
}) {
  const width = Math.round((height * LOCKUP_W) / LOCKUP_H);
  const src = variant === "dark" ? "/brand/veridic-lockup.png" : "/brand/veridic-lockup-ink.png";
  return (
    <Image
      src={src}
      alt="Veridic"
      width={width}
      height={height}
      priority
      className={cn("select-none", className)}
    />
  );
}

/** The mark on its own, for tight spaces. */
export function Mark({
  height = 24,
  className,
  variant = "light",
}: {
  height?: number;
  className?: string;
  variant?: "light" | "dark";
}) {
  const width = Math.round((height * MARK_W) / MARK_H);
  const src = variant === "dark" ? "/brand/veridic-mark.png" : "/brand/veridic-mark-ink.png";
  return (
    <Image
      src={src}
      alt=""
      width={width}
      height={height}
      className={cn("select-none", className)}
    />
  );
}
