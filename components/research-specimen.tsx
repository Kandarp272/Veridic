"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { startClassroomSpecimenAudio, suspendAudioContext } from "@/lib/spatial-sound";
import { Play, Stop } from "@phosphor-icons/react";

type SpecimenTab = "speech" | "edge" | "vision" | "privacy";

const tabs: { id: SpecimenTab; label: string; tag: string }[] = [
  { id: "speech", label: "Vernacular Speech", tag: "Code-Switching" },
  { id: "edge", label: "On-Device Tensor", tag: "₹8,000 Hardware" },
  { id: "vision", label: "Zero-Photo Embedding", tag: "Physical Vision" },
  { id: "privacy", label: "Aggregate Signal", tag: "Zero Surveillance" },
];

export function ResearchSpecimen() {
  const [tab, setTab] = useState<SpecimenTab>("speech");
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioCleanupRef = useRef<(() => void) | null>(null);
  const specimenRef = useRef<HTMLDivElement>(null);

  const stopAudio = useCallback(() => {
    if (audioCleanupRef.current) {
      audioCleanupRef.current();
      audioCleanupRef.current = null;
    }
    suspendAudioContext();
    setIsAudioPlaying(false);
  }, []);

  const toggleAudio = useCallback(() => {
    if (isAudioPlaying) {
      stopAudio();
    } else {
      audioCleanupRef.current = startClassroomSpecimenAudio();
      setIsAudioPlaying(true);
    }
  }, [isAudioPlaying, stopAudio]);

  // 1. Stop audio on document.visibilitychange (browser tab hidden)
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        stopAudio();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [stopAudio]);

  // 2. Stop audio on unmount
  useEffect(() => {
    return () => {
      if (audioCleanupRef.current) {
        audioCleanupRef.current();
        audioCleanupRef.current = null;
      }
    };
  }, []);

  // 3. Stop audio on leaving the speech tab
  useEffect(() => {
    if (tab !== "speech") {
      stopAudio();
    }
  }, [tab, stopAudio]);

  // 4. Stop audio on scrolling out of view
  useEffect(() => {
    const node = specimenRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            stopAudio();
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [stopAudio]);

  return (
    <div ref={specimenRef} className="overflow-hidden rounded-[14px] border border-hair bg-paper shadow-warm-sm">
      {/* ------------------------------------------------------------- chrome */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hair px-6 py-4 bg-ink-soft/40">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs text-accent-deep font-semibold">LAB PLATE 01</span>
          <span className="text-hair-strong">/</span>
          <span className="text-small font-medium text-fg">First-Principles Field Readout</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-fg-muted">
          <span className="size-1.5 rounded-full bg-accent animate-pulse" />
          <span>Ahmedabad Lab · 23.02° N</span>
        </div>
      </div>

      {/* ----------------------------------------------------------- tablist */}
      <div role="tablist" aria-label="Research specimens" className="flex overflow-x-auto border-b border-hair px-2 scrollbar-none">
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
                "group relative flex shrink-0 items-center gap-2 px-4 py-3.5 text-small transition-colors duration-200",
                active ? "text-fg font-medium" : "text-fg-muted hover:text-fg",
              )}
            >
              <span>{t.label}</span>
              <span className="hidden sm:inline rounded-full bg-ink-sunken px-2 py-0.5 font-mono text-[10px] text-fg-muted group-hover:text-fg">
                {t.tag}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-3 bottom-0 h-px origin-left bg-accent-deep transition-transform duration-200 ease-enter",
                  active ? "scale-x-100" : "scale-x-0",
                )}
              />
            </button>
          );
        })}
      </div>

      {/* ----------------------------------------------------------- viewport */}
      <div key={tab} className="min-h-[300px] p-6 sm:p-8 animate-fade-ui">
        {tab === "speech" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair pb-4">
              <div>
                <p className="font-mono text-xs text-fg-muted uppercase tracking-wider">Acoustic Input · Simulated Classroom Noise</p>
                <p className="mt-0.5 font-mono text-xs text-accent-deep font-semibold">Tri-lingual Stream</p>
              </div>

              {/* Constant accessible label audio specimen button */}
              <button
                type="button"
                aria-pressed={isAudioPlaying}
                aria-label="Classroom audio specimen"
                onClick={toggleAudio}
                className="inline-flex items-center gap-2 rounded-full border border-hair-strong bg-paper px-3 py-1.5 font-mono text-xs font-medium text-fg transition-colors hover:border-accent hover:bg-accent-wash hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-accent-deep"
              >
                {isAudioPlaying ? (
                  <Stop size={14} weight="fill" className="text-accent-deep" />
                ) : (
                  <Play size={14} weight="fill" className="text-accent-deep" />
                )}
                <span>Classroom audio specimen</span>
              </button>
            </div>

            <div className="rounded-xl border border-hair-strong/60 bg-ink-sunken p-4 sm:p-5">
              <p className="font-mono text-xs text-fg-muted mb-2">RAW AUDIO TRANSCRIPTION (NOISE-FILTERED)</p>
              <p className="text-body-lg text-fg font-display italic leading-relaxed">
                &ldquo;<span className="text-accent-deep font-medium not-italic">Aa formula note kari lo</span>, exams me{" "}
                <span className="text-fg font-medium not-italic">direct numerical aayega</span>, so keep your attention on the board.&rdquo;
              </p>
              <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-hair">
                <span className="rounded-md border border-hair bg-paper px-2 py-0.5 font-mono text-[11px] text-fg-muted">
                  Gujarati: 34%
                </span>
                <span className="rounded-md border border-hair bg-paper px-2 py-0.5 font-mono text-[11px] text-fg-muted">
                  Hindi: 42%
                </span>
                <span className="rounded-md border border-hair bg-paper px-2 py-0.5 font-mono text-[11px] text-fg-muted">
                  English: 24%
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 pt-2">
              <div className="border-t border-hair pt-3">
                <p className="font-mono text-[11px] text-fg-muted">Topic Extracted</p>
                <p className="mt-1 text-small font-medium text-fg">Physics · Snell&rsquo;s Law & Refraction</p>
              </div>
              <div className="border-t border-hair pt-3">
                <p className="font-mono text-[11px] text-fg-muted">Latency</p>
                <p className="mt-1 text-small font-medium text-fg">68 ms on mobile NPU</p>
              </div>
              <div className="border-t border-hair pt-3">
                <p className="font-mono text-[11px] text-fg-muted">Cloud Uplink</p>
                <p className="mt-1 text-small font-medium text-accent-deep">0 KB / Offline-first</p>
              </div>
            </div>
          </div>
        )}

        {tab === "edge" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hair pb-4">
              <p className="font-mono text-xs text-fg-muted uppercase tracking-wider">Target Hardware · ₹8,000 Android Phone</p>
              <p className="font-mono text-xs text-accent-deep font-semibold">MediaTek Helio / 4GB RAM</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-accent-deep/30 bg-accent-deep/5 p-4 sm:p-5">
                <p className="font-mono text-xs font-semibold text-accent-deep uppercase">Veridic On-Device Engine</p>
                <dl className="mt-4 space-y-2.5 font-mono text-xs">
                  <div className="flex justify-between border-b border-hair/60 pb-1.5">
                    <dt className="text-fg-muted">RAM Ceiling</dt>
                    <dd className="font-semibold text-fg">140 MB</dd>
                  </div>
                  <div className="flex justify-between border-b border-hair/60 pb-1.5">
                    <dt className="text-fg-muted">Network Dependency</dt>
                    <dd className="font-semibold text-accent-deep">Zero (Offline)</dd>
                  </div>
                  <div className="flex justify-between border-b border-hair/60 pb-1.5">
                    <dt className="text-fg-muted">Inference / Frame</dt>
                    <dd className="font-semibold text-fg">38 ms</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-fg-muted">Per-Query Cost</dt>
                    <dd className="font-semibold text-fg">₹0.00</dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-hair bg-ink-sunken p-4 sm:p-5 opacity-75">
                <p className="font-mono text-xs font-semibold text-fg-muted uppercase">Typical Cloud AI API</p>
                <dl className="mt-4 space-y-2.5 font-mono text-xs">
                  <div className="flex justify-between border-b border-hair/60 pb-1.5">
                    <dt className="text-fg-muted">Network Required</dt>
                    <dd className="text-fg-secondary">Stable 4G / 5G</dd>
                  </div>
                  <div className="flex justify-between border-b border-hair/60 pb-1.5">
                    <dt className="text-fg-muted">Roundtrip Latency</dt>
                    <dd className="text-fg-secondary">450 - 1200 ms</dd>
                  </div>
                  <div className="flex justify-between border-b border-hair/60 pb-1.5">
                    <dt className="text-fg-muted">Packet Failure Rate</dt>
                    <dd className="text-fg-secondary">High on rural edge</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-fg-muted">Token Rent</dt>
                    <dd className="text-fg-secondary">Recurring $ / API call</dd>
                  </div>
                </dl>
              </div>
            </div>

            <p className="text-small text-fg-secondary">
              We design for the thermal and bandwidth limits of Indian classrooms. When the power drops or the cellular tower fails, the software does not notice.
            </p>
          </div>
        )}

        {tab === "vision" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hair pb-4">
              <p className="font-mono text-xs text-fg-muted uppercase tracking-wider">Perception Pipeline · Dynamic Classroom Frame</p>
              <p className="font-mono text-xs text-accent-deep font-semibold">Zero Photographs on Disk</p>
            </div>

            <div className="grid gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-hair bg-ink-sunken p-3">
                <span className="font-mono text-[10px] text-fg-muted">STEP 01</span>
                <p className="mt-1 font-mono text-xs font-medium text-fg">Sensor Capture</p>
                <p className="mt-1 text-[11px] text-fg-secondary">1280x720 video frame in volatile RAM</p>
              </div>
              <div className="rounded-lg border border-hair bg-ink-sunken p-3">
                <span className="font-mono text-[10px] text-fg-muted">STEP 02</span>
                <p className="mt-1 font-mono text-xs font-medium text-fg">Spatial Alignment</p>
                <p className="mt-1 text-[11px] text-fg-secondary">Backlit & 45° angle normalization</p>
              </div>
              <div className="rounded-lg border border-accent-deep/40 bg-accent-deep/5 p-3">
                <span className="font-mono text-[10px] text-accent-deep">STEP 03</span>
                <p className="mt-1 font-mono text-xs font-medium text-fg">Vector Embedding</p>
                <p className="mt-1 text-[11px] text-fg-secondary">512-D float32 mathematical array</p>
              </div>
              <div className="rounded-lg border border-hair bg-ink-sunken p-3">
                <span className="font-mono text-[10px] text-fg-muted">STEP 04</span>
                <p className="mt-1 font-mono text-xs font-medium text-fg">Memory Purge</p>
                <p className="mt-1 text-[11px] text-fg-secondary">Pixels zeroed out immediately</p>
              </div>
            </div>

            <div className="rounded-xl border border-hair bg-ink-raised p-4 font-mono text-xs text-fg-secondary">
              <p className="text-fg font-semibold mb-1">Mathematical Guarantee:</p>
              <p className="leading-relaxed">
                Vectors cannot be reconstructed into a human image. Even with direct physical access to the device flash, no child&rsquo;s portrait exists.
              </p>
            </div>
          </div>
        )}

        {tab === "privacy" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hair pb-4">
              <p className="font-mono text-xs text-fg-muted uppercase tracking-wider">Pedagogical Feedback · Room Engagement</p>
              <p className="font-mono text-xs text-accent-deep font-semibold">Teacher Dashboard</p>
            </div>

            <div className="rounded-xl border border-hair bg-ink-sunken p-5">
              <div className="flex items-center justify-between border-b border-hair pb-4">
                <div>
                  <p className="font-mono text-xs text-fg-muted">ROOM CONTEXT</p>
                  <p className="text-title text-fg mt-0.5">Grade 9 · Period 3 (Mathematics)</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-fg-muted">AGGREGATE TEMPO</p>
                  <p className="text-display-md text-accent-deep font-display tabular-nums">84%</p>
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 pt-2">
                <div>
                  <p className="font-mono text-[11px] text-fg-muted">What the teacher sees:</p>
                  <p className="mt-1 text-small text-fg leading-relaxed">
                    &ldquo;Class attention dipped during concept transition at 22m. Pacing settled after worked example.&rdquo;
                  </p>
                </div>
                <div className="border-t sm:border-t-0 sm:border-l border-hair sm:pl-4">
                  <p className="font-mono text-[11px] text-accent-deep font-medium">What is prohibited by architecture:</p>
                  <p className="mt-1 text-small text-fg-muted leading-relaxed">
                    No individual student attention rankings. No public behavioral scores. No persistent personal surveillance file.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-small text-fg-secondary">
              We build tools that empower the teacher in the room, not surveillance systems that reduce children to productivity numbers.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
