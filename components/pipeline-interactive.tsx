"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/cn";

export interface PipelineStage {
  id: string;
  stepNumber: string;
  tabLabel: string;
  title: string;
  tagline: string;
  badge: string;
  badgeTone: "emerald" | "silver" | "amber";
  summary: string;
  metrics: {
    latency: { value: string; unit: string; desc: string };
    memory: { value: string; unit: string; desc: string };
    payload: { value: string; unit: string; desc: string };
    compute: { value: string; unit: string; desc: string };
  };
  contrast: {
    conventional: {
      heading: string;
      subheading: string;
      points: string[];
    };
    onDevice: {
      heading: string;
      subheading: string;
      points: string[];
    };
  };
  nodes: {
    id: string;
    step: string;
    name: string;
    type: string;
    description: string;
    guarantee: string;
    sampleData: string;
  }[];
  technicalSpecs: {
    label: string;
    value: string;
    hint: string;
  }[];
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "capture",
    stepNumber: "01",
    tabLabel: "Capture",
    title: "Optical Capture & Ephemeral Frame Buffer",
    tagline: "Sensors in the wild, zero persistence on disk.",
    badge: "EPHEMERAL RAM",
    badgeTone: "silver",
    summary:
      "The existing classroom camera produces an RGB frame. No specialized biometric sensors or expensive proprietary hardware are required. The frame is held in transient RAM solely for bounding-box extraction, then instantly freed from memory.",
    metrics: {
      latency: { value: "16.7", unit: "ms", desc: "Sub-frame 60 FPS ingest" },
      memory: { value: "6.2", unit: "MB", desc: "Ephemeral RGBA ring buffer" },
      payload: { value: "1920×1080", unit: "px", desc: "0 bytes written to NAND" },
      compute: { value: "CameraX", unit: "HAL", desc: "Direct hardware buffer copy" },
    },
    contrast: {
      conventional: {
        heading: "Conventional Cloud Approach",
        subheading: "Continuous upload of uncompressed or compressed video streams",
        points: [
          "Streams 2 to 5 MB raw video frames over 4G/5G cellular uplinks",
          "Uploads full-fidelity facial images of minors to cloud storage buckets (S3/GCS)",
          "Freezes completely when cellular towers experience morning peak congestion",
          "Incurs recurring per-stream API bandwidth and ingress charges",
        ],
      },
      onDevice: {
        heading: "Shikshak Sahayak On-Device",
        subheading: "Air-gapped transient in-memory ring buffer",
        points: [
          "Zero frames or photographs are ever saved to local flash storage or transmitted",
          "Raw camera buffer is overwritten within 16.7 ms once bounding box is located",
          "Operates seamlessly with unpowered local cameras and standard Android RTSP",
          "Strict hardware memory fencing prevents external process snooping",
        ],
      },
    },
    nodes: [
      {
        id: "node-sensor",
        step: "01.A",
        name: "Optical Ingest",
        type: "Hardware Sensor",
        description: "Standard classroom camera (front-facing or USB RTSP) capturing ambient light.",
        guarantee: "1080p @ 30fps raw YUV420 feed",
        sampleData: "Frame#8492 // 1920x1080 YUV_420_888 [stride: 1920]",
      },
      {
        id: "node-buffer",
        step: "01.B",
        name: "Transient Ring Buffer",
        type: "RAM Only",
        description: "Circular memory buffer holding at most 2 video frames in volatile RAM.",
        guarantee: "Auto-cleared every 33 ms",
        sampleData: "RingBuffer[idx=1] addr: 0x7FA29B00 sz: 6,220,800 bytes",
      },
      {
        id: "node-detector",
        step: "01.C",
        name: "SSD-Lite Face ROI",
        type: "On-Chip Detector",
        description: "Quantized Single-Shot Detector finds facial bounding boxes within the frame.",
        guarantee: "Multi-face batch detection < 10ms",
        sampleData: "ROI_Detected: 42 faces, conf >= 0.88, BBox[112, 112]",
      },
      {
        id: "node-disposal",
        step: "01.D",
        name: "Memory Zeroization",
        type: "Privacy Gate",
        description: "The full resolution frame buffer is immediately overwritten with zeros and freed.",
        guarantee: "0 bytes saved to flash disk",
        sampleData: "memset(0x7FA29B00, 0, sz); free(); DISK_WRITE_COUNT=0",
      },
    ],
    technicalSpecs: [
      { label: "Color Space", value: "YUV420_888 to RGB planar crop", hint: "Hardware accelerated color transform" },
      { label: "Hardware Target", value: "₹8,000 Android SoC (MediaTek Helio / Snapdragon 680)", hint: "Standard entry-level smartphone" },
      { label: "Persistence Policy", value: "Volatile RAM only, strict discard", hint: "Zero flash storage footprint" },
      { label: "Backlight Resilience", value: "Histogram Equalization + Contrast Stretching", hint: "Works against morning window glare" },
    ],
  },
  {
    id: "embed",
    stepNumber: "02",
    tabLabel: "Embed",
    title: "Quantized 512-Dim Vector Projection",
    tagline: "Mathematical projection. The image never leaves this gate.",
    badge: "512-DIM VECTOR",
    badgeTone: "silver",
    summary:
      "A quantized MobileFaceNet neural backbone maps the normalized face crop onto a 512-dimensional unit hypersphere. The raw biometric image is permanently obliterated in exchange for an irreversible mathematical coordinate.",
    metrics: {
      latency: { value: "42.0", unit: "ms", desc: "Per-face NNAPI inference" },
      memory: { value: "14.8", unit: "MB", desc: "INT8 quantized weights" },
      payload: { value: "2,048", unit: "bytes", desc: "512-dim Float32 vector" },
      compute: { value: "TFLite", unit: "NNAPI", desc: "Hardware delegate vectorization" },
    },
    contrast: {
      conventional: {
        heading: "Conventional Cloud Approach",
        subheading: "Centralized biometric photo and landmark repositories",
        points: [
          "Stores cropped biometric photos of children on centralized databases",
          "Stores facial landmark meshes that allow biometric reverse-engineering",
          "Susceptible to cloud data breaches exposing identifiable children faces",
          "Requires gigabytes of secure cloud storage scaling with student count",
        ],
      },
      onDevice: {
        heading: "Shikshak Sahayak On-Device",
        subheading: "Irreversible 512-dimensional hyperspherical projection",
        points: [
          "One-way mathematical transformation; mathematically impossible to reconstruct the face",
          "Unit normal coordinates (||v||₂ = 1.0) discard lighting and skin color artifacts",
          "Weights quantized to 8-bit integers (INT8) for extreme speed on low-cost NPU",
          "Embeddings never contain biometric names; tied strictly to local school serial numbers",
        ],
      },
    },
    nodes: [
      {
        id: "node-croptensor",
        step: "02.A",
        name: "Normalized Tensor Crop",
        type: "Input Tensor",
        description: "112×112 pixel crop centered on face landmarks, normalized to [-1.0, 1.0].",
        guarantee: "Affine aligned across 5 facial keypoints",
        sampleData: "Tensor[1, 112, 112, 3] dtype=FLOAT32 min=-1.0 max=1.0",
      },
      {
        id: "node-backbone",
        step: "02.B",
        name: "INT8 MobileFaceNet",
        type: "Neural Network",
        description: "Lightweight convolutional backbone optimized for mobile DSP/NPU vector units.",
        guarantee: "14.8 MB model footprint in RAM",
        sampleData: "Conv2D_depthwise -> LinearBottleneck x16 -> Conv2D_1x1",
      },
      {
        id: "node-hypersphere",
        step: "02.C",
        name: "L2 Hypersphere Projection",
        type: "Math Normalizer",
        description: "Projects the latent vector onto the surface of a unit hypersphere where Euclidean distance equals cosine distance.",
        guarantee: "||v||₂ = 1.000000",
        sampleData: "norm = sqrt(sum(v[i]^2)); v_unit[i] = v[i] / norm;",
      },
      {
        id: "node-vector",
        step: "02.D",
        name: "512-D Coordinate Array",
        type: "Numeric Output",
        description: "Compact 2,048-byte float array. The mathematical fingerprint of the face.",
        guarantee: "Non-invertible representation",
        sampleData: "[ +0.1842, -0.4219, +0.9103, -0.0512, +0.3341, ... 507 more ]",
      },
    ],
    technicalSpecs: [
      { label: "Vector Dimension", value: "512 Float32 elements (2,048 bytes)", hint: "Optimal trade-off between discrimination and size" },
      { label: "Quantization Scheme", value: "Post-training INT8 with symmetric calibration", hint: "4x smaller footprint with < 0.2% accuracy drop" },
      { label: "Invertibility", value: "Information-theoretically non-invertible", hint: "Original pixel data cannot be reverse engineered" },
      { label: "Execution Backend", value: "Android NNAPI / Qualcomm Hexagon / MediaTek APU", hint: "Direct silicon hardware acceleration" },
    ],
  },
  {
    id: "match",
    stepNumber: "03",
    tabLabel: "Match & Read",
    title: "In-Memory SIMD Cosine & Aggregate Attention",
    tagline: "Sub-millisecond roster search, zero cloud reliance.",
    badge: "SIMD MATCH",
    badgeTone: "emerald",
    summary:
      "Embeddings are compared against enrolled classroom vectors cached in local SQLite via vectorized ARM NEON dot-products. Simultaneously, aggregate room head-pose and gaze distributions compute an overarching room engagement scalar.",
    metrics: {
      latency: { value: "< 4.0", unit: "ms", desc: "45-student class roster match" },
      memory: { value: "92", unit: "KB", desc: "Roster vector cache in SQLite" },
      payload: { value: "180", unit: "bytes", desc: "Sparse attendance bitmask" },
      compute: { value: "ARM NEON", unit: "SIMD", desc: "Vectorized dot-product assembly" },
    },
    contrast: {
      conventional: {
        heading: "Conventional Cloud Approach",
        subheading: "Cloud API REST calls and individual student surveillance scores",
        points: [
          "Issues REST API calls per student; 3 to 10 seconds latency per recognition",
          "Scores each child with an individual public engagement/distraction penalty",
          "Completely stalls class roll call when the school's internet drops",
          "Risk of vendor lock-in with ongoing per-lookup subscription costs",
        ],
      },
      onDevice: {
        heading: "Shikshak Sahayak On-Device",
        subheading: "Sub-millisecond local SQLite search and aggregate room-only telemetry",
        points: [
          "Runs in sub-4ms entirely on the local device without network connectivity",
          "Engagement signal is aggregated for the entire room; never attached to an individual child",
          "Calculates entire class of 45 students in under thirty seconds total time",
          "Calibrated with conservative cosine threshold (τ = 0.74, FAR < 0.001%)",
        ],
      },
    },
    nodes: [
      {
        id: "node-query",
        step: "03.A",
        name: "Query Vector Feed",
        type: "Input Vector",
        description: "Unit embedding from Stage 02 presented to matching engine.",
        guarantee: "Zero latency handoff in RAM",
        sampleData: "v_query: 512 x float32, L2_norm=1.000",
      },
      {
        id: "node-roster",
        step: "03.B",
        name: "Local SQLite Cache",
        type: "Local Database",
        description: "Enrolled classroom vectors stored in an encrypted local SQLCipher table.",
        guarantee: "AES-256 encrypted at rest",
        sampleData: "SELECT student_id, embedding FROM roster WHERE class_id = '10A'",
      },
      {
        id: "node-simd",
        step: "03.C",
        name: "ARM NEON Dot-Product",
        type: "SIMD Engine",
        description: "Hardware SIMD registers compute 4 float dot-products per clock cycle.",
        guarantee: "cos(θ) = v_query • v_enrolled",
        sampleData: "vdotq_f32(acc, v_q, v_e); // Result: 0.892 > Threshold(0.74)",
      },
      {
        id: "node-aggregate",
        step: "03.D",
        name: "Room Attention Scalar",
        type: "Aggregate Signal",
        description: "Computes single class-wide engagement coefficient [0.0 - 1.0].",
        guarantee: "Zero pupil tracking or ranking",
        sampleData: "Room_Attention_Index = 0.84 // Class following pacing well",
      },
    ],
    technicalSpecs: [
      { label: "Cosine Distance Metric", value: "Dot-product of unit normalized vectors", hint: "Distance = 1.0 - (u · v)" },
      { label: "Decision Threshold", value: "Cosine similarity τ = 0.74", hint: "False Acceptance Rate (FAR) < 0.001%" },
      { label: "Aggregate Indicator", value: "Classroom distribution scalar (0.0 to 1.0)", hint: "Never creates an individual student score" },
      { label: "Offline Execution", value: "100% operational in airplane mode", hint: "Zero dependence on cellular towers" },
    ],
  },
  {
    id: "sync",
    stepNumber: "04",
    tabLabel: "Sync",
    title: "Offline WAL Queue & Cryptographic Reconcile",
    tagline: "Eventual consistency that treats dropped connection as normal.",
    badge: "ASYNC WAL",
    badgeTone: "silver",
    summary:
      "Attendance bitmasks and aggregate lecture signals are appended to an encrypted local Write-Ahead Log. When a network connection appears — whether minutes later, or when the teacher walks home — signed binary chunks reconcile with school systems.",
    metrics: {
      latency: { value: "0.0", unit: "ms", desc: "Non-blocking background sync" },
      memory: { value: "12", unit: "KB", desc: "Queued WAL delta log" },
      payload: { value: "< 4.0", unit: "KB", desc: "Per-period encrypted sync delta" },
      compute: { value: "WAL Delta", unit: "gRPC", desc: "Idempotent signed chunk" },
    },
    contrast: {
      conventional: {
        heading: "Conventional Cloud Approach",
        subheading: "Synchronous blocking HTTP requests requiring continuous 4G/5G",
        points: [
          "Blocks teacher's screen with loading spinner if cellular connectivity degrades",
          "Loses attendance roll records when connection drops mid-session",
          "Transmits uncompressed JSON payloads consuming megabytes of school data",
          "Demands expensive uninterrupted fiber or dedicated commercial broadband",
        ],
      },
      onDevice: {
        heading: "Shikshak Sahayak On-Device",
        subheading: "Append-only idempotent WAL with HMAC-SHA256 signatures",
        points: [
          "Teacher is never blocked; UI transitions instantaneously with local ACK",
          "Records safely persisted in SQLite WAL on device storage until synced",
          "Entire attendance for 45 pupils compresses into less than 4 KB",
          "Idempotent synchronization handles random connection resets seamlessly",
        ],
      },
    },
    nodes: [
      {
        id: "node-bitmask",
        step: "04.A",
        name: "Sparse Attendance Mask",
        type: "Compact Data",
        description: "45-student roster state represented as a binary bitmask and timestamps.",
        guarantee: "180 bytes raw footprint",
        sampleData: "Bitmask: 0b111111011110111... [Present: 41, Absent: 4]",
      },
      {
        id: "node-hmac",
        step: "04.B",
        name: "HMAC-SHA256 Signer",
        type: "Security Layer",
        description: "Signs the attendance block using the school's local hardware keystore credential.",
        guarantee: "Tamper-evident cryptographic seal",
        sampleData: "Signature: 3a9f02c... verified against device public key",
      },
      {
        id: "node-wal",
        step: "04.C",
        name: "Encrypted SQLite WAL",
        type: "Local Storage",
        description: "Delta appended to local Write-Ahead Log. Survives app force-closes and restarts.",
        guarantee: "ACID compliant offline persistence",
        sampleData: "WAL_Append: tx#419 state=QUEUED retry_count=0 bytes=3,920",
      },
      {
        id: "node-reconcile",
        step: "04.D",
        name: "Eventual Sync Daemon",
        type: "Network Worker",
        description: "Background worker probes connectivity with exponential backoff and flushes deltas.",
        guarantee: "Zero teacher intervention",
        sampleData: "Uplink: ESTABLISHED -> POST /v1/reconcile [200 OK, Ack#419]",
      },
    ],
    technicalSpecs: [
      { label: "Sync Protocol", value: "Compressed binary gRPC / Protobuf over TLS 1.3", hint: "Ultra-lean network transport" },
      { label: "Queue Durability", value: "Crash-resilient SQLite WAL journal", hint: "Power outage or dead battery causes zero data loss" },
      { label: "Signature Algorithm", value: "HMAC-SHA256 with Android Keystore key", hint: "Hardware backed private key protection" },
      { label: "Network Tolerance", value: "Works over 2G, intermittent hotspot, or offline", hint: "Syncs hours or days later without conflict" },
    ],
  },
];

export function PipelineInteractive() {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [selectedNodeIndex, setSelectedNodeIndex] = useState<number>(0);
  const [pulsePosition, setPulsePosition] = useState<number>(0);
  const simulationTimerRef = useRef<NodeJS.Timeout | null>(null);

  const activeStage = PIPELINE_STAGES[activeStageIndex];
  const selectedNode = activeStage.nodes[selectedNodeIndex] || activeStage.nodes[0];

  // Auto-simulation pulse & stage advancement
  useEffect(() => {
    if (!isSimulating) {
      if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);
      return;
    }

    simulationTimerRef.current = setInterval(() => {
      setActiveStageIndex((prev) => (prev + 1) % PIPELINE_STAGES.length);
      setSelectedNodeIndex(0);
    }, 4500);

    return () => {
      if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);
    };
  }, [isSimulating]);

  // Update animated pulse position across the rail
  useEffect(() => {
    setPulsePosition(activeStageIndex * 33.33);
  }, [activeStageIndex]);

  // Handle stage change with keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveStageIndex((prev) => Math.min(prev + 1, PIPELINE_STAGES.length - 1));
        setSelectedNodeIndex(0);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveStageIndex((prev) => Math.max(prev - 1, 0));
        setSelectedNodeIndex(0);
      }
    },
    []
  );

  return (
    <div
      className="relative rounded-2xl border border-hair bg-ink-soft p-5 md:p-8 shadow-warm-md"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Interactive 4-Stage Architecture Pipeline Visualizer"
    >
      {/* Top Header / Live Telemetry bar */}
      <div className="flex flex-col gap-4 border-b border-hair pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-2 rounded-full bg-accent animate-pulse" />
            <span className="text-micro font-mono text-fg-muted">Pipeline Explorer // Architecture Deep Dive</span>
          </div>
          <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-fg md:text-xl">
            On-Device Execution Topology
          </h3>
        </div>

        {/* Simulation and Step Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setIsSimulating(!isSimulating)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono font-medium transition-all duration-200 border",
              isSimulating
                ? "border-accent/40 bg-accent-soft text-accent-deep shadow-warm-sm"
                : "border-hair-strong bg-ink-raised text-fg-secondary hover:border-accent hover:text-accent-deep"
            )}
            aria-pressed={isSimulating}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                isSimulating ? "bg-accent animate-ping" : "bg-fg-muted"
              )}
            />
            {isSimulating ? "Simulating Feed..." : "Simulate Flow"}
          </button>

          <div className="flex items-center gap-1 border-l border-hair pl-2">
            <button
              type="button"
              onClick={() => {
                setActiveStageIndex((prev) => Math.max(prev - 1, 0));
                setSelectedNodeIndex(0);
              }}
              disabled={activeStageIndex === 0}
              className="inline-flex size-8 items-center justify-center rounded-lg border border-hair-strong bg-ink-raised text-fg-secondary transition hover:border-accent hover:text-accent-deep disabled:opacity-30 disabled:pointer-events-none"
              aria-label="Previous pipeline stage"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveStageIndex((prev) => Math.min(prev + 1, PIPELINE_STAGES.length - 1));
                setSelectedNodeIndex(0);
              }}
              disabled={activeStageIndex === PIPELINE_STAGES.length - 1}
              className="inline-flex size-8 items-center justify-center rounded-lg border border-hair-strong bg-ink-raised text-fg-secondary transition hover:border-accent hover:text-accent-deep disabled:opacity-30 disabled:pointer-events-none"
              aria-label="Next pipeline stage"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* 4-Stage Scrubbing Rail / Timeline */}
      <div className="mt-8">
        <div className="relative mb-6">
          {/* Background Rail Track */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 bg-hair-strong" />

          {/* Animated Glowing Data Pulse along the rail */}
          <div
            className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-accent transition-all duration-500 ease-out pointer-events-none opacity-80"
            style={{
              left: `${Math.max(0, pulsePosition - 10)}%`,
              width: "20%",
              boxShadow: "0 0 12px rgba(188, 90, 40, 0.5)",
            }}
          />

          {/* Rail Step Buttons */}
          <div className="relative z-10 grid grid-cols-4 gap-2">
            {PIPELINE_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIndex;
              const isPast = idx < activeStageIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => {
                    setActiveStageIndex(idx);
                    setSelectedNodeIndex(0);
                  }}
                  className={cn(
                    "group relative flex flex-col items-center text-center transition-all duration-200 focus:outline-none",
                    isActive ? "scale-100" : "opacity-75 hover:opacity-100"
                  )}
                  aria-selected={isActive}
                  role="tab"
                >
                  {/* Circle Node Icon on the rail */}
                  <div
                    className={cn(
                      "flex size-9 items-center justify-center rounded-full border text-xs font-mono font-semibold transition-all duration-300 md:size-10",
                      isActive
                        ? "border-accent bg-accent-deep text-[#FBF8F1] shadow-warm-sm scale-110"
                        : isPast
                        ? "border-accent/40 bg-accent-wash text-accent-deep"
                        : "border-hair-strong bg-ink-sunken text-fg-muted group-hover:border-accent/40"
                    )}
                  >
                    {stage.stepNumber}
                  </div>

                  {/* Stage Label & Micro Badge */}
                  <div className="mt-2.5 hidden sm:flex flex-col items-center">
                    <span
                      className={cn(
                        "text-xs font-medium tracking-tight transition-colors",
                        isActive ? "text-fg font-semibold" : "text-fg-secondary group-hover:text-fg"
                      )}
                    >
                      {stage.tabLabel}
                    </span>
                    <span
                      className={cn(
                        "mt-1 inline-block rounded-full px-2 py-0.5 text-[0.625rem] font-mono tracking-wider uppercase border",
                        isActive
                          ? "border-accent/30 bg-accent-soft text-accent-deep"
                          : "border-hair bg-transparent text-fg-muted"
                      )}
                    >
                      {stage.badge}
                    </span>
                  </div>

                  {/* Mobile-only short label */}
                  <span
                    className={cn(
                      "mt-2 text-[0.6875rem] font-medium sm:hidden",
                      isActive ? "text-fg font-bold" : "text-fg-muted"
                    )}
                  >
                    {stage.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Stage Detail Container */}
      <div className="mt-8 rounded-xl border border-hair bg-ink-raised p-5 md:p-7 shadow-warm-sm">
        {/* Stage Title and Summary */}
        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-micro font-mono text-fg-muted">STAGE {activeStage.stepNumber}</span>
              <span className="text-fg-muted">/</span>
              <span className="text-micro font-mono text-accent-deep font-semibold">{activeStage.badge}</span>
            </div>
            <h4 className="mt-1 font-display text-xl font-semibold text-fg md:text-2xl">{activeStage.title}</h4>
            <p className="mt-1 text-sm font-medium text-accent italic">{activeStage.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-fg-secondary">{activeStage.summary}</p>
          </div>

          {/* Quick Platform Badge */}
          <div className="mt-3 flex shrink-0 items-center gap-2 rounded-lg border border-hair bg-ink-soft px-3 py-2 text-xs font-mono text-fg-muted md:mt-0">
            <span className="size-1.5 rounded-full bg-accent" />
            <span>Target: ₹8,000 Android SoC</span>
          </div>
        </div>

        {/* Live Stage Metrics Grid */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
          <div className="rounded-xl border border-hair bg-ink-soft p-4 transition-all duration-200 hover:border-hair-strong hover:shadow-warm-sm">
            <p className="text-[0.6875rem] font-mono tracking-wider uppercase text-fg-muted">Processing Latency</p>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold tracking-tight text-fg font-mono">{activeStage.metrics.latency.value}</span>
              <span className="text-xs text-fg-muted font-mono">{activeStage.metrics.latency.unit}</span>
            </div>
            <p className="mt-1 text-xs text-fg-secondary">{activeStage.metrics.latency.desc}</p>
          </div>

          <div className="rounded-xl border border-hair bg-ink-soft p-4 transition-all duration-200 hover:border-hair-strong hover:shadow-warm-sm">
            <p className="text-[0.6875rem] font-mono tracking-wider uppercase text-fg-muted">Memory Footprint</p>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold tracking-tight text-fg font-mono">{activeStage.metrics.memory.value}</span>
              <span className="text-xs text-fg-muted font-mono">{activeStage.metrics.memory.unit}</span>
            </div>
            <p className="mt-1 text-xs text-fg-secondary">{activeStage.metrics.memory.desc}</p>
          </div>

          <div className="rounded-xl border border-hair bg-ink-soft p-4 transition-all duration-200 hover:border-hair-strong hover:shadow-warm-sm">
            <p className="text-[0.6875rem] font-mono tracking-wider uppercase text-fg-muted">Data Payload Size</p>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold tracking-tight text-fg font-mono">{activeStage.metrics.payload.value}</span>
              <span className="text-xs text-fg-muted font-mono">{activeStage.metrics.payload.unit}</span>
            </div>
            <p className="mt-1 text-xs text-fg-secondary">{activeStage.metrics.payload.desc}</p>
          </div>

          <div className="rounded-xl border border-hair bg-ink-soft p-4 transition-all duration-200 hover:border-hair-strong hover:shadow-warm-sm">
            <p className="text-[0.6875rem] font-mono tracking-wider uppercase text-fg-muted">Compute Acceleration</p>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="text-2xl font-bold tracking-tight text-fg font-mono">{activeStage.metrics.compute.value}</span>
              <span className="text-xs text-fg-muted font-mono">{activeStage.metrics.compute.unit}</span>
            </div>
            <p className="mt-1 text-xs text-fg-secondary">{activeStage.metrics.compute.desc}</p>
          </div>
        </div>

        {/* Visual Architectural Node Diagram */}
        <div className="mt-8 rounded-xl border border-hair bg-ink-soft p-5 md:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-hair pb-4">
            <div>
              <p className="text-micro font-mono text-fg-muted">Node Topology // Interactive Inspection</p>
              <h5 className="text-sm font-semibold text-fg">Click any node to inspect data shape & cryptographic guarantee</h5>
            </div>
            <span className="text-xs font-mono text-fg-muted">4 Connected Modules</span>
          </div>

          {/* Node Blocks Row */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeStage.nodes.map((node, nIdx) => {
              const isSelected = nIdx === selectedNodeIndex;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeIndex(nIdx)}
                  className={cn(
                    "relative flex flex-col rounded-xl border p-4 text-left transition-all duration-200 focus:outline-none",
                    isSelected
                      ? "border-accent bg-accent-wash ring-1 ring-accent/30 shadow-warm-sm"
                      : "border-hair bg-ink-raised hover:border-hair-strong hover:bg-accent-wash/30"
                  )}
                >
                  {/* Top indicator tag */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.6875rem] text-fg-muted">{node.step}</span>
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 text-[0.625rem] font-mono",
                        isSelected ? "bg-accent-deep text-[#FBF8F1] font-semibold" : "bg-ink-sunken text-fg-muted"
                      )}
                    >
                      {node.type}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-semibold text-fg">{node.name}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-fg-secondary">
                    {node.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-hair/50 flex items-center justify-between text-[0.6875rem] font-mono text-accent-deep">
                    <span className="truncate">{node.guarantee}</span>
                    <span className="ml-1 text-accent font-bold">›</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Node Inspector Callout Drawer */}
          {selectedNode && (
            <div className="mt-5 rounded-xl border border-hair-strong bg-ink-sunken p-4 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hair pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-accent">●</span>
                  <span className="font-semibold text-fg">{selectedNode.step} {selectedNode.name}</span>
                  <span className="text-fg-muted">// {selectedNode.type}</span>
                </div>
                <span className="rounded bg-accent-soft px-2 py-0.5 text-[0.6875rem] text-accent-deep font-semibold">
                  Guarantee: {selectedNode.guarantee}
                </span>
              </div>

              <div className="mt-3 grid gap-3 md:grid-cols-[1.5fr_1fr]">
                <div>
                  <p className="text-[0.6875rem] uppercase text-fg-muted tracking-wider">Internal Operation</p>
                  <p className="mt-1 font-sans text-xs text-fg-secondary leading-relaxed">
                    {selectedNode.description}
                  </p>
                </div>
                <div>
                  <p className="text-[0.6875rem] uppercase text-fg-muted tracking-wider">Telemetry Signature</p>
                  <div className="mt-1 overflow-x-auto rounded bg-ink-raised p-2 text-[0.6875rem] text-fg-secondary border border-hair">
                    <code>{selectedNode.sampleData}</code>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Technical Contrast: Conventional Cloud vs Shikshak Sahayak On-Device */}
        <div className="mt-8">
          <div className="mb-4">
            <p className="text-micro font-mono text-fg-muted">Architectural Contrast</p>
            <h4 className="font-display text-base font-semibold text-fg md:text-lg">
              Cloud Reliance vs. On-Device Reality
            </h4>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Conventional Cloud Approach Card */}
            <div className="rounded-xl border border-danger/25 bg-danger/[0.04] p-5">
              <div className="flex items-center justify-between border-b border-danger/20 pb-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-mono uppercase text-danger font-semibold">
                    <span className="size-1.5 rounded-full bg-danger" />
                    {activeStage.contrast.conventional.heading}
                  </span>
                  <p className="mt-0.5 text-xs text-fg-muted">
                    {activeStage.contrast.conventional.subheading}
                  </p>
                </div>
                <span className="rounded bg-danger/10 px-2 py-0.5 text-[0.625rem] font-mono text-danger font-semibold">
                  FRAGILE
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {activeStage.contrast.conventional.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-fg-secondary">
                    <span className="mt-1 text-danger font-bold">✕</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Shikshak Sahayak On-Device Card */}
            <div className="rounded-xl border border-accent/30 bg-accent-wash/50 p-5 shadow-warm-sm">
              <div className="flex items-center justify-between border-b border-accent/25 pb-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-mono uppercase text-accent-deep font-semibold">
                    <span className="size-1.5 rounded-full bg-accent" />
                    {activeStage.contrast.onDevice.heading}
                  </span>
                  <p className="mt-0.5 text-xs text-fg-muted">
                    {activeStage.contrast.onDevice.subheading}
                  </p>
                </div>
                <span className="rounded bg-accent-soft px-2 py-0.5 text-[0.625rem] font-mono text-accent-deep font-semibold">
                  AIR-GAPPED
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {activeStage.contrast.onDevice.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-fg">
                    <span className="mt-1 text-accent font-bold">✓</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Technical Specification Footer Table */}
        <div className="mt-8 border-t border-hair pt-6">
          <p className="text-micro font-mono text-fg-muted mb-4">Hardware Specifications & Benchmarks</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeStage.technicalSpecs.map((spec, sIdx) => (
              <div key={sIdx} className="rounded-lg border border-hair bg-ink-soft p-3">
                <p className="text-[0.6875rem] font-mono text-fg-muted">{spec.label}</p>
                <p className="mt-1 text-xs font-semibold text-fg">{spec.value}</p>
                <p className="mt-0.5 text-[0.6875rem] text-fg-secondary">{spec.hint}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
