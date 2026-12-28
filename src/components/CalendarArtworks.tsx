"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ThemeScene } from "./ThemeScenes";
import { RoughHeroMural } from "./RoughHeroArt";

/**
 * Palette-harmonized flat-vector SVG components inspired by the
 * 2027 "People Centric AI" Calendar (CC BY-SA 4.0).
 * Colors: Paper (#FAF8F3), Ink (#0D0D0D), Signal Yellow (#FFD400), Civic Red (#D91E18).
 */

export function HorizonDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 44" className="w-full h-7 sm:h-9 md:h-11 block" preserveAspectRatio="none">
        <path
          d="M0,28 C220,6 420,42 640,22 C860,2 1040,36 1200,18 L1200,44 L0,44 Z"
          fill="#F1EDE2"
        />
        <path
          d="M0,28 C220,6 420,42 640,22 C860,2 1040,36 1200,18"
          fill="none"
          stroke="#0D0D0D"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export function HeroPanorama() {
  return <RoughHeroMural />;
}

export function FormatVignette({ index }: { index: number }) {
  const accent = index % 2 === 0 ? "#FFD400" : "#D91E18";
  return (
    <svg viewBox="0 0 64 48" className="w-12 h-9 shrink-0" aria-hidden="true">
      <rect x="2" y="4" width="60" height="40" fill="#FAF8F3" stroke="#0D0D0D" strokeWidth="1.5" />
      <circle cx="22" cy="22" r="8" fill={accent} stroke="#0D0D0D" strokeWidth="1.5" />
      <path d="M12,40 C12,32 32,32 32,40" fill="#FFFFFF" stroke="#0D0D0D" strokeWidth="1.5" />
      <line x1="38" y1="18" x2="54" y2="18" stroke="#0D0D0D" strokeWidth="2" />
      <line x1="38" y1="26" x2="50" y2="26" stroke="#0D0D0D" strokeWidth="1.5" />
      <line x1="38" y1="34" x2="54" y2="34" stroke={accent} strokeWidth="2" />
    </svg>
  );
}

interface ThemePersonaCardProps {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  persona: string;
  caption: string;
  index: number;
}

export function ThemePersonaCard({
  id,
  number,
  title,
  shortDesc,
  persona,
  caption,
  index,
}: ThemePersonaCardProps) {
  const [active, setActive] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, delay: (index % 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      tabIndex={0}
      role="button"
      aria-pressed={active}
      aria-label={`${title}. ${persona}`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActive((prev) => !prev);
        }
      }}
      className="ink-card h-full p-4 sm:p-5 md:p-6 cursor-pointer flex flex-col justify-between gap-4"
    >
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-3 border-b border-rule pb-2.5">
          <span className="font-mono text-xs font-semibold text-red">{number}</span>
          <span className="text-xs text-graphite">
            {active ? "Active story" : "Hover or tap to animate"}
          </span>
        </div>

        {/* Unique Theme-Specific People Scene */}
        <div className="w-full bg-paper border border-ink p-2.5 sm:p-3 overflow-hidden">
          <ThemeScene themeId={id} active={active} />
        </div>

        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight mb-1.5">
            {title}
          </h3>
          <p className="text-sm text-graphite leading-relaxed">{shortDesc}</p>
        </div>
      </div>

      <motion.p
        animate={{
          backgroundColor: active ? "#FFD400" : "#F1EDE2",
          x: active ? 2 : 0,
        }}
        transition={{ duration: 0.22 }}
        className="text-xs sm:text-sm font-medium text-ink border-l-2 border-red px-3 py-2.5 leading-snug"
      >
        {caption}
      </motion.p>
    </motion.article>
  );
}
