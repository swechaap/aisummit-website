"use client";

import React from "react";
import { motion } from "framer-motion";

const INK = "#0D0D0D";
const PAPER = "#FAF8F3";
const CREAM = "#F1EDE2";
const YELLOW = "#FFD400";
const RED = "#D91E18";
const WHITE = "#FFFFFF";

const spring = { type: "spring" as const, stiffness: 240, damping: 26 };

/**
 * 10 Frame-by-Frame SVG Motion Stages (280x96 viewport)
 * Implements Beat 1 -> Beat 2 -> Beat 3 sequences for each theme when active.
 */
export function ThemeMotionStage({
  themeId,
  active,
}: {
  themeId: string;
  active: boolean;
}) {
  switch (themeId) {
    /* 01 — Lighthouse beam sweeping open 4 stacked plates */
    case "fully-opensource-llms":
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          {/* Lighthouse tower */}
          <path d="M28,88 L34,32 L48,32 L54,88 Z" fill={WHITE} stroke={INK} strokeWidth="1.5" />
          <rect x="33" y="50" width="16" height="8" fill={RED} />
          <motion.circle
            cx="41"
            cy="26"
            r="6"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.4"
            animate={{ opacity: active ? [0.6, 1, 0.6] : 0.45 }}
            transition={{ duration: 2.6, repeat: Infinity }}
          />
          {/* Sweeping beam */}
          <motion.polygon
            points="47,26 142,8 142,58"
            fill={YELLOW}
            animate={{
              opacity: active ? [0.18, 0.42, 0.18] : 0.08,
              rotate: active ? [-8, 8, -8] : 0,
            }}
            style={{ transformOrigin: "47px 26px" }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* 4 plates fanning vertically apart */}
          {[
            { label: "Code", dy: -16, fill: YELLOW },
            { label: "Data", dy: -4, fill: WHITE },
            { label: "Arch", dy: 8, fill: CREAM },
            { label: "Weights", dy: 20, fill: RED },
          ].map((plate, i) => (
            <motion.g
              key={plate.label}
              animate={{ y: active ? plate.dy : i * 3 }}
              transition={{ ...spring, delay: active ? 0.15 + i * 0.06 : 0 }}
            >
              <rect
                x="148"
                y="42"
                width="96"
                height="11"
                fill={plate.fill}
                stroke={INK}
                strokeWidth="1.3"
              />
              <motion.text
                x="196"
                y="50"
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fontFamily="monospace"
                fill={plate.fill === RED ? WHITE : INK}
                animate={{ opacity: active ? 1 : 0 }}
                transition={{ duration: 0.25, delay: 0.3 }}
              >
                {plate.label}
              </motion.text>
            </motion.g>
          ))}
        </svg>
      );

    /* 02 — Coastal paths carrying 6 community dots into 3x2 attributed archive grid */
    case "open-source-datasets":
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          {/* 3 curved paths drawing inward */}
          {[24, 48, 72].map((y, i) => (
            <motion.path
              key={y}
              d={`M20,${y} Q86,${i === 1 ? 48 : y - 10} 154,${32 + i * 16}`}
              fill="none"
              stroke={INK}
              strokeWidth="1.2"
              strokeDasharray="4 4"
              animate={{ pathLength: active ? 1 : 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            />
          ))}
          {/* 6 nodes locking into 3x2 grid */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            return (
              <motion.rect
                key={i}
                width="22"
                height="20"
                rx="2"
                fill={active ? (i % 2 === 0 ? YELLOW : RED) : WHITE}
                stroke={INK}
                strokeWidth="1.3"
                animate={{
                  x: active ? 168 + col * 28 : 24 + (i % 2) * 32,
                  y: active ? 24 + row * 26 : 16 + row * 38,
                }}
                transition={{ ...spring, delay: active ? 0.2 + i * 0.05 : 0 }}
              />
            );
          })}
        </svg>
      );

    /* 03 — Local summit beacon pulsing inward while distant off-screen line dims */
    case "ai-sovereignty":
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          {/* Cliff contour */}
          <path d="M0,84 L80,84 L132,44 L172,84 L280,84" fill={CREAM} stroke={INK} strokeWidth="1.5" />
          {/* Distant toll line fading */}
          <motion.line
            x1="132"
            y1="44"
            x2="276"
            y2="16"
            stroke={INK}
            strokeWidth="1.3"
            strokeDasharray="5 5"
            animate={{ opacity: active ? 0.15 : 0.65 }}
          />
          {/* Expanding local radial rings */}
          {[18, 32].map((r, i) => (
            <motion.circle
              key={r}
              cx="132"
              cy="44"
              r={r}
              fill="none"
              stroke={i === 0 ? RED : YELLOW}
              strokeWidth="1.6"
              animate={{
                scale: active ? [0.85, 1.25, 0.85] : 0.8,
                opacity: active ? [0.9, 0.25, 0.9] : 0.2,
              }}
              style={{ transformOrigin: "132px 44px" }}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
          <circle cx="132" cy="44" r="5" fill={RED} stroke={INK} strokeWidth="1.3" />
          {/* Local roofs connected */}
          {[32, 68].map((x) => (
            <g key={x}>
              <rect x={x} y="66" width="22" height="18" fill={WHITE} stroke={INK} strokeWidth="1.3" />
              <motion.line
                x1={x + 11}
                y1="66"
                x2="132"
                y2="44"
                stroke={YELLOW}
                strokeWidth="1.8"
                animate={{ opacity: active ? 1 : 0.25 }}
              />
            </g>
          ))}
        </svg>
      );

    /* 04 — Heavy block compressing into compact local device cube */
    case "llms-cpus-edge":
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          <line x1="20" y1="78" x2="260" y2="78" stroke={INK} strokeWidth="1.5" />
          {/* Large heavy block shrinking */}
          <motion.rect
            x="28"
            y="20"
            width="86"
            height="44"
            fill={INK}
            animate={{
              scale: active ? 0.36 : 1,
              opacity: active ? 0.22 : 0.9,
            }}
            style={{ transformOrigin: "71px 42px" }}
            transition={spring}
          />
          {/* Guide curve */}
          <path d="M114,42 Q156,20 198,46" fill="none" stroke={INK} strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Compact yellow cube sliding into desk device */}
          <motion.rect
            y="46"
            width="24"
            height="20"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.5"
            animate={{ x: active ? 196 : 112 }}
            transition={{ ...spring, delay: active ? 0.2 : 0 }}
          />
          <rect x="188" y="40" width="40" height="32" fill="none" stroke={INK} strokeWidth="1.5" />
          {/* Steady offline pulse dot */}
          <motion.circle
            cx="244"
            cy="56"
            r="5"
            fill={RED}
            animate={{ scale: active ? [1, 1.35, 1] : 1 }}
            style={{ transformOrigin: "244px 56px" }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
        </svg>
      );

    /* 05 — Morning sun arc illuminating 4 neighborhood windows sequentially */
    case "ai-for-people":
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          <motion.circle
            cx="140"
            cy="88"
            r="34"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.3"
            animate={{ cy: active ? 74 : 96, opacity: active ? 0.55 : 0.15 }}
            transition={spring}
          />
          {[
            { x: 24, fill: YELLOW },
            { x: 84, fill: CREAM },
            { x: 144, fill: RED },
            { x: 204, fill: YELLOW },
          ].map((win, i) => (
            <motion.rect
              key={win.x}
              x={win.x}
              y="22"
              width="48"
              height="54"
              stroke={INK}
              strokeWidth="1.5"
              animate={{ fill: active ? win.fill : WHITE }}
              transition={{ duration: 0.3, delay: active ? i * 0.12 : 0 }}
            />
          ))}
        </svg>
      );

    /* 06 — Modular pegboard tiles swapping & dial rocking */
    case "llms-tinkering":
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          {[0, 1, 2].map((col) =>
            [0, 1].map((row) => {
              const id = `${col}-${row}`;
              const swap = active && (col === 0 || col === 2);
              return (
                <motion.rect
                  key={id}
                  x={44 + col * 42}
                  y={20 + row * 30}
                  width="32"
                  height="22"
                  stroke={INK}
                  strokeWidth="1.5"
                  animate={{
                    y: swap ? 20 + (1 - row) * 30 : 20 + row * 30,
                    rotate: active && col === 1 ? -6 : 0,
                    fill: active ? ((col + row) % 2 === 0 ? YELLOW : RED) : CREAM,
                  }}
                  style={{ transformOrigin: "center" }}
                  transition={{ ...spring, delay: col * 0.06 }}
                />
              );
            })
          )}
          {/* Tuning dial */}
          <circle cx="222" cy="48" r="20" fill={WHITE} stroke={INK} strokeWidth="1.5" />
          <motion.line
            x1="222"
            y1="48"
            x2="222"
            y2="32"
            stroke={RED}
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={{ rotate: active ? [-24, 24, -24] : 0 }}
            style={{ transformOrigin: "222px 48px" }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      );

    /* 07 — Harbor crane gliding block calmly from left dock to right dock */
    case "agents-automation":
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          <line x1="20" y1="80" x2="260" y2="80" stroke={INK} strokeWidth="1.5" />
          {/* Gantry frame */}
          <line x1="48" y1="20" x2="232" y2="20" stroke={INK} strokeWidth="2" />
          <line x1="48" y1="20" x2="48" y2="80" stroke={INK} strokeWidth="2" />
          <line x1="232" y1="20" x2="232" y2="80" stroke={INK} strokeWidth="2" />
          {/* Moving trolley + cable + yellow block */}
          <motion.g
            animate={{ x: active ? [0, 108, 108, 0] : 0 }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
          >
            <rect x="68" y="16" width="18" height="8" fill={RED} stroke={INK} strokeWidth="1.2" />
            <line x1="77" y1="24" x2="77" y2="54" stroke={INK} strokeWidth="1.4" />
            <rect x="65" y="54" width="24" height="20" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
          </motion.g>
        </svg>
      );

    /* 08 — Jagged incoming wave softening cleanly past breakwater */
    case "ai-safety-guardrails":
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          {/* Jagged incoming wave */}
          <path
            d="M14,56 L34,26 L54,68 L74,24 L94,64 L118,48"
            fill="none"
            stroke={RED}
            strokeWidth="2"
          />
          {/* Breakwater bar */}
          <motion.line
            x1="132"
            y1="16"
            x2="132"
            y2="82"
            stroke={INK}
            animate={{ strokeWidth: active ? 4 : 2 }}
            transition={spring}
          />
          {/* Calm parallel lines on right */}
          {[36, 50, 64].map((y, i) => (
            <motion.line
              key={y}
              x1="146"
              y1={y}
              x2="262"
              y2={y}
              stroke={i === 1 ? YELLOW : INK}
              strokeWidth={i === 1 ? 3 : 1.5}
              animate={{ pathLength: active ? 1 : 0.35 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
            />
          ))}
          <motion.circle
            cx="132"
            cy="48"
            r="6"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.4"
            animate={{ scale: active ? [1, 1.25, 1] : 1 }}
            style={{ transformOrigin: "132px 48px" }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
        </svg>
      );

    /* 09 — Counter-rotating open hardware rings & repair crosshairs */
    case "opensource-hardware-robotics":
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          <motion.circle
            cx="140"
            cy="48"
            r="32"
            fill={YELLOW}
            fillOpacity="0.3"
            stroke={INK}
            strokeWidth="1.6"
            strokeDasharray="10 6"
            animate={{ rotate: active ? 90 : 0 }}
            style={{ transformOrigin: "140px 48px" }}
            transition={spring}
          />
          <motion.circle
            cx="140"
            cy="48"
            r="19"
            fill={WHITE}
            stroke={RED}
            strokeWidth="1.6"
            strokeDasharray="6 4"
            animate={{ rotate: active ? -60 : 0 }}
            style={{ transformOrigin: "140px 48px" }}
            transition={spring}
          />
          {/* Crosshairs */}
          <motion.path
            d="M140,8 V88 M96,48 H184"
            stroke={INK}
            strokeWidth="1.4"
            animate={{ pathLength: active ? 1 : 0.3 }}
            transition={{ duration: 0.45 }}
          />
          {/* 4 repairable corner pins */}
          {[
            [68, 22],
            [212, 22],
            [68, 74],
            [212, 74],
          ].map(([cx, cy], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r="4"
              stroke={INK}
              strokeWidth="1.2"
              animate={{ fill: active ? RED : CREAM }}
              transition={{ delay: active ? 0.2 + i * 0.08 : 0 }}
            />
          ))}
        </svg>
      );

    /* 10 — Public hall columns rising & tilted beam leveling at equilibrium */
    default:
      return (
        <svg viewBox="0 0 280 96" className="w-full h-24 bg-paper border border-ink" aria-hidden="true">
          <line x1="24" y1="80" x2="256" y2="80" stroke={INK} strokeWidth="1.5" />
          {/* Columns */}
          {[80, 140, 200].map((x) => (
            <motion.rect
              key={x}
              x={x - 6}
              y="44"
              width="12"
              height="36"
              fill={WHITE}
              stroke={INK}
              strokeWidth="1.4"
              animate={{ scaleY: active ? 1 : 0.65 }}
              style={{ transformOrigin: "bottom" }}
              transition={spring}
            />
          ))}
          {/* Leveling beam */}
          <motion.rect
            x="64"
            y="34"
            width="152"
            height="8"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.5"
            animate={{ rotate: active ? 0 : -6 }}
            style={{ transformOrigin: "140px 38px" }}
            transition={spring}
          />
          <motion.circle
            cx="140"
            cy="24"
            r="6"
            fill={RED}
            stroke={INK}
            strokeWidth="1.3"
            animate={{ scale: active ? 1 : 0.7 }}
            transition={spring}
          />
        </svg>
      );
  }
}
