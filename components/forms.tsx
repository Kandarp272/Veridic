"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "sent" | "error";
type FieldErrors = Record<string, string>;

const inputBase =
  "w-full rounded-lg border bg-ink/70 px-4 py-3 text-sm text-fg transition-colors duration-150 ease-enter placeholder:text-fg-placeholder focus:outline-none focus-visible:ring-2 focus-visible:ring-white/35 focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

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
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-xs uppercase tracking-[0.12em] text-fg-secondary">
        {label}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="text-xs text-fg-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function borderClass(error?: string) {
  return error ? "border-danger/60" : "border-hair-strong focus:border-white/40";
}

/**
 * Failed validation announces itself once, at the top of the form, and takes
 * focus so a keyboard or screen-reader user is not left on the submit button
 * guessing. Each line links to the field it belongs to; the inline errors stay
 * exactly where they were. The summary is orientation, not a replacement.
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
      className="rounded-lg border border-danger/40 bg-danger/[0.06] p-4"
    >
      <h3 id={`${uid}-summary`} className="text-sm font-medium text-fg">
        {entries.length === 1 ? "One field needs attention" : `${entries.length} fields need attention`}
      </h3>
      <ul className="mt-2 space-y-1">
        {entries.map((key) => (
          <li key={key}>
            <a
              href={`#${uid}-${key}`}
              className="text-sm text-fg-secondary underline decoration-danger/60 underline-offset-4 transition-colors hover:text-fg"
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
      className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-ink transition duration-200 ease-enter hover:bg-silver-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {sending ? "Sending…" : "Send message"}
      {!sending ? (
        <span aria-hidden="true" className="translate-y-px transition-transform duration-200 group-hover:translate-x-0.5">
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
        "animate-fade-ui min-h-5 text-sm",
        status === "error" ? "text-danger" : "text-fg-secondary",
      )}
    >
      {status === "error" ? message : null}
    </p>
  );
}

function SentPanel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="animate-rise-ui rounded-2xl border border-hair-strong bg-ink-raised p-8" role="status">
      <p className="text-micro text-fg-muted">Received</p>
      <h3 className="text-display-3 mt-4">{title}</h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-fg-secondary">{children}</p>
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
        Thank you — a real person reads every one of these. Expect a reply within two working days. If it is
        urgent, WhatsApp is faster.
      </SentPanel>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <Honeypot />
      <ErrorSummary
        refEl={summaryRef}
        errors={errors}
        order={["name", "email", "message"]}
        uid={uid}
      />

      <div className="grid gap-5 sm:grid-cols-2">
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

      <div className="grid gap-5 sm:grid-cols-2">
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
          <select
            id={`${uid}-reason`}
            name="reason"
            defaultValue={defaultReason ?? "Pilot a product"}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? `${uid}-reason-error` : undefined}
            className={cn(inputBase, borderClass(errors.reason), "appearance-none pr-10")}
          >
            {REASONS.map((reason) => (
              <option key={reason} value={reason} className="bg-ink text-fg">
                {reason}
              </option>
            ))}
          </select>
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

      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton status={status} />
        {/* The summary already announced these errors; this line is for the
            failures that have no field to point at. */}
        {Object.keys(errors).length === 0 ? <StatusLine status={status} message={message} /> : null}
      </div>

      <p className="text-xs leading-relaxed text-fg-muted">
        We use what you send only to reply to you. See the{" "}
        <a href="/privacy" className="text-fg-secondary underline decoration-white/25 underline-offset-4 hover:text-fg">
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
        conversation about a real problem — no take-home puzzle.
      </SentPanel>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <Honeypot />
      <ErrorSummary
        refEl={summaryRef}
        errors={errors}
        order={["name", "email", "area", "link", "message"]}
        uid={uid}
      />

      <div className="grid gap-5 sm:grid-cols-2">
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

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldShell id={`${uid}-area`} label="Where you fit" error={errors.area}>
          <select
            id={`${uid}-area`}
            name="area"
            defaultValue="Applied ML"
            aria-invalid={Boolean(errors.area)}
            aria-describedby={errors.area ? `${uid}-area-error` : undefined}
            className={cn(inputBase, borderClass(errors.area), "appearance-none pr-10")}
          >
            {AREAS.map((area) => (
              <option key={area} value={area} className="bg-ink text-fg">
                {area}
              </option>
            ))}
          </select>
        </FieldShell>

        <FieldShell
          id={`${uid}-link`}
          label="Work or CV link"
          error={errors.link}
          hint="A URL is enough — we do not need files."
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

      <div className="flex flex-wrap items-center gap-4">
        <SubmitButton status={status} />
        {/* The summary already announced these errors; this line is for the
            failures that have no field to point at. */}
        {Object.keys(errors).length === 0 ? <StatusLine status={status} message={message} /> : null}
      </div>

      <p className="text-xs leading-relaxed text-fg-muted">
        Applications are read by the team, kept for six months, and used for nothing else. See the{" "}
        <a href="/privacy" className="text-fg-secondary underline decoration-white/25 underline-offset-4 hover:text-fg">
          privacy notice
        </a>
        .
      </p>
    </form>
  );
}
