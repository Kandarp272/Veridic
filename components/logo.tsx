import Image from "next/image";
import { cn } from "@/lib/cn";

const LOCKUP_W = 2426;
const LOCKUP_H = 476;
const MARK_W = 843;
const MARK_H = 472;

/**
 * Full lockup: chrome mark, divider and wordmark, as drawn in the source art.
 *
 * The width and height attributes alone size this. An extra `w-auto` or inline
 * height is a CSS override of one axis, which makes next/image warn on every
 * route that it cannot verify the aspect ratio — and Preflight already sets
 * `height: auto`, so the attributes are the single source of truth.
 */
export function Logo({ height = 32, className }: { height?: number; className?: string }) {
  const width = Math.round((height * LOCKUP_W) / LOCKUP_H);
  return (
    <Image
      src="/brand/veridic-lockup.png"
      alt="Veridic"
      width={width}
      height={height}
      priority
      className={cn("select-none", className)}
    />
  );
}

/** The mark on its own, for tight spaces. */
export function Mark({ height = 24, className }: { height?: number; className?: string }) {
  const width = Math.round((height * MARK_W) / MARK_H);
  return (
    <Image
      src="/brand/veridic-mark.png"
      alt=""
      width={width}
      height={height}
      className={cn("select-none", className)}
    />
  );
}
