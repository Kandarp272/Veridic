import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1180px] px-6 md:px-10", className)}>{children}</div>;
}

export function Section({
  children,
  className,
  id,
  bordered = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  bordered?: boolean;
}) {
  return (
    <section id={id} className={cn("relative py-20 md:py-28", bordered && "border-t border-hair", className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-micro flex items-center gap-3 text-fg-muted", className)}>
      {/* Pinned to the first line: a long eyebrow wraps at 320px, and a rule
          centred against two lines floats away from the words. */}
      <span
        aria-hidden="true"
        className="hairline mt-[0.4em] inline-block h-px w-6 shrink-0 origin-left self-start bg-white/25"
      />
      {children}
    </p>
  );
}

export function Rule({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("h-px w-full bg-hair", className)} />;
}

/** Status badge, e.g. the product's alpha state. */
export function StatusPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-hair-strong px-3 py-1 text-micro text-fg-secondary">
      <span aria-hidden="true" className="dot-pulse size-1.5 rounded-full bg-white/80" />
      {children}
    </span>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  className?: string;
  external?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", className, external }: ButtonProps) {
  const base =
    "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition duration-200 ease-enter active:scale-[0.98]";
  const styles = {
    primary: "bg-fg text-ink hover:bg-silver-2",
    secondary: "border border-hair-strong text-fg hover:border-white/35 hover:bg-white/5",
    quiet: "text-fg-secondary hover:text-fg",
  }[variant];

  const content = (
    <>
      {children}
      {/* Follow-through: the label lands, the arrow keeps going a beat longer. */}
      <span aria-hidden="true" className="translate-y-px transition-transform duration-200 ease-enter group-hover:translate-x-0.5">
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={cn(base, styles, className)}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(base, styles, className)}>
      {content}
    </Link>
  );
}

/** Inline text link with a hairline underline that responds on hover. */
export function ArrowLink({
  href,
  children,
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = cn(
    "group inline-flex items-baseline gap-2 text-sm font-medium text-fg transition-colors duration-200 ease-enter hover:text-silver-2",
    className,
  );
  const inner = (
    <>
      <span className="border-b border-white/30 pb-0.5 transition-colors duration-200 ease-enter group-hover:border-white/70">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="transition-transform duration-200 ease-enter group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Section heading pair: title plus optional supporting line. */
export function SectionHeading({
  title,
  lede,
  eyebrow,
  align = "left",
  className,
}: {
  title: ReactNode;
  lede?: ReactNode;
  eyebrow?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? (
        <div className={cn(align === "center" && "flex justify-center")}>
          <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <h2 className="text-display-2 text-balance text-fg">{title}</h2>
      {lede ? <p className="text-lede mt-5 max-w-2xl text-fg-secondary">{lede}</p> : null}
    </div>
  );
}

/** Two-column definition row used across research and product pages. */
export function DetailRow({
  index,
  title,
  children,
}: {
  index?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-3 border-t border-hair py-7 md:grid-cols-[8rem_1fr] md:gap-10">
      <div className="flex items-baseline gap-3">
        {index ? <span className="text-micro text-fg-muted">{index}</span> : null}
        <h3 className="text-sm font-medium text-fg">{title}</h3>
      </div>
      <div className="max-w-xl text-[0.9375rem] leading-relaxed text-fg-secondary">{children}</div>
    </div>
  );
}
