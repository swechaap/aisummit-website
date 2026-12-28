"use client";

import React from "react";
import { motion } from "framer-motion";

const INK = "#0D0D0D";
const YELLOW = "#FFD400";
const RED = "#D91E18";
const WHITE = "#FFFFFF";
const CREAM = "#F1EDE2";

/**
 * Rich animated SVG illustrations for the 4 Core Talk Tracks.
 */
export function TrackAnimatedSvg({ trackId }: { trackId: string }) {
  switch (trackId) {
    /* 01 — AI in Education: Open book pages fanning with rising knowledge sparks */
    case "education":
      return (
        <svg viewBox="0 0 160 96" className="w-36 sm:w-40 h-auto shrink-0" aria-hidden="true">
          <path d="M22,74 V26 Q50,18 80,28 Q110,18 138,26 V74 Q110,64 80,74 Q50,64 22,74 Z" fill={WHITE} stroke={INK} strokeWidth="1.6" />
          <line x1="80" y1="28" x2="80" y2="74" stroke={INK} strokeWidth="1.6" />
          <motion.path
            d="M34,40 H68 M34,50 H64 M92,40 H126 M92,50 H122"
            stroke={INK}
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          />
          {[52, 80, 108].map((cx, i) => (
            <motion.circle
              key={cx}
              cx={cx}
              cy="14"
              r="4"
              fill={i === 1 ? RED : YELLOW}
              stroke={INK}
              strokeWidth="1.2"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.25 }}
            />
          ))}
        </svg>
      );

    /* 02 — AI Infrastructure: Shared local compute nodes & solar relay */
    case "infrastructure":
      return (
        <svg viewBox="0 0 160 96" className="w-36 sm:w-40 h-auto shrink-0" aria-hidden="true">
          <motion.path
            d="M34,62 L80,26 L126,62 L80,78 Z"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
          <motion.circle
            cx="80"
            cy="26"
            r="10"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.5"
            animate={{ scale: [1, 1.12, 1] }}
            style={{ transformOrigin: "80px 26px" }}
            transition={{ duration: 2.6, repeat: Infinity }}
          />
          {[
            { cx: 34, cy: 62, fill: WHITE },
            { cx: 126, cy: 62, fill: WHITE },
            { cx: 80, cy: 78, fill: RED },
          ].map((node, i) => (
            <circle key={i} cx={node.cx} cy={node.cy} r="7" fill={node.fill} stroke={INK} strokeWidth="1.5" />
          ))}
        </svg>
      );

    /* 03 — AI in Industry: Interlocking artisan & workshop gears */
    case "industry":
      return (
        <svg viewBox="0 0 160 96" className="w-36 sm:w-40 h-auto shrink-0" aria-hidden="true">
          <motion.circle
            cx="58"
            cy="48"
            r="24"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.8"
            strokeDasharray="8 5"
            animate={{ rotate: 360 }}
            style={{ transformOrigin: "58px 48px" }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="58" cy="48" r="8" fill={WHITE} stroke={INK} strokeWidth="1.5" />
          <motion.circle
            cx="106"
            cy="52"
            r="18"
            fill={RED}
            stroke={INK}
            strokeWidth="1.8"
            strokeDasharray="6 4"
            animate={{ rotate: -360 }}
            style={{ transformOrigin: "106px 52px" }}
            transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="106" cy="52" r="6" fill={WHITE} stroke={INK} strokeWidth="1.5" />
        </svg>
      );

    /* 04 — AI in Governance: Civic hall columns & transparent balance arc */
    default:
      return (
        <svg viewBox="0 0 160 96" className="w-36 sm:w-40 h-auto shrink-0" aria-hidden="true">
          <line x1="24" y1="78" x2="136" y2="78" stroke={INK} strokeWidth="1.8" />
          {[42, 80, 118].map((x, i) => (
            <motion.rect
              key={x}
              x={x - 6}
              y="38"
              width="12"
              height="40"
              fill={i === 1 ? YELLOW : WHITE}
              stroke={INK}
              strokeWidth="1.5"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              style={{ transformOrigin: "bottom" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            />
          ))}
          <motion.polygon
            points="24,38 80,14 136,38"
            fill={RED}
            stroke={INK}
            strokeWidth="1.6"
            initial={{ opacity: 0, y: -6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
          />
        </svg>
      );
  }
}

/**
 * Large animated Speaker Portrait & Voice Stage SVG (used in full-width Speakers grid & /speakers).
 */
export function SpeakerVoiceSvg({ index }: { index: number }) {
  const accent = index % 2 === 0 ? YELLOW : RED;
  return (
    <svg viewBox="0 0 220 130" className="w-full h-36 sm:h-40 bg-paper border border-ink" aria-hidden="true">
      {/* Subtle halftone sky dots */}
      <circle cx="180" cy="28" r="18" fill={YELLOW} fillOpacity="0.4" stroke={INK} strokeWidth="1.2" />
      {/* Speaker portrait silhouette */}
      <circle cx="72" cy="48" r="22" fill={accent} stroke={INK} strokeWidth="1.8" />
      <path d="M36,128 C36,84 108,84 108,128" fill={WHITE} stroke={INK} strokeWidth="1.8" />
      {/* Microphone / podium accent */}
      <line x1="116" y1="76" x2="116" y2="128" stroke={INK} strokeWidth="2" />
      <circle cx="116" cy="72" r="5" fill={RED} stroke={INK} strokeWidth="1.4" />
      {/* Animated voice waveform bars */}
      {[20, 38, 28, 46, 32, 22].map((h, i) => (
        <motion.rect
          key={i}
          x={140 + i * 11}
          y={76 - h / 2}
          width="5"
          height={h}
          rx="2"
          fill={i % 2 === 0 ? INK : RED}
          animate={{ scaleY: [0.65, 1.22, 0.65] }}
          style={{ transformOrigin: `${142.5 + i * 11}px 76px` }}
          transition={{ duration: 1.7, repeat: Infinity, delay: i * 0.14 }}
        />
      ))}
    </svg>
  );
}
