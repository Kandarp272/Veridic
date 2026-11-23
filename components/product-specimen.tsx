"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { product } from "@/lib/content";

type Tab = "attendance" | "device" | "kept";

const tabs: { id: Tab; label: string }[] = [
  { id: "attendance", label: "Attendance" },
  { id: "device", label: "On device" },
  { id: "kept", label: "What is kept" },
];

const TOTAL = 40;

/**
 * A specimen of the product rather than a readout from it. Every claim here is
 * the same one lib/content.ts makes; nothing is measured or invented.
 */
export function ProductSpecimen() {
  const [tab, setTab] = useState<Tab>("attendance");
  const [marked, setMarked] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || marked >= TOTAL) {
      if (running && marked >= TOTAL) setRunning(false);
      return;
    }
    const t = setTimeout(() => setMarked((n) => Math.min(TOTAL, n + 4)), 150);
    return () => clearTimeout(t);
  }, [running, marked]);

  const start = () => {
    setMarked(0);
    setRunning(true);
  };

  return (
    <div className="overflow-hidden rounded-[14px] border border-hair bg-paper shadow-warm-sm">
      <div className="flex items-baseline justify-between gap-4 border-b border-hair px-6 py-4">
        <span className="text-small font-medium text-fg">{product.name}</span>
        <span className="inline-flex items-center gap-2 text-small text-fg-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          {product.status}
        </span>
      </div>

      <div role="tablist" aria-label="Product specimen" className="flex border-b border-hair px-2">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-pressed={active}
              onClick={() => setTab(t.id)}
              className={cn(
                "relative px-4 py-3.5 text-small transition-colors duration-200",
                active ? "text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              {t.label}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-4 bottom-0 h-px origin-left bg-accent-deep transition-transform duration-200 ease-enter",
                  active ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>
          );
        })}
      </div>

      <div key={tab} className="min-h-[288px] px-6 py-6 animate-fade-ui">
        {tab === "attendance" ? (
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-small text-fg-muted">Class 8B, morning register</p>
              <p className="text-data text-fg-muted">camera at the front of the room</p>
            </div>

            <p className="mt-8 flex items-baseline gap-2 text-data text-fg">
              <span className="text-display-md tabular-nums">{marked}</span>
              <span className="text-fg-muted">/ {TOTAL} marked</span>
            </p>

            <div className="mt-4 h-px w-full bg-hair" aria-hidden="true">
              <div
                className="h-px bg-accent-deep transition-[width] duration-200 ease-out"
                style={{ width: `${(marked / TOTAL) * 100}%` }}
              />
            </div>

            <div className="mt-6 flex items-center gap-6">
              <button
                type="button"
                onClick={start}
                className="inline-flex min-h-6 items-center text-small font-medium text-accent-deep underline decoration-1 underline-offset-4 transition-colors hover:text-fg"
              >
                {marked > 0 ? "Run it again" : "Mark today's class"}
              </button>
              {marked >= TOTAL ? (
                <span className="text-small text-fg-muted">Marked. Nothing left the room.</span>
              ) : null}
            </div>

            <p className="mt-6 max-w-[38ch] text-small leading-relaxed text-fg-secondary">
              A full class in under thirty seconds, from the camera already at the front of the room.
            </p>
          </div>
        ) : null}

        {tab === "device" ? (
          <div>
            <p className="max-w-[34ch] text-title text-fg">The model runs on the phone, not in a data centre.</p>
            <dl className="mt-6 border-b border-hair">
              {[
                ["Hardware", "The Android phone the school already owns."],
                ["Network", "None required to mark a class."],
                ["Sync", "Results reconcile when a connection returns."],
              ].map(([term, body]) => (
                <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-hair py-3">
                  <dt className="text-small font-medium text-fg">{term}</dt>
                  <dd className="text-small text-fg-secondary">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        {tab === "kept" ? (
          <div>
            <p className="max-w-[34ch] text-title text-fg">Enrolment stores a representation, not a photograph.</p>
            <ul className="mt-6 space-y-3">
              {product.privacyPosition.map((line) => (
                <li key={line} className="flex gap-3 text-small leading-relaxed text-fg-secondary">
                  <span aria-hidden="true" className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
