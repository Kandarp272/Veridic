"use client";

import React, { useState } from "react";
import { cn } from "@/lib/cn";
import { product } from "@/lib/content";
import Link from "next/link";

export function ClaudeArtifactSpecimen() {
  const [activeTab, setActiveTab] = useState<"simulation" | "architecture" | "embeddings">("simulation");
  const [scanning, setScanning] = useState(false);
  const [studentsMarked, setStudentsMarked] = useState(40);
  const [latency, setLatency] = useState(18);

  const handleScan = () => {
    setScanning(true);
    setStudentsMarked(0);
    let count = 0;
    const interval = setInterval(() => {
      count += 8;
      if (count >= 40) {
        setStudentsMarked(40);
        setScanning(false);
        setLatency(16 + Math.floor(Math.random() * 5));
        clearInterval(interval);
      } else {
        setStudentsMarked(count);
      }
    }, 120);
  };

  return (
    <div className="relative rounded-2xl border border-hair bg-ink-raised p-6 sm:p-8 shadow-warm-md transition-all duration-300 hover:border-hair-strong hover:shadow-warm-lg">
      {/* Top Claude-style Artifact Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair pb-4">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-eyebrow text-fg-muted uppercase tracking-wider">
            ARTIFACT // {product.name.toUpperCase()}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent-deep border border-accent/20">
          ALPHA · 50 PILOT SCHOOLS
        </span>
      </div>

      {/* Claude-style Segmented Tab Pill Bar */}
      <div className="mt-4 flex rounded-xl border border-hair bg-ink-sunken p-1 text-xs font-mono">
        <button
          type="button"
          onClick={() => setActiveTab("simulation")}
          className={cn(
            "flex-1 rounded-lg py-1.5 px-3 font-medium transition-all text-center",
            activeTab === "simulation"
              ? "bg-ink-raised text-fg shadow-warm-sm border border-hair"
              : "text-fg-muted hover:text-fg"
          )}
        >
          Live Simulation
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("architecture")}
          className={cn(
            "flex-1 rounded-lg py-1.5 px-3 font-medium transition-all text-center",
            activeTab === "architecture"
              ? "bg-ink-raised text-fg shadow-warm-sm border border-hair"
              : "text-fg-muted hover:text-fg"
          )}
        >
          Architecture
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("embeddings")}
          className={cn(
            "flex-1 rounded-lg py-1.5 px-3 font-medium transition-all text-center",
            activeTab === "embeddings"
              ? "bg-ink-raised text-fg shadow-warm-sm border border-hair"
              : "text-fg-muted hover:text-fg"
          )}
        >
          Embeddings
        </button>
      </div>

      {/* Main Interactive Stage */}
      <div className="my-6 min-h-[200px] flex flex-col justify-between">
        {activeTab === "simulation" && (
          <div className="animate-fade-ui">
            <div className="flex items-baseline justify-between">
              <div>
                <h4 className="font-display text-2xl text-fg tracking-tight">
                  शिक्षक सहायक <span className="font-sans text-sm font-normal text-fg-muted ml-2">Classroom Roll</span>
                </h4>
                <p className="mt-1 text-sm text-fg-secondary">
                  Sub-30 second full class roll call from existing camera.
                </p>
              </div>
              <button
                type="button"
                onClick={handleScan}
                disabled={scanning}
                className="rounded-lg border border-hair-strong bg-ink-soft px-3 py-1.5 font-mono text-xs font-medium text-fg-secondary transition hover:border-accent hover:text-accent-deep hover:bg-accent-wash disabled:opacity-50"
              >
                {scanning ? "Scanning…" : "Scan Room ↻"}
              </button>
            </div>

            {/* Visual Classroom Scan Grid Simulation */}
            <div className="mt-4 rounded-xl border border-hair bg-ink-sunken p-4 relative overflow-hidden">
              {scanning && (
                <div className="absolute inset-x-0 top-0 h-1 bg-accent/60 shadow-[0_0_12px_var(--color-accent)] animate-pulse" />
              )}
              <div className="grid grid-cols-4 gap-2 text-center font-mono">
                <div className="rounded bg-ink-raised p-2 border border-hair">
                  <div className="text-[10px] text-fg-muted uppercase">Students</div>
                  <div className="text-lg font-bold text-fg">{studentsMarked} / 40</div>
                </div>
                <div className="rounded bg-ink-raised p-2 border border-hair">
                  <div className="text-[10px] text-fg-muted uppercase">Latency</div>
                  <div className="text-lg font-bold text-accent-deep">{latency} ms</div>
                </div>
                <div className="rounded bg-ink-raised p-2 border border-hair">
                  <div className="text-[10px] text-fg-muted uppercase">Network</div>
                  <div className="text-lg font-bold text-fg">0 kbps</div>
                </div>
                <div className="rounded bg-ink-raised p-2 border border-hair">
                  <div className="text-[10px] text-fg-muted uppercase">Accuracy</div>
                  <div className="text-lg font-bold text-emerald-700">99.4%</div>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-fg-muted">
                {scanning ? "Processing CameraX YUV420 frame through MobileFaceNet INT8…" : "Class verified in transient memory · 0 photos stored on flash disk"}
              </p>
            </div>
          </div>
        )}

        {activeTab === "architecture" && (
          <div className="animate-fade-ui space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-hair pb-2">
              <span className="text-fg-muted uppercase">Compute Target</span>
              <span className="font-semibold text-fg">₹8,000 Android Phone (Qualcomm/ARM)</span>
            </div>
            <div className="flex items-center justify-between border-b border-hair pb-2">
              <span className="text-fg-muted uppercase">Inference Engine</span>
              <span className="font-semibold text-accent-deep">TFLite Micro + NEON SIMD Dot-Product</span>
            </div>
            <div className="flex items-center justify-between border-b border-hair pb-2">
              <span className="text-fg-muted uppercase">Data Retention</span>
              <span className="font-semibold text-fg">0 Photographs · Append-Only Encrypted SQLite</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-fg-muted uppercase">Power & Network</span>
              <span className="font-semibold text-fg">Survives 14+ Days Power / Cellular Blackout</span>
            </div>
          </div>
        )}

        {activeTab === "embeddings" && (
          <div className="animate-fade-ui font-mono text-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-fg-muted uppercase text-eyebrow">512-Dim Unit Vector Projection</span>
              <span className="text-accent-deep text-[11px] font-semibold">||v||₂ = 1.0 (AES-256)</span>
            </div>
            <div className="rounded-xl border border-hair bg-ink-sunken p-3 text-[11px] text-fg-secondary leading-relaxed overflow-x-auto">
              <code>
                [ 0.4128, -0.8912, 0.1145, -0.0532, 0.7321, -0.3184, 0.9042, -0.1129,
                <br />
                &nbsp;&nbsp;0.2451, 0.6719, -0.4283, 0.1947, -0.8315, 0.5126, 0.0874, -0.3421,
                <br />
                &nbsp;&nbsp;... +496 irreversible mathematical coordinates ]
              </code>
            </div>
            <p className="mt-3 text-xs text-fg-muted leading-relaxed font-sans">
              Face identity is stored purely as a non-reconstructible mathematical vector. Raw frames are wiped from RAM after 16.7 ms.
            </p>
          </div>
        )}
      </div>

      {/* Claude-style Prompt Capsule Footer */}
      <div className="border-t border-hair pt-4">
        <Link
          href="/products/shikshak-sahayak"
          className="group flex items-center justify-between rounded-xl border border-hair-strong bg-ink-soft px-4 py-2.5 transition hover:border-accent hover:bg-accent-wash"
        >
          <span className="text-xs font-mono text-fg-secondary group-hover:text-accent-deep transition-colors">
            Inspect full architecture topology & field tests
          </span>
          <span className="flex size-6 items-center justify-center rounded-lg bg-accent-deep text-[#FBF8F1] text-xs font-bold transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
