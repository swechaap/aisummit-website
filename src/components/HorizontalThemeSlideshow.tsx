"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { CORE_THEMES } from "@/data/summit-data";
import { RichThemeSvgA } from "@/components/RichThemeSvgsA";
import { RichThemeSvgB } from "@/components/RichThemeSvgsB";

const AUTO_INTERVAL_MS = 5000;

/**
 * Horizontal auto-sliding slideshow for the 10 Core Themes.
 * Users can scroll freely past the section at any time while
 * animations and respective text slide horizontally together.
 */
export function HorizontalThemeSlideshow() {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const total = CORE_THEMES.length;

  const paginate = (newDir: number) => {
    setSlide(([prev]) => [(prev + newDir + total) % total, newDir]);
  };

  const jumpTo = (targetIdx: number) => {
    setSlide(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % total, 1]);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, total]);

  const activeTheme = CORE_THEMES[activeIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
    }),
  };

  return (
    <section
      id="themes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full py-14 sm:py-20 bg-cream border-y-[1.5px] border-ink overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-ink">
          <div>
            <p className="font-mono text-xs text-red font-semibold mb-1">
              10 Core Themes
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-ink">
              Across the Coast &amp; City
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
              className="w-10 h-10 bg-paper border border-ink flex items-center justify-center hover:bg-yellow transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous theme"
              className="w-10 h-10 bg-paper border border-ink flex items-center justify-center hover:bg-yellow transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs px-2 text-ink font-semibold">
              {String(activeIndex + 1).padStart(2, "0")} / {total}
            </span>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next theme"
              className="w-10 h-10 bg-paper border border-ink flex items-center justify-center hover:bg-yellow transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Slide Progress Hairline */}
        <div className="w-full h-[2px] bg-rule mb-8 overflow-hidden">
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

        {/* Horizontal Swipeable / Auto-Sliding Stage */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeTheme.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) paginate(1);
                else if (info.offset.x > 50) paginate(-1);
              }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center cursor-grab active:cursor-grabbing"
            >
              <div className="lg:col-span-6">
                {activeIndex < 5 ? (
                  <RichThemeSvgA themeId={activeTheme.id} />
                ) : (
                  <RichThemeSvgB themeId={activeTheme.id} />
                )}
              </div>

              <div className="lg:col-span-6 space-y-3 sm:space-y-4">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-red font-bold">{activeTheme.number}</span>
                  <span className="text-graphite">{activeTheme.landmark}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-ink leading-tight">
                  {activeTheme.title}
                </h3>

                <p className="text-sm sm:text-base text-graphite leading-relaxed">
                  {activeTheme.shortDesc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Horizontal Scrollable Landmark Strip (Mobile-Friendly) */}
        <div className="mt-8 pt-4 border-t border-rule flex items-center gap-4 overflow-x-auto pb-2">
          {CORE_THEMES.map((theme, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => jumpTo(idx)}
                className={`relative font-mono text-xs whitespace-nowrap pb-1.5 transition-colors cursor-pointer shrink-0 ${
                  isActive ? "text-ink font-bold" : "text-graphite hover:text-ink"
                }`}
              >
                <span className="text-red mr-1">{theme.number}</span>
                {theme.landmark}
                {isActive && (
                  <motion.span
                    layoutId="theme-slide-indicator"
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
