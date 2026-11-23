/**
 * Motion tokens. These mirror the custom properties in `app/globals.css`:
 * CSS owns the transition values, Motion owns the choreography. Durations are
 * seconds because Motion uses seconds; the CSS variables are the same values
 * in milliseconds.
 */

export type Bezier = [number, number, number, number];

export const DURATION = {
  /** Press feedback. */
  press: 0.12,
  /** Colour and underline changes. */
  hover: 0.18,
  /** Tabs, panels, menus. */
  panel: 0.24,
  /** Route enter/exit. */
  route: 0.42,
  /** The shared beat: mask lines, clip reveals, rules. */
  beat: 0.56,
  /** The existing hero rise, kept until the home task rewrites it. */
  rise: 0.76,
  /** The one authored signature moment. */
  signature: 1.05,
} as const;

export const EASE: Record<"enter" | "move" | "exit", Bezier> = {
  /** Arrivals: quick out, long settle. */
  enter: [0.16, 1, 0.3, 1],
  /** Moving between two known states. */
  move: [0.65, 0, 0.35, 1],
  /** Dismissals. */
  exit: [0.4, 0, 1, 1],
};

export const STAGGER = {
  tight: 0.04,
  base: 0.055,
  loose: 0.08,
} as const;

export const OFFSET = {
  /** Small vertical arrival distance. */
  settle: 12,
  /** A mask line travels just past its own height. */
  mask: 105,
  /** Maximum scrub travel in pixels. */
  scrub: 28,
} as const;
