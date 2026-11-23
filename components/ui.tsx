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
  band = "default",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  bordered?: boolean;
  band?: "default" | "sunken";
}) {
  const bandClass = band === "sunken" ? "bg-ink-sunken" : "";

  return (
    <section
      id={id}
      className={cn("relative py-20 md:py-28", bordered && "border-t border-hair", bandClass, className)}
    >
      {children}
    </section>
  );
}

/** A real state, stated plainly: terracotta dot, sentence case, no pill, no border. */
export function StatusPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-sans text-small font-medium text-accent-deep">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

type ButtonSize = "default" | "small";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  size?: ButtonSize;
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
  external,
}: ButtonProps) {
  const base =
    "group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[10px] px-6 py-2.5 font-sans text-[15px] font-medium whitespace-nowrap border transition-colors duration-150 active:translate-y-px motion-reduce:active:translate-y-0 focus-visible:outline-2 focus-visible:outline-accent-deep focus-visible:outline-offset-2";

  const sizeClass = size === "small"
    ? "min-h-[40px] px-4 text-[13px] py-2"
    : "";

  const styles = {
    primary: "border-accent-deep bg-accent-deep text-[#FBF8F1] can-hover:hover:border-[#8E3F18] can-hover:hover:bg-[#8E3F18]",
    secondary:
      "border-hair-strong bg-transparent text-fg can-hover:hover:border-accent can-hover:hover:bg-accent-wash can-hover:hover:text-accent-deep",
    quiet: "border-transparent px-0 text-fg-secondary can-hover:hover:text-fg",
  }[variant];

  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-[var(--dur-hover)] ease-enter can-hover:group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={cn(base, sizeClass, styles, className)}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(base, sizeClass, styles, className)}>
      {content}
    </Link>
  );
}

/** Inline text link with a 1px terracotta underline that grows from left on hover. */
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
    "group inline-flex items-center gap-1.5 font-sans text-[15px] font-medium text-fg transition-colors duration-[var(--dur-hover)] can-hover:hover:text-accent-deep",
    className,
  );
  const inner = (
    <>
      <span className="relative pb-0.5">
        {children}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent-deep transition-transform duration-[var(--dur-hover)] ease-enter can-hover:group-hover:scale-x-100"
        />
      </span>
      <span
        aria-hidden="true"
        className="text-accent-deep transition-transform duration-[var(--dur-hover)] ease-enter can-hover:group-hover:translate-x-1"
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

/** A question, set as the thing the section is about rather than as a callout. */
export function PullQuote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <blockquote className={cn("max-w-[38ch]", className)}>
      <p className="text-display-md font-display italic leading-snug text-fg text-balance">{children}</p>
    </blockquote>
  );
}

/** Two-column editorial row: title holds the left rail, the reading sits right. */
export function IndexRow({
  title,
  meta,
  children,
  action,
  className,
  rule = "static",
}: {
  title: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
  rule?: "static" | "none";
}) {
  return (
    <div
      className={cn(
        "group grid gap-3 py-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:gap-12 md:py-10",
        rule === "static" && "border-t border-hair",
        className,
      )}
    >
      <div className="flex flex-col gap-2">
        <h3 className="text-title font-display text-fg transition-colors duration-[var(--dur-hover)] can-hover:group-hover:text-accent-deep">
          {title}
        </h3>
        {meta ? <div className="text-data text-fg-muted">{meta}</div> : null}
      </div>
      <div className="grid gap-4">
        {children ? (
          <div className="max-w-[62ch] font-sans text-body leading-relaxed text-fg-secondary">{children}</div>
        ) : null}
        {action ? <div className="pt-1">{action}</div> : null}
      </div>
    </div>
  );
}

/** Two-column definition row. */
export function DetailRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-hair py-6 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
      <h3 className="font-sans text-small font-medium text-fg">{title}</h3>
      <div className="max-w-[62ch] font-sans text-body leading-relaxed text-fg-secondary">{children}</div>
    </div>
  );
}
