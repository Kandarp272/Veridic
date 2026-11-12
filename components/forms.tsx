"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent" | "error";
type FieldErrors = Record<string, string>;

/**
 * Editorial input base: transparent background, bottom hairline border only,
 * transitions to terracotta accent on focus.
 */
const inputBase =
  "w-full bg-transparent border-0 border-b border-hair-strong px-0 py-3 text-base sm:text-sm text-fg placeholder:text-fg-placeholder transition-colors duration-200 ease-enter focus:outline-none focus:border-accent focus:ring-0";

function FieldShell({
  id,
  label,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="font-mono text-[0.72rem] tracking-[0.18em] uppercase text-fg-muted">
        {label}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-xs text-fg-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-danger font-medium">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function borderClass(error?: string) {
  return error ? "border-danger focus:border-danger" : "border-hair-strong focus:border-accent";
}

/**
 * Failed validation announces itself once, at the top of the form, and takes
 * focus so a keyboard or screen-reader user is not left on the submit button
 * guessing. Each line links to the field it belongs to; the inline errors stay
 * exactly where they were.
 */
function ErrorSummary({
  refEl,
  errors,
  order,
  uid,
}: {
  refEl: React.RefObject<HTMLDivElement | null>;
  errors: FieldErrors;
  order: string[];
  uid: string;
}) {
  const entries = order.filter((key) => errors[key]);
  if (entries.length === 0) return null;

  return (
    <div
      ref={refEl}
      tabIndex={-1}
      role="alert"
      aria-labelledby={`${uid}-summary`}
      className="rounded-xl border border-danger/30 bg-danger/[0.05] p-5 focus:outline-none focus:ring-2 focus:ring-danger/30"
    >
      <h3 id={`${uid}-summary`} className="text-sm font-medium text-fg">
        {entries.length === 1 ? "One field needs attention" : `${entries.length} fields need attention`}
      </h3>
      <ul className="mt-2 space-y-1">
        {entries.map((key) => (
          <li key={key}>
            <a
              href={`#${uid}-${key}`}
              className="text-sm text-fg-secondary underline decoration-danger/50 underline-offset-4 transition-colors hover:text-danger"
            >
              {errors[key]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Shared submit plumbing: POST JSON, map server field errors back onto inputs. */
function useFormSubmit(endpoint: string) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    setErrors({});
    setMessage(null);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: FieldErrors;
      };

      if (!response.ok) {
        setErrors(body.errors ?? {});
        setMessage(body.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setMessage("We could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  return { status, message, errors, onSubmit, setStatus };
}

function Honeypot() {
  return (
    <div aria-hidden="true" className="hidden">
      <label htmlFor="website-hp">Website</label>
      <input id="website-hp" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

function SubmitButton({ status }: { status: Status }) {
  const sending = status === "sending";
  return (
    <button
      type="submit"
      disabled={sending}
      className="group relative inline-flex min-h-12 items-center justify-center gap-2 rounded-[12px] bg-accent-deep px-7 py-3.5 text-[15px] font-medium text-[#FBF8F1] shadow-warm-sm transition-all duration-200 ease-enter hover:bg-[#7C3512] hover:shadow-terracotta hover:-translate-y-px active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {sending ? "Sending…" : "Send message"}
      {!sending ? (
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      ) : null}
    </button>
  );
}

function StatusLine({ status, message }: { status: Status; message: string | null }) {
  return (
    <p
      key={message ?? "quiet"}
      role="status"
      aria-live="polite"
      className={cn(
        "min-h-5 text-sm transition-opacity duration-200",
        status === "error" ? "text-danger" : "text-fg-secondary",
      )}
    >
      {status === "error" ? message : null}
    </p>
  );
}

function SentPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-hair bg-ink-soft p-8 md:p-10 shadow-warm-sm" role="status">
      <p className="font-mono text-[0.72rem] tracking-[0.18em] uppercase text-accent">RECEIVED</p>
      <h3 className="font-display text-display-md text-fg mt-3">{title}</h3>
      <p className="mt-3 max-w-md text-body leading-relaxed text-fg-secondary">{children}</p>
    </div>
  );
}

function SelectChevron() {
  return (
    <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-accent" aria-hidden="true">
      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

const REASONS = ["Pilot a product", "Partnership or research", "Press", "Something else"];

export function ContactForm({ defaultReason }: { defaultReason?: string }) {
  const { status, message, errors, onSubmit } = useFormSubmit("/api/contact");
  const uid = useId();
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "error" && Object.keys(errors).length > 0) summaryRef.current?.focus();
  }, [status, errors]);

  if (status === "sent") {
    return (
      <SentPanel title="That reached us.">
        Thank you. A real person reads every one of these. Expect a reply within two working days. If it is
        urgent, WhatsApp is faster.
      </SentPanel>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <Honeypot />
      <ErrorSummary
        refEl={summaryRef}
        errors={errors}
        order={["name", "email", "organisation", "reason", "message"]}
        uid={uid}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldShell id={`${uid}-name`} label="Your name" error={errors.name}>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            placeholder="Full name"
            className={cn(inputBase, borderClass(errors.name))}
          />
        </FieldShell>

        <FieldShell id={`${uid}-email`} label="Email" error={errors.email}>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            placeholder="you@school.edu.in"
            className={cn(inputBase, borderClass(errors.email))}
          />
        </FieldShell>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldShell id={`${uid}-organisation`} label="School or organisation" hint="Optional">
          <input
            id={`${uid}-organisation`}
            name="organisation"
            type="text"
            autoComplete="organization"
            placeholder="School, NGO or company"
            aria-describedby={`${uid}-organisation-hint`}
            className={cn(inputBase, borderClass())}
          />
        </FieldShell>

        <FieldShell id={`${uid}-reason`} label="Reason for writing" error={errors.reason}>
          <div className="relative">
            <select
              id={`${uid}-reason`}
              name="reason"
              defaultValue={defaultReason ?? "Pilot a product"}
              aria-invalid={Boolean(errors.reason)}
              aria-describedby={errors.reason ? `${uid}-reason-error` : undefined}
              className={cn(inputBase, borderClass(errors.reason), "appearance-none pr-8 cursor-pointer")}
            >
              {REASONS.map((reason) => (
                <option key={reason} value={reason} className="bg-ink-soft text-fg">
                  {reason}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </FieldShell>
      </div>

      <FieldShell id={`${uid}-message`} label="Message" error={errors.message}>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${uid}-message-error` : undefined}
          placeholder="What are you trying to do? A few sentences is plenty."
          className={cn(inputBase, borderClass(errors.message), "resize-y")}
        />
      </FieldShell>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <SubmitButton status={status} />
        {Object.keys(errors).length === 0 ? <StatusLine status={status} message={message} /> : null}
      </div>

      <p className="text-xs leading-relaxed text-fg-muted">
        We use what you send only to reply to you. See the{" "}
        <a href="/privacy" className="text-fg-secondary underline decoration-hair-strong underline-offset-4 hover:text-accent hover:decoration-accent transition-colors">
          privacy notice
        </a>
        .
      </p>
    </form>
  );
}

const AREAS = ["Applied ML", "Mobile or frontend", "Field deployment", "Something else"];

export function ApplyForm() {
  const { status, message, errors, onSubmit } = useFormSubmit("/api/apply");
  const uid = useId();
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "error" && Object.keys(errors).length > 0) summaryRef.current?.focus();
  }, [status, errors]);

  if (status === "sent") {
    return (
      <SentPanel title="Application received.">
        We read applications ourselves, usually within a week. If there is a fit, the next step is a
        conversation about a real problem, with no take-home puzzle.
      </SentPanel>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <Honeypot />
      <ErrorSummary
        refEl={summaryRef}
        errors={errors}
        order={["name", "email", "area", "link", "message"]}
        uid={uid}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldShell id={`${uid}-name`} label="Your name" error={errors.name}>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            placeholder="Full name"
            className={cn(inputBase, borderClass(errors.name))}
          />
        </FieldShell>

        <FieldShell id={`${uid}-email`} label="Email" error={errors.email}>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-error` : undefined}
            placeholder="you@example.com"
            className={cn(inputBase, borderClass(errors.email))}
          />
        </FieldShell>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FieldShell id={`${uid}-area`} label="Where you fit" error={errors.area}>
          <div className="relative">
            <select
              id={`${uid}-area`}
              name="area"
              defaultValue="Applied ML"
              aria-invalid={Boolean(errors.area)}
              aria-describedby={errors.area ? `${uid}-area-error` : undefined}
              className={cn(inputBase, borderClass(errors.area), "appearance-none pr-8 cursor-pointer")}
            >
              {AREAS.map((area) => (
                <option key={area} value={area} className="bg-ink-soft text-fg">
                  {area}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </FieldShell>

        <FieldShell
          id={`${uid}-link`}
          label="Work or CV link"
          error={errors.link}
          hint="A URL is enough. We do not need files."
        >
          <input
            id={`${uid}-link`}
            name="link"
            type="url"
            inputMode="url"
            placeholder="https://"
            aria-invalid={Boolean(errors.link)}
            aria-describedby={errors.link ? `${uid}-link-error` : `${uid}-link-hint`}
            className={cn(inputBase, borderClass(errors.link))}
          />
        </FieldShell>
      </div>

      <FieldShell
        id={`${uid}-message`}
        label="What have you built?"
        error={errors.message}
        hint="One project you are proud of, and why."
      >
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${uid}-message-error` : `${uid}-message-hint`}
          placeholder="A short note is fine."
          className={cn(inputBase, borderClass(errors.message), "resize-y")}
        />
      </FieldShell>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <SubmitButton status={status} />
        {Object.keys(errors).length === 0 ? <StatusLine status={status} message={message} /> : null}
      </div>

      <p className="text-xs leading-relaxed text-fg-muted">
        Applications are read by the team, kept for six months, and used for nothing else. See the{" "}
        <a href="/privacy" className="text-fg-secondary underline decoration-hair-strong underline-offset-4 hover:text-accent hover:decoration-accent transition-colors">
          privacy notice
        </a>
        .
      </p>
    </form>
  );
}
