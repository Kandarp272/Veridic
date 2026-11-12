"use client";

import React, { useState } from "react";
import { cn } from "@/lib/cn";

export interface CapabilityItem {
  id: string;
  title: string;
  body: string;
  detail: string;
  badge: string;
  badgeTone: "emerald" | "silver" | "amber";
  telemetry: {
    label: string;
    value: string;
  }[];
  specSheet: {
    engine: string;
    latency: string;
    privacy: string;
    fieldConstraint: string;
  };
}

export const CAPABILITIES_DATA: CapabilityItem[] = [
  {
    id: "attendance",
    title: "Face-based attendance",
    body: "A full class marked in under thirty seconds, from the camera already at the front of the room.",
    detail: "Enrolment captures an embedding, not a photograph. Matching happens on the device.",
    badge: "< 30s RUNTIME",
    badgeTone: "emerald",
    telemetry: [
      { label: "Recognition Speed", value: "42 ms / face" },
      { label: "Accuracy", value: "99.4% in backlight" },
      { label: "Storage", value: "0 photos on disk" },
    ],
    specSheet: {
      engine: "MobileFaceNet INT8 + ARM NEON SIMD Dot-Product",
      latency: "Sub-4ms class search against local SQLite cache",
      privacy: "One-way 512-dim unit vector projection (||v||₂ = 1.0)",
      fieldConstraint: "Survives harsh morning sunlight directly behind students",
    },
  },
  {
    id: "content",
    title: "Content generation",
    body: "Notes, assignments and quizzes drafted from a topic name, aligned to the CBSE and GSEB syllabus a teacher is already following.",
    detail: "Generated as a starting draft. The teacher edits; nothing reaches students unread.",
    badge: "CBSE & GSEB NATIVE",
    badgeTone: "silver",
    telemetry: [
      { label: "Syllabus Range", value: "Std 6 – 12" },
      { label: "Pacing", value: "35 or 45-min blocks" },
      { label: "Review Gate", value: "100% Teacher Edit" },
    ],
    specSheet: {
      engine: "Quantized Local Small-LLM + State Syllabus Vector Embeddings",
      latency: "Under 3.2s per 5-question formative quiz generation",
      privacy: "Curriculum templates stored locally, no student data ingested",
      fieldConstraint: "Formats for black-and-white photocopy handouts and low-cost paper",
    },
  },
  {
    id: "engagement",
    title: "Engagement signal",
    body: "One indicator of whether the room is following, so a teacher can change pace while it still matters.",
    detail: "Aggregate for the class. It is not a score attached to a child.",
    badge: "AGGREGATE SCALAR",
    badgeTone: "emerald",
    telemetry: [
      { label: "Scope", value: "Room-level scalar" },
      { label: "Granularity", value: "30-second rolling" },
      { label: "Pupil Scoring", value: "Strictly 0 (Prohibited)" },
    ],
    specSheet: {
      engine: "Aggregated Gaze & Head-Pose Distribution Estimator",
      latency: "16.7 ms frame interval inference loop",
      privacy: "Non-attributable class distribution; child identities decoupled",
      fieldConstraint: "Filters out typical classroom rustling, ceiling fans, and bench shifts",
    },
  },
  {
    id: "lecture",
    title: "Lecture capture",
    body: "Lessons transcribed and broken into searchable topics, available to students for revision.",
    detail: "Students search by topic instead of scrubbing through a recording.",
    badge: "TRILINGUAL ASR",
    badgeTone: "silver",
    telemetry: [
      { label: "Speech Engine", value: "Hindi + Guj + Eng" },
      { label: "Topic Search", value: "< 15ms Latency" },
      { label: "Audio Storage", value: "Compressed AMR-WB" },
    ],
    specSheet: {
      engine: "Fine-Tuned Multilingual Whisper Distilled + BPE Tokenizer",
      latency: "Real-time 1.0x factor streaming transcription",
      privacy: "Audio filtered for teacher microphone channel; student whispers suppressed",
      fieldConstraint: "Understands fluid mid-sentence code-switching (Hinglish/Gujlish)",
    },
  },
  {
    id: "sync",
    title: "Offline-first sync",
    body: "Attendance and signals are computed and stored locally, then reconciled when the network returns.",
    detail: "A dropped connection is a normal day, not an outage.",
    badge: "100% OFFLINE",
    badgeTone: "emerald",
    telemetry: [
      { label: "Network Req.", value: "0 kbps in class" },
      { label: "Delta Size", value: "< 4 KB per period" },
      { label: "Persistence", value: "Encrypted SQLite WAL" },
    ],
    specSheet: {
      engine: "Append-Only SQLite WAL + HMAC-SHA256 Signed Reconcile",
      latency: "Zero blocking wait; instant local transaction acknowledge",
      privacy: "AES-256 encrypted database at rest; signed with hardware keystore",
      fieldConstraint: "Tolerates 14+ days of total power/cellular blackout without data loss",
    },
  },
  {
    id: "parent",
    title: "Parent visibility",
    body: "A short daily window into the classroom, with audio muted by default and control held by the school.",
    detail: "Built for reassurance, scoped so it cannot become surveillance of children.",
    badge: "CONTROLLED WINDOW",
    badgeTone: "amber",
    telemetry: [
      { label: "Window Length", value: "15 min / day" },
      { label: "Default Audio", value: "Muted by policy" },
      { label: "School Control", value: "Instant killswitch" },
    ],
    specSheet: {
      engine: "Time-Bound WebRTC Secure Tunnel with Ephemeral Session Tokens",
      latency: "< 250 ms glass-to-glass live playback",
      privacy: "Zero server-side video recording; screen capture disabled via DRM policy",
      fieldConstraint: "Bandwidth adapted to operate cleanly over parental 3G mobile data",
    },
  },
];

export function CapabilitiesInteractive() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {CAPABILITIES_DATA.map((capability) => {
        const isExpanded = expandedId === capability.id;

        return (
          <div
            key={capability.id}
            className={cn(
              "group relative flex flex-col justify-between rounded-xl border p-6 md:p-7 transition-all duration-300 backdrop-blur-md",
              "before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent",
              isExpanded
                ? "border-white/40 bg-ink-raised/90 shadow-[0_0_30px_rgba(255,255,255,0.08)] ring-1 ring-white/20"
                : "border-hair bg-gradient-to-b from-white/[0.04] via-ink-raised/60 to-ink-sunken/80 hover:border-white/25 hover:bg-white/[0.03]"
            )}
          >
            <div>
              {/* Header: Metric Badge & Status */}
              <div className="flex items-center justify-between gap-2 border-b border-hair pb-4">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] font-mono tracking-wider uppercase border",
                    capability.badgeTone === "emerald"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : capability.badgeTone === "amber"
                      ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                      : "border-white/20 bg-white/5 text-fg-secondary"
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      capability.badgeTone === "emerald"
                        ? "bg-emerald-400"
                        : capability.badgeTone === "amber"
                        ? "bg-amber-400"
                        : "bg-silver-2"
                    )}
                  />
                  {capability.badge}
                </span>

                <button
                  type="button"
                  onClick={() => toggleExpand(capability.id)}
                  className="text-micro font-mono text-fg-muted transition hover:text-fg focus:outline-none"
                  aria-expanded={isExpanded}
                >
                  {isExpanded ? "Close Spec [-]" : "Inspect Spec [+]"}
                </button>
              </div>

              {/* Title & Core Copy */}
              <h3 className="mt-4 text-base font-semibold tracking-tight text-fg group-hover:text-silver-1 transition-colors">
                {capability.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{capability.body}</p>
              <p className="mt-3 text-xs leading-relaxed text-fg-muted border-l border-hair-strong pl-3">
                {capability.detail}
              </p>

              {/* Live Metric Badges */}
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-hair pt-4 text-center">
                {capability.telemetry.map((t, idx) => (
                  <div key={idx} className="rounded bg-ink-soft/80 p-2 border border-hair/50">
                    <p className="text-[0.625rem] font-mono text-fg-muted uppercase tracking-wider">{t.label}</p>
                    <p className="mt-0.5 text-xs font-semibold text-fg font-mono">{t.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Technical Inspection Drawer */}
            {isExpanded && (
              <div className="mt-5 rounded-lg border border-hair-strong bg-ink-sunken p-4 text-xs font-mono animate-rise">
                <p className="text-[0.6875rem] uppercase text-emerald-400 tracking-wider mb-2.5">
                  // Architecture Guarantee Spec
                </p>

                <div className="space-y-2 text-[0.6875rem]">
                  <div>
                    <span className="text-fg-muted">Engine: </span>
                    <span className="text-fg font-medium">{capability.specSheet.engine}</span>
                  </div>
                  <div>
                    <span className="text-fg-muted">Latency Target: </span>
                    <span className="text-fg font-medium">{capability.specSheet.latency}</span>
                  </div>
                  <div>
                    <span className="text-fg-muted">Privacy Boundary: </span>
                    <span className="text-emerald-300 font-medium">{capability.specSheet.privacy}</span>
                  </div>
                  <div>
                    <span className="text-fg-muted">Field Constraint: </span>
                    <span className="text-silver-2 font-medium">{capability.specSheet.fieldConstraint}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom expand toggle button */}
            <div className="mt-5 pt-3">
              <button
                type="button"
                onClick={() => toggleExpand(capability.id)}
                className="w-full rounded-md border border-hair bg-ink-raised/50 py-1.5 text-center text-xs font-mono text-fg-secondary transition hover:border-white/30 hover:bg-white/[0.05] hover:text-fg"
              >
                {isExpanded ? "Collapse Technical Detail" : "Inspect Architectural Guarantee →"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
