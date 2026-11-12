import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CountUp } from "@/components/motion";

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
  band?: "default" | "soft" | "sunken" | "espresso";
}) {
  const bandClass = {
    default: "",
    soft: "bg-ink-soft",
    sunken: "bg-ink-sunken",
    espresso: "bg-espresso text-espresso-fg",
  }[band];

  return (
    <section
      id={id}
      className={cn(
        "relative py-20 md:py-32",
        bordered && "border-t border-hair",
        bandClass,
        className,
      )}
    >
      {children}
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-eyebrow flex items-center gap-2.5 text-fg-muted font-mono font-medium", className)}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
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
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1 text-eyebrow font-mono font-medium text-accent-deep">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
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
    "group relative inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[12px] px-6 py-3 text-[15px] font-sans font-medium transition-all duration-200 ease-enter active:translate-y-px";

  const styles = {
    primary:
      "bg-accent-deep text-[#FBF8F1] shadow-warm-sm hover:bg-[#7C3512] hover:shadow-terracotta hover:-translate-y-0.5",
    secondary:
      "border border-hair-strong bg-transparent text-fg hover:border-accent hover:text-accent-deep hover:bg-accent-wash hover:-translate-y-0.5",
    quiet: "text-fg-secondary hover:text-fg",
  }[variant];

  const content = (
    <>
      <span>{children}</span>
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
    "group inline-flex items-center gap-1.5 text-[15px] font-medium text-fg transition-colors duration-200 hover:text-accent-deep",
    className,
  );
  const inner = (
    <>
      <span className="relative pb-0.5">
        {children}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out group-hover:scale-x-100"
        />
      </span>
      <span
        aria-hidden="true"
        className="transition-transform duration-200 ease-enter group-hover:translate-x-1 text-accent"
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
      <h2 className="text-display-lg text-balance text-fg font-display">{title}</h2>
      {lede ? <p className="text-body-lg mt-5 max-w-2xl text-fg-secondary font-sans leading-relaxed">{lede}</p> : null}
    </div>
  );
}

/** Pull quote component in Fraunces italic with terracotta left rule. */
export function PullQuote({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <blockquote className={cn("border-l-2 border-accent pl-6 py-2 my-5", className)}>
      <p className="font-display italic text-display-md text-fg leading-snug">
        "{children}"
      </p>
    </blockquote>
  );
}

/** Index row component for numbered editorial lists. */
export function IndexRow({
  index,
  title,
  subtitle,
  children,
  action,
  className,
}: {
  index: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group grid gap-4 border-t border-hair py-8 transition-colors duration-200 hover:bg-accent-wash/60 px-4 -mx-4 rounded-xl md:grid-cols-[5rem_1fr] md:gap-8",
        className,
      )}
    >
      <p className="font-display text-display-md text-accent font-medium leading-none self-start pt-1">
        {index}
      </p>
      <div className="grid gap-3">
        <h3 className="font-display text-title text-fg group-hover:text-accent-deep transition-colors">
          {title}
        </h3>
        {subtitle ? <div className="text-sm text-fg-muted">{subtitle}</div> : null}
        {children ? <div className="text-body text-fg-secondary leading-relaxed max-w-2xl">{children}</div> : null}
        {action ? <div className="pt-2">{action}</div> : null}
      </div>
    </div>
  );
}

/** Stat cell component with numerical count-up. */
export function StatCell({
  label,
  value,
  numericValue,
  prefix,
  suffix,
  footnote,
  className,
}: {
  label: string;
  value?: string | number;
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  footnote: string;
  className?: string;
}) {
  const num = numericValue ?? (typeof value === "number" ? value : undefined);
  const str = typeof value === "string" ? value : undefined;

  return (
    <div className={cn("p-6 md:p-8 flex flex-col justify-between", className)}>
      <p className="text-eyebrow text-fg-muted font-mono">{label}</p>
      <div className="my-5 font-display text-display-lg text-fg font-medium tracking-tight">
        {num !== undefined ? (
          <CountUp value={num} prefix={prefix} suffix={suffix} />
        ) : (
          <span>{str}</span>
        )}
      </div>
      <p className="text-small text-fg-secondary leading-relaxed">{footnote}</p>
    </div>
  );
}

/** Two-column definition row. */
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
    <div className="grid gap-3 border-t border-hair py-7 md:grid-cols-[10rem_1fr] md:gap-10">
      <div className="flex items-baseline gap-3">
        {index ? <span className="text-eyebrow text-accent font-mono">{index}</span> : null}
        <h3 className="text-sm font-medium text-fg font-sans">{title}</h3>
      </div>
      <div className="max-w-xl text-body text-fg-secondary leading-relaxed">{children}</div>
    </div>
  );
}
