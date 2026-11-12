"use client";

import React, { useState, useEffect, useId, useMemo } from "react";

// Student simulation records
interface StudentFace {
  id: string;
  rollNo: string;
  name: string;
  seat: string;
  confidence: number;
  status: "PRESENT" | "VERIFIED";
  x: number; // percentage in frame (0-100)
  y: number;
  width: number;
  height: number;
  embeddingVector: number[];
}

const SIMULATED_STUDENTS: StudentFace[] = [
  {
    id: "stu-01",
    rollNo: "04",
    name: "Aarav Patel",
    seat: "Row 1, Seat 2",
    confidence: 0.994,
    status: "PRESENT",
    x: 22,
    y: 38,
    width: 14,
    height: 18,
    embeddingVector: [
      0.412, -0.891, 0.114, -0.053, 0.732, -0.318, 0.904, -0.112,
      0.245, 0.671, -0.428, 0.194, -0.831, 0.512, 0.087, -0.342,
      0.551, -0.198, 0.812, 0.045, -0.634, 0.421, 0.289, -0.765,
      0.103, 0.941, -0.315, 0.482, -0.229, 0.601, -0.814, 0.372
    ],
  },
  {
    id: "stu-02",
    rollNo: "12",
    name: "Diya Sharma",
    seat: "Row 1, Seat 4",
    confidence: 0.988,
    status: "PRESENT",
    x: 64,
    y: 36,
    width: 14,
    height: 18,
    embeddingVector: [
      -0.203, 0.645, -0.812, 0.334, -0.198, 0.887, 0.045, -0.521,
      0.722, -0.411, 0.165, 0.932, -0.084, 0.473, -0.628, 0.319,
      -0.541, 0.298, 0.764, -0.112, 0.843, -0.381, 0.052, 0.697,
      -0.418, 0.129, 0.584, -0.731, 0.295, -0.884, 0.412, -0.076
    ],
  },
  {
    id: "stu-03",
    rollNo: "19",
    name: "Kabir Mehta",
    seat: "Row 2, Seat 1",
    confidence: 0.982,
    status: "PRESENT",
    x: 10,
    y: 52,
    width: 15,
    height: 20,
    embeddingVector: [
      0.551, -0.219, 0.781, -0.402, 0.612, 0.093, -0.734, 0.315,
      -0.188, 0.842, -0.529, 0.247, 0.914, -0.338, 0.461, -0.692,
      0.304, -0.771, 0.128, 0.593, -0.825, 0.411, -0.049, 0.738,
      -0.612, 0.345, -0.208, 0.891, 0.147, -0.519, 0.672, -0.284
    ],
  },
  {
    id: "stu-04",
    rollNo: "27",
    name: "Pooja Vaghela",
    seat: "Row 2, Seat 3",
    confidence: 0.991,
    status: "PRESENT",
    x: 44,
    y: 48,
    width: 15,
    height: 20,
    embeddingVector: [
      -0.718, 0.124, -0.395, 0.811, -0.443, 0.627, -0.18, 0.509,
      0.391, -0.862, 0.204, -0.543, 0.778, -0.119, 0.923, -0.405,
      -0.287, 0.654, -0.719, 0.382, 0.094, -0.831, 0.547, -0.216,
      0.829, -0.301, 0.462, -0.674, 0.183, 0.795, -0.512, 0.349
    ],
  },
  {
    id: "stu-05",
    rollNo: "35",
    name: "Rohan Desai",
    seat: "Row 3, Seat 2",
    confidence: 0.976,
    status: "PRESENT",
    x: 78,
    y: 54,
    width: 15,
    height: 20,
    embeddingVector: [
      0.334, -0.742, 0.59, -0.281, 0.822, -0.155, 0.473, -0.638,
      -0.512, 0.394, -0.871, 0.142, 0.683, -0.429, 0.258, 0.791,
      -0.109, 0.925, -0.364, 0.481, -0.738, 0.217, 0.634, -0.502,
      0.419, -0.681, 0.092, 0.843, -0.327, 0.564, -0.215, 0.738
    ],
  },
];

interface LectureSegment {
  id: string;
  timestamp: string;
  seconds: number;
  speaker: string;
  text: string;
  languages: string[];
  topic: string;
  confidence: number;
}

const LECTURE_TRANSCRIPTS: LectureSegment[] = [
  {
    id: "seg-1",
    timestamp: "04:12",
    seconds: 252,
    speaker: "Teacher (Mrs. Joshi)",
    text: "So class, look at this right triangle on the board. કાટકોણ ત્રિકોણમાં એક ખૂણો હમેશાં ninety degrees નો હોય છે.",
    languages: ["English", "Gujarati"],
    topic: "Right Triangle Basics",
    confidence: 0.985,
  },
  {
    id: "seg-2",
    timestamp: "08:45",
    seconds: 525,
    speaker: "Teacher (Mrs. Joshi)",
    text: "Now remember the core theorem: कर्ण का वर्ग यानी hypotenuse square is equal to base square plus perpendicular square. a² + b² = c².",
    languages: ["Hindi", "English"],
    topic: "Pythagoras Theorem",
    confidence: 0.992,
  },
  {
    id: "seg-3",
    timestamp: "14:20",
    seconds: 860,
    speaker: "Teacher (Mrs. Joshi)",
    text: "Let's take a quick example: if base a is three cm and perpendicular b is four cm, then nine plus sixteen becomes twenty-five. એટલે કે c = five cm.",
    languages: ["English", "Gujarati"],
    topic: "Pythagorean Triplet (3-4-5)",
    confidence: 0.978,
  },
  {
    id: "seg-4",
    timestamp: "21:30",
    seconds: 1290,
    speaker: "Teacher (Mrs. Joshi)",
    text: "Next concept for GSEB and CBSE exams: Converse of Pythagoras. Agar kisi triangle mein a² + b² = c² hold kare, toh kya yeh right triangle hoga? Yes, absolutely.",
    languages: ["Hindi", "English"],
    topic: "Converse Theorem",
    confidence: 0.989,
  },
  {
    id: "seg-5",
    timestamp: "27:10",
    seconds: 1630,
    speaker: "Teacher (Mrs. Joshi)",
    text: "Note down homework from Exercise 6.5. કાલ સુધીમાં બધા પ્રશ્નો સોલ્વ કરીને લાવવાના છે.",
    languages: ["English", "Gujarati"],
    topic: "Exercise 6.5 Homework",
    confidence: 0.994,
  },
];

export function InteractiveConsole() {
  const [activeTab, setActiveTab] = useState<"vision" | "engagement" | "speech">("vision");
  const [isOffline, setIsOffline] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState<StudentFace>(SIMULATED_STUDENTS[0]);
  const [searchTopic, setSearchTopic] = useState("");
  const [selectedSegment, setSelectedSegment] = useState<LectureSegment>(LECTURE_TRANSCRIPTS[1]);
  const [isScanning, setIsScanning] = useState(true);
  const [scanLineY, setScanLineY] = useState(30);
  const [latencyMs, setLatencyMs] = useState(18.4);
  const [frameTick, setFrameTick] = useState(14820);
  const [hoveredStudent, setHoveredStudent] = useState<string | null>(null);

  const filterId = useId();

  // Animation ticker for simulated edge device HUD
  useEffect(() => {
    if (!isScanning) return;
    const interval = setInterval(() => {
      setFrameTick((prev) => prev + 1);
      setScanLineY((prev) => (prev >= 88 ? 12 : prev + 2.5));
      // Subtle natural latency drift around 18ms
      setLatencyMs((17.8 + Math.sin(Date.now() / 1500) * 1.4));
    }, 120);

    return () => clearInterval(interval);
  }, [isScanning]);

  const filteredTranscripts = useMemo(() => {
    if (!searchTopic.trim()) return LECTURE_TRANSCRIPTS;
    const query = searchTopic.toLowerCase();
    return LECTURE_TRANSCRIPTS.filter(
      (item) =>
        item.topic.toLowerCase().includes(query) ||
        item.text.toLowerCase().includes(query) ||
        item.languages.some((l) => l.toLowerCase().includes(query))
    );
  }, [searchTopic]);

  return (
    <div className="relative mx-auto w-full max-w-6xl rounded-2xl border border-hair-strong bg-ink-raised shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* Specular hairline top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-silver-2/30 to-transparent" />

      {/* ------------------------------------------------ Top Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hair px-5 py-4 sm:px-6 bg-ink-sunken/60">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2.5">
              <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${isOffline ? "bg-amber-400" : "bg-emerald-400"} opacity-75`} />
              <span className={`relative inline-flex size-2.5 rounded-full ${isOffline ? "bg-amber-500" : "bg-emerald-500"}`} />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-fg uppercase">
              Shikshak Sahayak Console
            </span>
          </div>
          <span className="hidden sm:inline-block text-xs text-fg-muted font-mono">
            // EDGE-SYS v2.4 · GSEB PILOT
          </span>
        </div>

        {/* Network isolation toggle: Connected vs Offline Local Cache */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-fg-muted hidden md:inline-block">
            Network State:
          </span>
          <div className="inline-flex rounded-lg border border-hair bg-ink-soft p-0.5">
            <button
              type="button"
              onClick={() => setIsOffline(true)}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-mono transition-all ${
                isOffline
                  ? "bg-amber-500/15 text-amber-200 border border-amber-500/30 shadow-sm"
                  : "text-fg-muted hover:text-fg"
              }`}
              title="Attendance & features run completely offline on local phone cache"
            >
              <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="1" y1="1" x2="23" y2="23" />
                <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
                <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
                <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
                <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                <line x1="12" y1="20" x2="12.01" y2="20" />
              </svg>
              <span>Offline Local Cache</span>
            </button>
            <button
              type="button"
              onClick={() => setIsOffline(false)}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-mono transition-all ${
                !isOffline
                  ? "bg-emerald-500/15 text-emerald-200 border border-emerald-500/30 shadow-sm"
                  : "text-fg-muted hover:text-fg"
              }`}
              title="One-way encrypted batched delta sync ready"
            >
              <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                <line x1="12" y1="20" x2="12.01" y2="20" />
              </svg>
              <span>Cloud Delta Sync</span>
            </button>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------ Sub-Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-hair bg-ink/40 text-[11px] font-mono">
        <div className="border-r border-hair px-4 py-2.5">
          <span className="text-fg-muted block text-[10px] uppercase tracking-wider">Compute Target</span>
          <span className="text-fg font-medium truncate block">Arm Cortex-A55 @ 2.0GHz</span>
        </div>
        <div className="border-r border-hair px-4 py-2.5">
          <span className="text-fg-muted block text-[10px] uppercase tracking-wider">Inference Speed</span>
          <span className="text-silver-2 font-medium flex items-center gap-1.5">
            <span>{latencyMs.toFixed(1)} ms</span>
            <span className="text-emerald-400 text-[10px]">● ON-DEVICE</span>
          </span>
        </div>
        <div className="border-r border-hair px-4 py-2.5">
          <span className="text-fg-muted block text-[10px] uppercase tracking-wider">Storage Footprint</span>
          <span className="text-fg font-medium">38.4 MB (Quantized INT8)</span>
        </div>
        <div className="px-4 py-2.5">
          <span className="text-fg-muted block text-[10px] uppercase tracking-wider">Network Transmit</span>
          <span className={isOffline ? "text-amber-300 font-medium" : "text-emerald-300 font-medium"}>
            {isOffline ? "0 KB (Complete Air-Gap)" : "4.2 KB (Encrypted Vectors)"}
          </span>
        </div>
      </div>

      {/* ------------------------------------------------ Interactive View Tabs */}
      <div className="flex border-b border-hair bg-ink-raised/80 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => setActiveTab("vision")}
          className={`flex items-center gap-2 border-b-2 py-3.5 px-3 text-xs sm:text-sm font-medium transition-colors ${
            activeTab === "vision"
              ? "border-silver-1 text-fg"
              : "border-transparent text-fg-muted hover:text-fg"
          }`}
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
          <span>Camera HUD & Vector Embeddings</span>
          <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-mono text-silver-2">
            Live
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("engagement")}
          className={`flex items-center gap-2 border-b-2 py-3.5 px-3 text-xs sm:text-sm font-medium transition-colors ${
            activeTab === "engagement"
              ? "border-silver-1 text-fg"
              : "border-transparent text-fg-muted hover:text-fg"
          }`}
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          <span>Classroom Attention Wave</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("speech")}
          className={`flex items-center gap-2 border-b-2 py-3.5 px-3 text-xs sm:text-sm font-medium transition-colors ${
            activeTab === "speech"
              ? "border-silver-1 text-fg"
              : "border-transparent text-fg-muted hover:text-fg"
          }`}
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="22" />
          </svg>
          <span>Trilingual Lecture Search</span>
        </button>
      </div>

      {/* ------------------------------------------------ View Content */}
      <div className="p-4 sm:p-6 lg:p-8 bg-ink">
        {/* TAB 1: Camera HUD & Vector Embeddings */}
        {activeTab === "vision" && (
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            {/* Left: Interactive Simulated Camera Stream */}
            <div className="relative flex flex-col rounded-xl border border-hair-strong bg-ink-sunken overflow-hidden">
              {/* Camera Header Status Overlay */}
              <div className="flex items-center justify-between border-b border-hair/60 bg-ink-sunken/80 px-3.5 py-2 text-[11px] font-mono text-fg-muted">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-fg font-medium">CAM 01 · FRONT CLASSROOM WIDE</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>FRM #{frameTick}</span>
                  <button
                    type="button"
                    onClick={() => setIsScanning(!isScanning)}
                    className="hover:text-fg transition-colors uppercase text-[10px] underline decoration-hair"
                  >
                    {isScanning ? "Pause Reticle" : "Resume"}
                  </button>
                </div>
              </div>

              {/* Viewport frame simulating classroom & student detections */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-b from-[#0a0c10] to-[#040507] select-none">
                {/* Simulated classroom ambient scene (chalkboard, window light, perspective desks) */}
                <svg className="absolute inset-0 size-full opacity-35" viewBox="0 0 800 500" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id={`window-light-${filterId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
                      <stop offset="60%" stopColor="#8d94a0" stopOpacity="0.05" />
                      <stop offset="100%" stopColor="#050506" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Window light angle from top-left */}
                  <polygon points="0,0 260,0 180,500 0,500" fill={`url(#window-light-${filterId})`} />

                  {/* Classroom Blackboard at front */}
                  <rect x="220" y="40" width="360" height="130" rx="4" fill="#0d1117" stroke="#21262d" strokeWidth="2" />
                  {/* Chalkboard equations */}
                  <text x="240" y="80" fill="#a5b4fc" fontSize="13" fontFamily="monospace" opacity="0.6">
                    Pythagoras: a² + b² = c²
                  </text>
                  <text x="240" y="105" fill="#e2e8f0" fontSize="12" fontFamily="monospace" opacity="0.5">
                    ΔABC: ∠B = 90°  ⇒  AC² = AB² + BC²
                  </text>
                  <text x="240" y="130" fill="#94a3b8" fontSize="11" fontFamily="monospace" opacity="0.4">
                    GSEB Math Ch.6 · Triangle Geometry
                  </text>

                  {/* Perspective classroom desk rows */}
                  <line x1="50" y1="280" x2="750" y2="280" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="1" />
                  <line x1="20" y1="360" x2="780" y2="360" stroke="#ffffff" strokeOpacity="0.09" strokeWidth="1.5" />
                  <line x1="0" y1="450" x2="800" y2="450" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="2" />

                  {/* Grid perspective guidelines */}
                  <line x1="120" y1="200" x2="0" y2="500" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="3 3" />
                  <line x1="680" y1="200" x2="800" y2="500" stroke="#ffffff" strokeOpacity="0.05" strokeDasharray="3 3" />
                </svg>

                {/* Animated laser scanline */}
                {isScanning && (
                  <div
                    className="pointer-events-none absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70 transition-all duration-100 ease-linear shadow-[0_0_8px_rgba(34,211,238,0.8)]"
                    style={{ top: `${scanLineY}%` }}
                  />
                )}

                {/* Interactive student detection bounding boxes */}
                {SIMULATED_STUDENTS.map((student) => {
                  const isSelected = selectedStudent.id === student.id;
                  const isHovered = hoveredStudent === student.id;

                  return (
                    <div
                      key={student.id}
                      onClick={() => setSelectedStudent(student)}
                      onMouseEnter={() => setHoveredStudent(student.id)}
                      onMouseLeave={() => setHoveredStudent(null)}
                      className={`group absolute cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? "z-30 scale-105"
                          : "z-20 hover:scale-102"
                      }`}
                      style={{
                        left: `${student.x}%`,
                        top: `${student.y}%`,
                        width: `${student.width}%`,
                        height: `${student.height}%`,
                      }}
                    >
                      {/* Bounding box reticle */}
                      <div
                        className={`size-full rounded-sm border-2 transition-all ${
                          isSelected
                            ? "border-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.5)] bg-cyan-400/10"
                            : isHovered
                            ? "border-silver-2 bg-white/5"
                            : "border-white/40 bg-black/20"
                        }`}
                      >
                        {/* Target corner reticles */}
                        <div className="absolute -top-1 -left-1 size-2 border-t-2 border-l-2 border-silver-1" />
                        <div className="absolute -top-1 -right-1 size-2 border-t-2 border-r-2 border-silver-1" />
                        <div className="absolute -bottom-1 -left-1 size-2 border-b-2 border-l-2 border-silver-1" />
                        <div className="absolute -bottom-1 -right-1 size-2 border-b-2 border-r-2 border-silver-1" />

                        {/* Student silhouette placeholder inside the bounding box */}
                        <div className="size-full flex flex-col items-center justify-center p-1 opacity-70">
                          <svg className="size-2/3 text-silver-3" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                          </svg>
                        </div>
                      </div>

                      {/* Floating tag label */}
                      <div
                        className={`absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider transition-colors ${
                          isSelected
                            ? "bg-cyan-500 text-ink font-semibold"
                            : "bg-ink-raised/95 text-fg-secondary border border-hair"
                        }`}
                      >
                        #{student.rollNo} {student.name.split(" ")[0]} · {(student.confidence * 100).toFixed(0)}%
                      </div>
                    </div>
                  );
                })}

                {/* Viewport bottom HUD metadata */}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink via-ink/80 to-transparent p-3 text-[10px] font-mono text-fg-muted">
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400">● 5/5 TRACKED</span>
                    <span>BACKLIT COMPENSATED</span>
                    <span className="hidden sm:inline">RAW BUFFER OVERWRITTEN</span>
                  </div>
                  <div className="text-right">
                    <span>SECTOR: BANASKANTHA 08-B</span>
                  </div>
                </div>
              </div>

              {/* Under-camera hint */}
              <div className="p-3 bg-ink-raised border-t border-hair text-xs text-fg-muted flex items-center justify-between">
                <span>Click any student in the frame to inspect live 512-dim embedding telemetry.</span>
                <span className="font-mono text-[11px] text-silver-3">COSINE MATCH &gt; 0.820</span>
              </div>
            </div>

            {/* Right: Live Embedding Vector & Biometric Privacy Engine */}
            <div className="flex flex-col rounded-xl border border-hair-strong bg-ink-raised p-5">
              <div className="flex items-start justify-between border-b border-hair pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                      Vector Inspection
                    </span>
                    <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-mono font-medium text-emerald-400 border border-emerald-500/20">
                      MATCH CONFIRMED
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-fg mt-1">
                    {selectedStudent.name}
                  </h4>
                  <p className="text-xs text-fg-muted font-mono">
                    Roll #{selectedStudent.rollNo} · {selectedStudent.seat}
                  </p>
                </div>
                <div className="text-right font-mono">
                  <span className="text-[10px] text-fg-muted uppercase block">Similarity</span>
                  <span className="text-xl font-bold text-silver-1">
                    {(selectedStudent.confidence * 100).toFixed(1)}%
                  </span>
                </div>
              </div>

              {/* 512-dimensional vector readout */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-fg-muted">512-FLOAT EMBEDDING STREAM</span>
                  <span className="text-silver-3 text-[11px]">NORM L2 = 1.000</span>
                </div>
                {/* Numeric readout matrix */}
                <div className="grid grid-cols-4 gap-1.5 rounded-lg border border-hair bg-ink-sunken p-3 font-mono text-[10px] text-silver-2 max-h-48 overflow-y-auto">
                  {selectedStudent.embeddingVector.map((val, idx) => (
                    <div
                      key={idx}
                      className={`px-1.5 py-1 rounded border transition-colors ${
                        val > 0
                          ? "border-cyan-500/20 bg-cyan-500/5 text-cyan-200"
                          : "border-hair bg-white/[0.02] text-fg-muted"
                      }`}
                    >
                      <span className="text-[9px] text-fg-muted/60 block">d{idx.toString().padStart(2, "0")}</span>
                      <span>{val > 0 ? `+${val.toFixed(3)}` : val.toFixed(3)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cryptographic Privacy Proof */}
              <div className="mt-5 rounded-lg border border-hair-strong bg-ink-soft p-3.5">
                <div className="flex items-center gap-2">
                  <svg className="size-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span className="text-xs font-semibold text-fg">Privacy Guarantee: Zero Photos Stored</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-fg-muted">
                  The raw camera frame is held in transient RAM for 18ms, converted to this irreversible 512-float coordinate, and immediately purged from memory. Faces cannot be reconstructed from embeddings.
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-hair pt-2.5 font-mono text-[10px] text-fg-muted">
                  <span>STORAGE: LOCAL SQLITE</span>
                  <span>ENCRYPTION: AES-256 GCM</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Classroom Attention Wave & Room Status */}
        {activeTab === "engagement" && (
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            {/* Left: 15-Minute Engagement Waveform */}
            <div className="flex flex-col rounded-xl border border-hair-strong bg-ink-raised p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                    Aggregate Room Signal · Period 2
                  </span>
                  <h4 className="text-base font-semibold text-fg mt-0.5">
                    Class 9-A Mathematics (42 Students Present)
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex size-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-xs text-emerald-400 font-medium">Attention: 84% (High)</span>
                </div>
              </div>

              {/* Dynamic SVG Waveform Chart */}
              <div className="relative mt-4 h-56 w-full rounded-lg border border-hair bg-ink-sunken p-3 overflow-hidden">
                <svg className="size-full" viewBox="0 0 600 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id={`wave-grad-${filterId}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal grid lines */}
                  <line x1="0" y1="50" x2="600" y2="50" stroke="#ffffff" strokeOpacity="0.06" strokeDasharray="4 4" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="#ffffff" strokeOpacity="0.06" strokeDasharray="4 4" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="#ffffff" strokeOpacity="0.06" strokeDasharray="4 4" />

                  {/* Shaded Area under waveform */}
                  <path
                    d="M 0,140 Q 60,150 120,110 T 240,60 T 360,95 T 480,45 T 600,65 L 600,200 L 0,200 Z"
                    fill={`url(#wave-grad-${filterId})`}
                  />

                  {/* Trend line */}
                  <path
                    d="M 0,140 Q 60,150 120,110 T 240,60 T 360,95 T 480,45 T 600,65"
                    fill="none"
                    stroke="#dde1e7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* Key Moment Markers */}
                  {/* Marker 1: Attendance scan complete */}
                  <circle cx="120" cy="110" r="4" fill="#60a5fa" />
                  {/* Marker 2: Teacher draws proof on board */}
                  <circle cx="240" cy="60" r="4" fill="#34d399" />
                  {/* Marker 3: Attention dip during algebra expansion */}
                  <circle cx="360" cy="95" r="4" fill="#fbbf24" />
                  {/* Marker 4: Interactive Q&A surge */}
                  <circle cx="480" cy="45" r="5" fill="#38bdf8" />
                </svg>

                {/* Timeline Annotation Labels */}
                <div className="absolute inset-x-3 bottom-2 flex justify-between font-mono text-[10px] text-fg-muted">
                  <span>09:00 (Roll Call)</span>
                  <span>09:10 (Theorem Intro)</span>
                  <span>09:20 (Chalk Proof)</span>
                  <span>09:30 (Current)</span>
                </div>
              </div>

              {/* Event Logs */}
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <div className="rounded-lg border border-hair bg-ink-soft p-3">
                  <span className="font-mono text-[10px] text-cyan-400 block uppercase">09:08 · Speed Marker</span>
                  <p className="mt-1 text-xs text-fg-secondary">
                    42/42 students marked present in 18.2 seconds without roll call distraction.
                  </p>
                </div>
                <div className="rounded-lg border border-hair bg-ink-soft p-3">
                  <span className="font-mono text-[10px] text-emerald-400 block uppercase">09:22 · Room Dynamic</span>
                  <p className="mt-1 text-xs text-fg-secondary">
                    Visual geometry proof provoked high eye-contact alignment across back rows.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Pedagogical Principle & Ethics */}
            <div className="flex flex-col justify-between rounded-xl border border-hair-strong bg-ink-raised p-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-silver-1" />
                  <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                    Pedagogical Guardrail
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-fg mt-2">
                  Reading the room without watching people.
                </h4>
                <p className="mt-3 text-xs leading-relaxed text-fg-secondary">
                  Attention is not a label attached to an individual child. We refuse to generate student-level behavioral rankings or surveillance scorecards.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-fg-muted">
                  Instead, the system calculates a single, aggregate classroom pulse. It tells the teacher whether the room has drifted so they can change their rhythm in real-time.
                </p>
              </div>

              <div className="mt-6 rounded-lg border border-hair bg-ink-sunken p-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-hair pb-2 text-fg-muted">
                  <span>INDIVIDUAL SCORECARDS</span>
                  <span className="text-red-400 font-bold">DISABLED BY POLICY</span>
                </div>
                <div className="flex items-center justify-between border-b border-hair py-2 text-fg-muted">
                  <span>AGGREGATE SIGNAL</span>
                  <span className="text-emerald-400 font-bold">REALTIME TEACHER ONLY</span>
                </div>
                <div className="flex items-center justify-between pt-2 text-fg-muted">
                  <span>DATA DISCARD WINDOW</span>
                  <span className="text-silver-2 font-bold">&lt; 30 SECONDS</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Trilingual Lecture Search Simulator */}
        {activeTab === "speech" && (
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            {/* Left: Interactive Lecture Transcript Browser */}
            <div className="flex flex-col rounded-xl border border-hair-strong bg-ink-raised p-5">
              <div className="border-b border-hair pb-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                    Trilingual Audio Engine · Gujarati + Hindi + English
                  </span>
                  <span className="font-mono text-[10px] text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-400/20">
                    CODE-SWITCHING READY
                  </span>
                </div>

                {/* Search Bar */}
                <div className="mt-3 relative">
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-fg-muted"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    type="text"
                    value={searchTopic}
                    onChange={(e) => setSearchTopic(e.target.value)}
                    placeholder="Search lecture by concept: 'Pythagoras', 'ત્રિકોણ', 'Hypotenuse'..."
                    className="w-full rounded-lg border border-hair bg-ink-sunken py-2 pl-9 pr-20 text-xs text-fg placeholder:text-fg-placeholder focus:border-silver-2 focus:outline-none"
                  />
                  {searchTopic && (
                    <button
                      type="button"
                      onClick={() => setSearchTopic("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-fg-muted hover:text-fg"
                    >
                      CLEAR
                    </button>
                  )}
                </div>

                {/* Quick Topic Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["Pythagoras", "Right Triangle", "Exercise 6.5", "GSEB", "Converse"].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSearchTopic(tag === searchTopic ? "" : tag)}
                      className={`rounded-md px-2 py-1 text-[11px] font-mono transition-colors ${
                        searchTopic === tag
                          ? "bg-silver-1 text-ink font-semibold"
                          : "border border-hair bg-ink-soft text-fg-secondary hover:border-silver-3"
                      }`}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transcript list */}
              <div className="mt-4 space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                {filteredTranscripts.length === 0 ? (
                  <div className="py-8 text-center text-xs text-fg-muted">
                    No transcript segments matching &ldquo;{searchTopic}&rdquo;.
                  </div>
                ) : (
                  filteredTranscripts.map((segment) => {
                    const isSelected = selectedSegment.id === segment.id;
                    return (
                      <div
                        key={segment.id}
                        onClick={() => setSelectedSegment(segment)}
                        className={`cursor-pointer rounded-lg border p-3.5 transition-all ${
                          isSelected
                            ? "border-silver-2 bg-ink-soft shadow-md"
                            : "border-hair bg-ink-sunken hover:border-hair-strong hover:bg-white/[0.015]"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-fg-muted mb-1.5">
                          <span className="font-semibold text-silver-2">{segment.topic}</span>
                          <span className="rounded bg-white/5 px-1.5 py-0.5 text-silver-3">
                            {segment.timestamp}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-fg-secondary">
                          &ldquo;{segment.text}&rdquo;
                        </p>
                        <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-fg-muted">
                          <div className="flex gap-1.5">
                            {segment.languages.map((lang) => (
                              <span key={lang} className="text-silver-3">
                                • {lang}
                              </span>
                            ))}
                          </div>
                          <span>Match: {(segment.confidence * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right: Audio Waveform & Trilingual Model Specs */}
            <div className="flex flex-col justify-between rounded-xl border border-hair-strong bg-ink-raised p-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                  Active Audio Segment
                </span>
                <h4 className="text-base font-semibold text-fg mt-1">
                  {selectedSegment.topic} ({selectedSegment.timestamp})
                </h4>

                {/* Simulated Audio Waveform display */}
                <div className="mt-4 rounded-lg border border-hair bg-ink-sunken p-4">
                  <div className="flex items-center justify-between text-[10px] font-mono text-fg-muted mb-2">
                    <span>AUDIO FREQ SPECTRUM</span>
                    <span>16kHz MONO ON-DEVICE</span>
                  </div>
                  <div className="flex items-end justify-between gap-1 h-16">
                    {[
                      28, 45, 62, 85, 40, 75, 92, 60, 30, 48, 70, 88, 55, 35, 78, 95, 64, 42,
                      82, 90, 58, 38, 72, 86, 50, 68, 84, 98, 76, 54, 32, 65, 80, 44, 25
                    ].map((height, i) => (
                      <div
                        key={i}
                        className="w-full rounded-t bg-gradient-to-t from-silver-4 to-silver-1 opacity-80"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex justify-between border-b border-hair py-1.5 font-mono text-fg-muted">
                    <span>Speech Engine</span>
                    <span className="text-fg font-medium">Conformer-CTC Quantized</span>
                  </div>
                  <div className="flex justify-between border-b border-hair py-1.5 font-mono text-fg-muted">
                    <span>Indian Languages</span>
                    <span className="text-fg font-medium">Hindi, Gujarati, Hinglish</span>
                  </div>
                  <div className="flex justify-between border-b border-hair py-1.5 font-mono text-fg-muted">
                    <span>Topic Search Speed</span>
                    <span className="text-emerald-400 font-medium">Instant (&lt; 5ms local BM25)</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-hair-strong bg-ink-soft p-3.5 text-xs text-fg-muted">
                <span className="font-semibold text-fg block mb-1">
                  Why trilingual recognition matters:
                </span>
                Indian teachers naturally transition between English technical terms and vernacular Gujarati/Hindi explanations. Our pipeline indexes mixed-lingual speech without requiring language pre-selection.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ------------------------------------------------ Console Footer Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hair bg-ink-sunken/80 px-5 py-3 text-[11px] font-mono text-fg-muted">
        <div className="flex items-center gap-4">
          <span>PILOT: 50 SCHOOLS IN GUJARAT</span>
          <span className="hidden md:inline">HARDWARE: EXISTING CLASSROOM CAMERAS</span>
        </div>
        <div className="flex items-center gap-2">
          <span>RUNS OFFLINE:</span>
          <span className="text-emerald-400 font-semibold">YES — 100% LOCAL COMPUTE</span>
        </div>
      </div>
    </div>
  );
}
