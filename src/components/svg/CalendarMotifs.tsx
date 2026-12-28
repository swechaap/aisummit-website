"use client";

import React from "react";
import { motion } from "framer-motion";

const INK = "#0D0D0D";
const PAPER = "#FAF8F3";
const CREAM = "#F1EDE2";
const YELLOW = "#FFD400";
const RED = "#D91E18";
const WHITE = "#FFFFFF";

/**
 * Modular, reusable SVG components adapted from the 2027 "People Centric AI"
 * Calendar landscape: houses, kids art, antennas, open books, hand symbol, drone & rocket.
 */

export function CalendarAntennaSvg({ className = "w-14 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
      {/* Tower lattice */}
      <path d="M22,68 L32,20 L42,68 M25,52 H39 M28,38 H36" fill="none" stroke={INK} strokeWidth="1.8" />
      <circle cx="32" cy="18" r="4" fill={RED} stroke={INK} strokeWidth="1.5" />
      {/* Pulsing signal arcs */}
      {[10, 18, 26].map((r, i) => (
        <motion.path
          key={r}
          d={`M${32 - r},18 A${r},${r} 0 0,1 ${32 + r},18`}
          fill="none"
          stroke={i === 1 ? YELLOW : RED}
          strokeWidth="1.8"
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.35 }}
        />
      ))}
    </svg>
  );
}

export function CalendarHouseSvg({ className = "w-16 h-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 60" className={className} aria-hidden="true">
      <rect x="12" y="26" width="48" height="30" fill={WHITE} stroke={INK} strokeWidth="1.6" />
      <polygon points="6,26 66,26 36,6" fill={RED} stroke={INK} strokeWidth="1.6" />
      <rect x="28" y="36" width="14" height="20" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
      <rect x="17" y="34" width="7" height="8" fill={CREAM} stroke={INK} strokeWidth="1.2" />
      <rect x="48" y="34" width="7" height="8" fill={CREAM} stroke={INK} strokeWidth="1.2" />
    </svg>
  );
}

export function CalendarBookSvg({ className = "w-14 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
      <path
        d="M8,42 V14 Q20,8 32,14 Q44,8 56,14 V42 Q44,36 32,42 Q20,36 8,42 Z"
        fill={WHITE}
        stroke={INK}
        strokeWidth="1.6"
      />
      <line x1="32" y1="14" x2="32" y2="42" stroke={INK} strokeWidth="1.6" />
      <motion.path
        d="M14,22 H26 M14,28 H24 M38,22 H50 M38,28 H48"
        stroke={RED}
        strokeWidth="1.6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      />
    </svg>
  );
}

export function CalendarKidsArtSvg({ className = "w-24 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 64" className={className} aria-hidden="true">
      {/* Shared classroom board */}
      <rect x="20" y="6" width="56" height="28" fill={WHITE} stroke={INK} strokeWidth="1.5" />
      <text x="32" y="23" fontSize="11" fontWeight="700" fontFamily="monospace" fill={INK}>
        A B +
      </text>
      <line x1="30" y1="28" x2="66" y2="28" stroke={YELLOW} strokeWidth="3" />
      {/* 3 kids silhouettes */}
      {[24, 48, 72].map((cx, i) => (
        <motion.g
          key={cx}
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.28 }}
        >
          <circle
            cx={cx}
            cy="42"
            r="6.5"
            fill={i === 1 ? RED : YELLOW}
            stroke={INK}
            strokeWidth="1.5"
          />
          <path
            d={`M${cx - 10},60 C${cx - 10},49 ${cx + 10},49 ${cx + 10},60`}
            fill={WHITE}
            stroke={INK}
            strokeWidth="1.5"
          />
        </motion.g>
      ))}
    </svg>
  );
}

export function CalendarHandSymbolSvg({ className = "w-12 h-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 64" className={className} aria-hidden="true">
      {/* Radiating yellow community glow */}
      <motion.circle
        cx="28"
        cy="22"
        r="16"
        fill={YELLOW}
        fillOpacity="0.55"
        animate={{ scale: [0.92, 1.08, 0.92] }}
        style={{ transformOrigin: "28px 22px" }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
      {/* Stylized raised open hand (Be A Maker / community solidarity) */}
      <path
        d="M18,54 V32 M23,50 V22 M28,48 V18 M33,50 V22 M38,54 V28 C38,44 38,56 28,56 C18,56 18,46 18,40"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="38" r="4" fill={RED} stroke={INK} strokeWidth="1.3" />
    </svg>
  );
}

export function CalendarRocketSvg({ className = "w-12 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 72" className={className} aria-hidden="true">
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M28,8 C36,20 38,34 36,48 L20,48 C18,34 20,20 28,8 Z"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.6"
        />
        <polygon points="20,38 11,48 20,48" fill={RED} stroke={INK} strokeWidth="1.4" />
        <polygon points="36,38 45,48 36,48" fill={RED} stroke={INK} strokeWidth="1.4" />
        <circle cx="28" cy="28" r="4.5" fill={YELLOW} stroke={INK} strokeWidth="1.4" />
        <motion.path
          d="M24,50 L28,64 L32,50"
          fill={YELLOW}
          stroke={RED}
          strokeWidth="1.5"
          animate={{ scaleY: [0.85, 1.2, 0.85] }}
          style={{ transformOrigin: "28px 50px" }}
          transition={{ duration: 0.7, repeat: Infinity }}
        />
      </motion.g>
    </svg>
  );
}
