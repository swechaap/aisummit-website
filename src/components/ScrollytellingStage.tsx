"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
} from "framer-motion";
import {
  CORE_THEMES,
  CORE_TRACKS,
  SPEAKERS,
  ANNOUNCEMENTS,
  PARTNER_GROUPS,
} from "@/data/summit-data";
import { RichThemeSvgA } from "@/components/RichThemeSvgsA";
import { RichThemeSvgB } from "@/components/RichThemeSvgsB";

const CHAPTERS = [
  { id: "prologue", label: "01 · Horizon", at: 0.02 },
  { id: "exploded", label: "02 · Open Layers", at: 0.16 },
  { id: "themes", label: "03 · 10 Themes", at: 0.32 },
  { id: "tracks", label: "04 · 4 Tracks", at: 0.69 },
  { id: "journey", label: "05 · Road to Vizag", at: 0.82 },
  { id: "join", label: "06 · Participate", at: 0.94 },
];

const OPEN_LAYERS = [
  { label: "Open Training Code", desc: "Reproducible pipelines under OSI-approved licenses.", fill: "#FFD400" },
  { label: "Open Datasets", desc: "Consented, documented, and attributed community knowledge.", fill: "#FFFFFF" },
  { label: "Open Architecture", desc: "Transparent design choices, benchmarks, and methodology.", fill: "#F1EDE2" },
  { label: "Open Model Weights", desc: "Freely inspectable and modifiable weights for local use.", fill: "#D91E18", lightText: true },
];

const TIMELINE_STEPS = [
  { step: "01", title: "Regional Outreach", desc: "Campus and community talks in Vizag." },
  { step: "02", title: "RTIH Hackathon", desc: "Collaborative open AI build challenge." },
  { step: "03", title: "Open CFP", desc: "Proposals for talks, workshops & stalls." },
  { step: "04", title: "Networking Dinner", desc: "Gathering for partners & speakers." },
  { step: "05", title: "Main Summit", desc: "Visakhapatnam · February 19–20." },
];

export function ScrollytellingStage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [chapter, setChapter] = useState(0);
  const [themeIdx, setThemeIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);

  // 2.5D pointer-tilt values (like thewatch.60fps.fr inspection feel)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 24 });
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), { stiffness: 180, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.0005 });

  useMotionValueEvent(smooth, "change", (p) => {
    if (p < 0.12) setChapter(0);
    else if (p < 0.24) setChapter(1);
    else if (p < 0.64) setChapter(2);
    else if (p < 0.78) setChapter(3);
    else if (p < 0.88) setChapter(4);
    else setChapter(5);

    if (p >= 0.24 && p < 0.64) {
      const idx = Math.min(9, Math.max(0, Math.floor(((p - 0.24) / 0.4) * 10)));
      setThemeIdx(idx);
    }
    if (p >= 0.64 && p < 0.78) {
      const tIdx = Math.min(3, Math.max(0, Math.floor(((p - 0.64) / 0.14) * 4)));
      setTrackIdx(tIdx);
    }
  });

  // Exploded-view layer separation (Chapter 1: 0.12 -> 0.24)
  const explodeSpread = useTransform(smooth, [0.11, 0.17, 0.23, 0.25], [0, 1, 1, 0]);
  const orbitalRot1 = useTransform(smooth, [0.62, 0.8], [0, 160]);
  const orbitalRot2 = useTransform(smooth, [0.62, 0.8], [0, -120]);
  const trajectoryLength = useTransform(smooth, [0.78, 0.87], [0, 1]);
  const sunLift = useTransform(smooth, [0, 0.14], [0, -56]);

  const jumpTo = (ratio: number) => {
    const el = containerRef.current;
    if (!el) return;
    const targetY = el.offsetTop + ratio * (el.scrollHeight - window.innerHeight);
    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const activeTheme = CORE_THEMES[themeIdx];
  const activeTrack = CORE_TRACKS[trackIdx];

  return (
    <div ref={containerRef} className="relative w-full h-[900vh] bg-paper">
      {/* Single Sticky 100vh Viewport — Zero Section Dividers */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          pointerX.set(0);
          pointerY.set(0);
        }}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center"
      >
        {/* Ambient Continuous Background Horizon (Subtle, Seamless) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <motion.div
            style={{ y: sunLift }}
            animate={{ opacity: chapter === 0 ? 0.9 : 0.2 }}
            transition={{ duration: 0.6 }}
            className="absolute right-[8%] top-[16%] w-36 h-36 sm:w-52 sm:h-52 rounded-full bg-yellow border-[1.5px] border-ink"
          />
          <motion.svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="absolute inset-x-[-60px] bottom-0 w-[calc(100%+120px)] h-28 sm:h-36"
            animate={{ x: [0, -28, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M0,90 C220,25 440,125 720,72 C1000,20 1220,115 1440,68 L1440,160 L0,160 Z"
              fill="#F1EDE2"
              stroke="#0D0D0D"
              strokeWidth="1.4"
            />
            <path
              d="M0,122 Q180,96 360,122 T720,122 T1080,122 T1440,122"
              fill="none"
              stroke="#D91E18"
              strokeWidth="1.5"
            />
          </motion.svg>
        </div>

        {/* Right-Edge Minimal Chapter Scrubber */}
        <nav
          aria-label="Scroll Chapters"
          className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
        >
          {CHAPTERS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => jumpTo(c.at)}
              className={`font-mono text-[11px] transition-all cursor-pointer ${
                chapter === idx
                  ? "text-red font-bold translate-x-0"
                  : "text-graphite/60 hover:text-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </nav>

        {/* Active Stage Content (Seamless AnimatePresence Crossfades) */}
        <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:pr-32">
          <AnimatePresence mode="wait">
            {/* CHAPTER 0: PROLOGUE */}
            {chapter === 0 && (
              <motion.div
                key="ch-0"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-3xl"
              >
                <p className="font-mono text-xs sm:text-sm text-red font-semibold mb-3">
                  Visakhapatnam · February 19–20
                </p>
                <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ink leading-[1.03] mb-5">
                  Open Source AI Summit
                </h1>
                <p className="text-base sm:text-xl text-graphite leading-relaxed mb-8">
                  Towards People-Centered AI — scroll to explore open layers, living community
                  themes, tracks, and the road to Visakhapatnam.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href="/register" className="btn-red text-sm">
                    Register
                  </Link>
                  <Link href="/cfp" className="btn-outline text-sm">
                    Submit proposal
                  </Link>
                </div>
              </motion.div>
            )}

            {/* CHAPTER 1: EXPLODED 4 OPEN LAYERS */}
            {chapter === 1 && (
              <motion.div
                key="ch-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs text-red font-semibold mb-2">
                    02 · Fully Open Source
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-tight mb-4">
                    Four layers, exploded open.
                  </h2>
                  <p className="text-sm sm:text-base text-graphite leading-relaxed">
                    True openness requires inspectable training code, documented datasets,
                    transparent architecture, and modifiable model weights.
                  </p>
                </div>

                {/* 2.5D Exploded Perspective Stack */}
                <motion.div
                  style={{
                    perspective: 1200,
                    rotateX: tiltX,
                    rotateY: tiltY,
                  }}
                  className="lg:col-span-7 flex flex-col gap-3"
                >
                  {OPEN_LAYERS.map((layer, i) => (
                    <motion.div
                      key={layer.label}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        x: i * 10,
                        scale: explodeSpread.get() > 0.2 ? 1 : 0.96,
                      }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      className="flex items-center gap-4 border-b border-ink pb-3"
                    >
                      <span
                        className="w-8 h-8 shrink-0 border border-ink flex items-center justify-center font-mono text-xs font-bold"
                        style={{
                          backgroundColor: layer.fill,
                          color: layer.lightText ? "#FFFFFF" : "#0D0D0D",
                        }}
                      >
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                          {layer.label}
                        </h3>
                        <p className="text-xs sm:text-sm text-graphite">{layer.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {/* CHAPTER 2: 10 CORE THEMES CONTINUOUS MORPH */}
            {chapter === 2 && (
              <motion.div
                key="ch-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTheme.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-5 space-y-3">
                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="text-red font-bold">
                          Theme {activeTheme.number} / 10
                        </span>
                        <span className="text-graphite">{activeTheme.landmark}</span>
                      </div>
                      <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
                        {activeTheme.title}
                      </h2>
                      <p className="text-sm sm:text-base text-graphite leading-relaxed">
                        {activeTheme.shortDesc}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {CORE_THEMES.map((t, i) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => jumpTo(0.24 + (i / 10) * 0.4 + 0.01)}
                            className={`font-mono text-[11px] px-2 py-0.5 cursor-pointer transition-colors ${
                              i === themeIdx
                                ? "bg-yellow text-ink font-bold border border-ink"
                                : "text-graphite hover:text-ink"
                            }`}
                          >
                            {t.number}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 2.5D Interactive SVG Stage */}
                    <motion.div
                      style={{
                        perspective: 1200,
                        rotateX: tiltX,
                        rotateY: tiltY,
                      }}
                      className="lg:col-span-7"
                    >
                      {themeIdx < 5 ? (
                        <RichThemeSvgA themeId={activeTheme.id} />
                      ) : (
                        <RichThemeSvgB themeId={activeTheme.id} />
                      )}
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}

            {/* CHAPTER 3: 4 ORBITAL TRACK RINGS */}
            {chapter === 3 && (
              <motion.div
                key="ch-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-6 flex items-center justify-center">
                  <svg viewBox="0 0 320 320" className="w-64 sm:w-80 h-auto" aria-hidden="true">
                    <motion.circle
                      cx="160"
                      cy="160"
                      r="138"
                      fill="none"
                      stroke={trackIdx === 0 ? "#D91E18" : "#0D0D0D"}
                      strokeWidth={trackIdx === 0 ? 3 : 1.3}
                      strokeDasharray="16 8"
                      style={{ rotate: orbitalRot1, transformOrigin: "160px 160px" }}
                    />
                    <motion.circle
                      cx="160"
                      cy="160"
                      r="106"
                      fill="none"
                      stroke={trackIdx === 1 ? "#D91E18" : "#0D0D0D"}
                      strokeWidth={trackIdx === 1 ? 3 : 1.3}
                      strokeDasharray="10 6"
                      style={{ rotate: orbitalRot2, transformOrigin: "160px 160px" }}
                    />
                    <motion.circle
                      cx="160"
                      cy="160"
                      r="74"
                      fill="none"
                      stroke={trackIdx === 2 ? "#D91E18" : "#0D0D0D"}
                      strokeWidth={trackIdx === 2 ? 3 : 1.3}
                      strokeDasharray="8 5"
                      style={{ rotate: orbitalRot1, transformOrigin: "160px 160px" }}
                    />
                    <circle
                      cx="160"
                      cy="160"
                      r="42"
                      fill="#FFD400"
                      stroke={trackIdx === 3 ? "#D91E18" : "#0D0D0D"}
                      strokeWidth={trackIdx === 3 ? 3 : 1.5}
                    />
                    <text
                      x="160"
                      y="165"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#0D0D0D"
                    >
                      {activeTrack.number}
                    </text>
                  </svg>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <p className="font-mono text-xs text-red font-semibold">
                    04 · Core Talk Track {activeTrack.number}
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink">
                    {activeTrack.title}
                  </h2>
                  <p className="text-sm sm:text-base text-graphite leading-relaxed">
                    {activeTrack.summary}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {CORE_TRACKS.map((tr, i) => (
                      <button
                        key={tr.id}
                        type="button"
                        onClick={() => jumpTo(0.64 + (i / 4) * 0.14 + 0.01)}
                        className={`font-mono text-xs pb-1 cursor-pointer ${
                          i === trackIdx
                            ? "text-ink font-bold border-b-2 border-red"
                            : "text-graphite hover:text-ink"
                        }`}
                      >
                        {tr.number} {tr.title.replace("AI in ", "")}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* CHAPTER 4: ROAD TO VIZAG TRAJECTORY */}
            {chapter === 4 && (
              <motion.div
                key="ch-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div>
                  <p className="font-mono text-xs text-red font-semibold mb-1">
                    05 · Summit Journey
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink">
                    Road to Visakhapatnam (Feb 19–20)
                  </h2>
                </div>

                <svg viewBox="0 0 960 64" className="w-full h-12" aria-hidden="true">
                  <path
                    d="M16,44 Q240,8 480,36 T944,24"
                    fill="none"
                    stroke="#D6D0C2"
                    strokeWidth="2"
                  />
                  <motion.path
                    d="M16,44 Q240,8 480,36 T944,24"
                    fill="none"
                    stroke="#D91E18"
                    strokeWidth="3"
                    style={{ pathLength: trajectoryLength }}
                  />
                </svg>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
                  {TIMELINE_STEPS.map((st) => (
                    <div key={st.step}>
                      <span className="font-mono text-xs font-bold text-red">{st.step}</span>
                      <h3 className="font-display font-bold text-base sm:text-lg text-ink mt-1">
                        {st.title}
                      </h3>
                      <p className="text-xs text-graphite mt-1">{st.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* CHAPTER 5: HUMAN VOICES & ACTION PORTALS */}
            {chapter === 5 && (
              <motion.div
                key="ch-5"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <p className="font-mono text-xs text-red font-semibold mb-2">
                      Featured Voices
                    </p>
                    <div className="space-y-2">
                      {SPEAKERS.slice(0, 3).map((sp) => (
                        <div key={sp.id} className="text-sm">
                          <span className="font-display font-bold text-ink">{sp.name}</span>{" "}
                          <span className="text-graphite">— {sp.talkTitle}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-red font-semibold mb-2">
                      Latest Updates
                    </p>
                    <div className="space-y-2">
                      {ANNOUNCEMENTS.slice(0, 2).map((ann) => (
                        <Link
                          key={ann.slug}
                          href={`/announcements/${ann.slug}`}
                          className="block text-sm font-medium text-ink hover:underline"
                        >
                          {ann.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-xs text-graphite mb-2">
                    Collaborators:{" "}
                    {PARTNER_GROUPS.flatMap((g) => g.items.map((i) => i.name))
                      .slice(0, 8)
                      .join(" · ")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link href="/register" className="btn-red text-sm">
                    Register for Vizag
                  </Link>
                  <Link href="/cfp" className="btn-outline text-sm">
                    Submit Proposal
                  </Link>
                  <Link href="/get-involved/organizations" className="btn-outline text-sm">
                    For Organizations
                  </Link>
                  <Link href="/get-involved" className="text-sm font-semibold underline hover:text-red">
                    Volunteer With Us
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
