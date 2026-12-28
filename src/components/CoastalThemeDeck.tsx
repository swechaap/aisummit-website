"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { CORE_THEMES, CORE_TRACKS } from "@/data/summit-data";
import { RichThemeSvgA } from "@/components/RichThemeSvgsA";
import { RichThemeSvgB } from "@/components/RichThemeSvgsB";
import { TrackAnimatedSvg } from "@/components/TrackAndSpeakerSvgs";

/* Act 2 — Cardless 4-Pillar Openness Horizon */
const PILLARS = [
  {
    id: "code",
    title: "Open Training Code",
    desc: "Reproducible scripts and training pipelines released under OSI-approved licenses.",
  },
  {
    id: "data",
    title: "Open Datasets",
    desc: "Publicly documented, consented, and equitably sourced data for training and evaluation.",
  },
  {
    id: "arch",
    title: "Open Architecture",
    desc: "Transparent model design, evaluation benchmarks, and methodology open to inspection.",
  },
  {
    id: "wgts",
    title: "Open Model Weights",
    desc: "Freely accessible and modifiable weights that communities can run and adapt locally.",
  },
];

function PillarMiniSvg({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
      {id === "code" && (
        <motion.path
          d="M14,10 L6,18 L14,26 M22,10 L30,18 L22,26"
          fill="none"
          stroke="#0D0D0D"
          strokeWidth="2.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        />
      )}
      {id === "data" && (
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <rect x="6" y="8" width="24" height="5" fill="#FFD400" stroke="#0D0D0D" strokeWidth="1.6" />
          <rect x="6" y="16" width="24" height="5" fill="none" stroke="#0D0D0D" strokeWidth="1.6" />
          <rect x="6" y="24" width="24" height="5" fill="none" stroke="#0D0D0D" strokeWidth="1.6" />
        </motion.g>
      )}
      {id === "arch" && (
        <motion.g
          initial={{ y: 4, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <polygon points="18,6 31,14 18,22 5,14" fill="#FFD400" stroke="#0D0D0D" strokeWidth="1.6" />
          <polyline points="5,22 18,30 31,22" fill="none" stroke="#D91E18" strokeWidth="1.8" />
        </motion.g>
      )}
      {id === "wgts" && (
        <motion.g
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <path d="M12,16 V11 A6,6 0 0 1 24,11" fill="none" stroke="#D91E18" strokeWidth="2" />
          <rect x="8" y="16" width="20" height="14" fill="#FFD400" stroke="#0D0D0D" strokeWidth="1.8" />
        </motion.g>
      )}
    </svg>
  );
}

export function OpennessHorizon() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const railScaleY = useTransform(scrollYProgress, [0.15, 0.75], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <p className="font-mono text-xs text-red font-semibold mb-2">
            Fully Open Source
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight mb-4">
            Four open layers, nothing locked behind a wall.
          </h2>
          <p className="text-sm sm:text-base text-graphite leading-relaxed">
            Every layer of an AI system should be inspectable, reproducible, and adaptable.
          </p>
        </div>

        <div className="lg:col-span-8 relative pl-6 sm:pl-10">
          {/* Vertical scroll-drawn civic red progress rail */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-rule">
            <motion.div
              style={{ scaleY: railScaleY }}
              className="w-full h-full bg-red origin-top"
            />
          </div>

          <div className="border-t border-ink">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-b border-ink py-6 sm:py-7 flex items-start justify-between gap-6"
              >
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold mb-1.5 text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-graphite">
                    {pillar.desc}
                  </p>
                </div>
                <PillarMiniSvg id={pillar.id} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Act 3 — Cardless Auto-Flashing Kinetic Stage over Vizag Horizon */
const AUTO_INTERVAL_MS = 5500;

export function CoastalThemeDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = CORE_THEMES.length;

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, total]);

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const activeTheme = CORE_THEMES[activeIndex];
  const horizonShift = -activeIndex * 24;

  return (
    <section
      id="themes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full py-20 sm:py-24 bg-cream border-y-[1.5px] border-ink overflow-hidden"
    >
      {/* Continuous Shifting Vizag Horizon Backdrop */}
      <motion.svg
        animate={{ x: horizonShift }}
        transition={{ type: "spring", stiffness: 110, damping: 24 }}
        viewBox="0 0 1600 180"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-[-180px] bottom-0 w-[calc(100%+360px)] h-44 pointer-events-none opacity-65"
        aria-hidden="true"
      >
        <path
          d="M0,120 C160,72 280,145 460,108 C640,70 760,126 940,96 C1120,66 1280,136 1460,92 L1600,110 L1600,180 L0,180 Z"
          fill="#FFD400"
          fillOpacity="0.28"
          stroke="#0D0D0D"
          strokeWidth="1.2"
        />
        <path
          d="M0,146 Q180,122 360,146 T720,146 T1080,146 T1440,146 T1600,146"
          fill="none"
          stroke="#D91E18"
          strokeWidth="1.4"
          strokeDasharray="6 6"
        />
      </motion.svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Controls Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-ink">
          <div>
            <p className="font-mono text-xs text-red font-semibold mb-1">
              10 Core Themes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
              Across the Coast &amp; City
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume theme rotation" : "Pause theme rotation"}
              className="w-9 h-9 bg-paper border border-ink flex items-center justify-center hover:bg-yellow transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous theme"
              className="w-9 h-9 bg-paper border border-ink flex items-center justify-center hover:bg-yellow transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs px-2.5 text-ink font-semibold">
              {String(activeIndex + 1).padStart(2, "0")} / {total}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next theme"
              className="w-9 h-9 bg-paper border border-ink flex items-center justify-center hover:bg-yellow transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Auto-Progress Hairline */}
        <div className="w-full h-[2px] bg-rule mb-10 overflow-hidden">
          {!paused && (
            <motion.div
              key={activeIndex}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: "linear" }}
              className="h-full bg-red origin-left"
            />
          )}
        </div>

        {/* Cardless Open-Canvas Kinetic Stage */}
        <div className="min-h-[340px] sm:min-h-[310px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTheme.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Rich Multi-Layer SVG Stage (Borderless) */}
              <div className="lg:col-span-6">
                {activeIndex < 5 ? (
                  <RichThemeSvgA themeId={activeTheme.id} />
                ) : (
                  <RichThemeSvgB themeId={activeTheme.id} />
                )}
              </div>

              {/* Flashing Masked Typography (Borderless) */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-red font-bold">{activeTheme.number}</span>
                  <span className="text-graphite">{activeTheme.landmark}</span>
                </div>

                <div className="overflow-hidden">
                  <motion.h3
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight"
                  >
                    {activeTheme.title}
                  </motion.h3>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="text-sm sm:text-base text-graphite leading-relaxed max-w-xl"
                >
                  {activeTheme.shortDesc}
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Vizag Landmark Horizon Scrubber */}
        <div className="mt-10 pt-6 border-t border-rule flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {CORE_THEMES.map((theme, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative font-mono text-xs pb-1 transition-colors cursor-pointer ${
                  isActive ? "text-ink font-bold" : "text-graphite hover:text-ink"
                }`}
              >
                <span className="text-red mr-1">{theme.number}</span>
                {theme.landmark}
                {isActive && (
                  <motion.span
                    layoutId="landmark-active-line"
                    className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-red"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TrackLineEmblem({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0 hidden md:block" aria-hidden="true">
      {id === "education" && (
        <motion.path
          d="M8,36 V14 Q16,10 24,14 Q32,10 40,14 V36 Q32,32 24,36 Q16,32 8,36 M24,14 V36"
          fill="none"
          stroke="#0D0D0D"
          strokeWidth="1.8"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        />
      )}
      {id === "infrastructure" && (
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <line x1="12" y1="24" x2="36" y2="12" stroke="#D91E18" strokeWidth="1.8" />
          <line x1="12" y1="24" x2="36" y2="36" stroke="#0D0D0D" strokeWidth="1.8" />
          <circle cx="12" cy="24" r="4" fill="#FFD400" stroke="#0D0D0D" strokeWidth="1.5" />
          <circle cx="36" cy="12" r="4" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.5" />
          <circle cx="36" cy="36" r="4" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.5" />
        </motion.g>
      )}
      {id === "industry" && (
        <motion.circle
          cx="24"
          cy="24"
          r="12"
          fill="#FFD400"
          fillOpacity="0.4"
          stroke="#0D0D0D"
          strokeWidth="2"
          strokeDasharray="6 4"
          animate={{ rotate: 360 }}
          style={{ transformOrigin: "24px 24px" }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        />
      )}
      {id === "governance" && (
        <motion.path
          d="M10,36 H38 M14,36 V18 M24,36 V18 M34,36 V18 M8,18 L24,10 L40,18 Z"
          fill="none"
          stroke="#0D0D0D"
          strokeWidth="1.8"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        />
      )}
    </svg>
  );
}

/* Act 4 — Parallel Sliding Track Bands */
export function SlidingTracks() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftShift = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 6]);
  const rightShift = useTransform(scrollYProgress, [0, 0.5, 1], [8, 0, -6]);

  return (
    <section
      ref={sectionRef}
      className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24 overflow-hidden"
    >
      <div className="mb-10">
        <p className="font-mono text-xs text-red font-semibold mb-1">
          Core Talk Tracks
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          Four Primary Domains
        </h2>
      </div>

      <div className="border-t-[1.5px] border-ink">
        {CORE_TRACKS.map((track, idx) => (
          <motion.div
            key={track.id}
            style={{ x: idx % 2 === 0 ? leftShift : rightShift }}
            className="border-b-[1.5px] border-ink py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center"
          >
            <span className="md:col-span-1 font-mono text-sm font-bold text-red">
              {track.number}
            </span>
            <h3 className="md:col-span-4 font-display text-2xl sm:text-3xl font-bold text-ink">
              {track.title}
            </h3>
            <p className="md:col-span-4 text-sm sm:text-base text-graphite leading-relaxed">
              {track.summary}
            </p>
            <div className="md:col-span-3 flex md:justify-end">
              <TrackAnimatedSvg trackId={track.id} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
