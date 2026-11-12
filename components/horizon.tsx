import { cn } from "@/lib/cn";

/**
 * The arc of light from the logo, rebuilt in CSS: a shallow curved hairline with
 * a bloom above it, fading out at both ends so it reads as an endless horizon.
 * Purely decorative — aria-hidden, and it costs no JavaScript.
 */
export function Horizon({
  className,
  strength = 1,
  showLine = true,
}: {
  className?: string;
  strength?: number;
  showLine?: boolean;
}) {
  const fade = "linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%)";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-bloom pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(80px,13vw,200px)] overflow-hidden",
        className,
      )}
    >
      {/* Bloom sitting above the line — ambient, and slow enough that you never
          catch the loop. */}
      <div
        className="breathe absolute inset-x-0 bottom-0 h-full"
        style={{
          background: `radial-gradient(52% 100% at 50% 100%, rgba(224,231,240,${0.18 * strength}) 0%, rgba(158,170,190,${0.07 * strength}) 40%, transparent 74%)`,
        }}
      />

      {/* The curved hairline itself: a very wide, shallow elliptical edge. */}
      {showLine ? (
        <div
          className="absolute inset-x-[-32%] bottom-0 h-[clamp(24px,4vw,64px)] border-t border-white/40"
          style={{
            borderTopLeftRadius: "50%",
            borderTopRightRadius: "50%",
            boxShadow: `0 -22px 70px -18px rgba(198,209,224,${0.3 * strength})`,
            maskImage: fade,
            WebkitMaskImage: fade,
          }}
        />
      ) : null}

      {/* Brighter sliver at the centre of the horizon. */}
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5) 50%, transparent)" }}
      />

      <div className="grain absolute inset-0 opacity-[0.1]" />
    </div>
  );
}
