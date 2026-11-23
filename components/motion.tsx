import { cn } from "@/lib/cn";

/**
 * Marquee: the four unresolved questions, moving slowly enough to read as a
 * ticker rather than an effect. Pauses on hover; under reduced motion it
 * becomes a static, wrapped list with the duplicate track removed.
 */
export function Marquee({
  items,
  className,
  speed = 60,
}: {
  items: string[];
  className?: string;
  speed?: number;
}) {
  return (
    <div
      className={cn(
        "marquee group relative flex w-full select-none overflow-hidden border-y border-hair bg-ink-sunken py-4",
        className,
      )}
    >
      {[0, 1].map((track) => (
        <div
          key={track}
          aria-hidden={track === 1 ? "true" : undefined}
          className="marquee-track animate-marquee flex shrink-0 items-center gap-10 whitespace-nowrap group-hover:[animation-play-state:paused]"
          style={{ animationDuration: `${speed}s` }}
        >
          {items.map((item, idx) => (
            <div key={`${track}-${idx}`} className="flex items-center gap-10">
              <span className="font-sans text-[0.9375rem] text-fg-secondary">{item}</span>
              <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
