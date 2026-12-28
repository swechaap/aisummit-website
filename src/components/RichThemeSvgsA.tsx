"use client";

import React from "react";
import { motion } from "framer-motion";

const INK = "#0D0D0D";
const YELLOW = "#FFD400";
const RED = "#D91E18";
const PAPER = "#FAF8F3";
const CREAM = "#F1EDE2";
const WHITE = "#FFFFFF";

function SharedEditorialDefs() {
  return (
    <defs>
      {/* Dot halftone patterns */}
      <pattern
        id="rts-a-halftone-dark"
        width="7"
        height="7"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="2" cy="2" r="1.15" fill={INK} fillOpacity="0.22" />
      </pattern>
      <pattern
        id="rts-a-halftone-yellow"
        width="8"
        height="8"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="3" cy="3" r="1.5" fill={YELLOW} fillOpacity="0.55" />
      </pattern>
      <pattern
        id="rts-a-halftone-red"
        width="7"
        height="7"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="2.5" cy="2.5" r="1.2" fill={RED} fillOpacity="0.32" />
      </pattern>

      {/* Diagonal hatch patterns */}
      <pattern
        id="rts-a-hatch-ink"
        width="6"
        height="6"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="6"
          stroke={INK}
          strokeWidth="1.2"
          strokeOpacity="0.25"
        />
      </pattern>
      <pattern
        id="rts-a-hatch-fine"
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(-40)"
      >
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="5"
          stroke={INK}
          strokeWidth="1"
          strokeOpacity="0.16"
        />
      </pattern>

      {/* Multi-stop gradients */}
      <linearGradient id="rts-a-beam-grad" x1="0%" y1="50%" x2="100%" y2="50%">
        <stop offset="0%" stopColor={YELLOW} stopOpacity="0.82" />
        <stop offset="45%" stopColor={YELLOW} stopOpacity="0.36" />
        <stop offset="100%" stopColor={YELLOW} stopOpacity="0.02" />
      </linearGradient>

      <linearGradient id="rts-a-stream-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={RED} stopOpacity="0.85" />
        <stop offset="55%" stopColor={YELLOW} stopOpacity="0.95" />
        <stop offset="100%" stopColor={RED} stopOpacity="0.85" />
      </linearGradient>

      <radialGradient id="rts-a-sun-grad" cx="50%" cy="55%" r="55%">
        <stop offset="0%" stopColor={WHITE} stopOpacity="0.95" />
        <stop offset="35%" stopColor={YELLOW} stopOpacity="0.92" />
        <stop offset="75%" stopColor={YELLOW} stopOpacity="0.32" />
        <stop offset="100%" stopColor={YELLOW} stopOpacity="0" />
      </radialGradient>

      <radialGradient id="rts-a-chip-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={YELLOW} stopOpacity="0.75" />
        <stop offset="65%" stopColor={YELLOW} stopOpacity="0.22" />
        <stop offset="100%" stopColor={YELLOW} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/**
 * 1. "fully-opensource-llms"
 * Lighthouse on Vizag coast with sweeping layered light beam opening
 * 4 detailed manuscript/blueprint layers labeled Code, Data, Arch, Weights,
 * surrounded by coastal waves and birds.
 */
function FullyOpenSourceLlmsSvg() {
  const layers = [
    {
      label: "Code",
      x: 204,
      y: 34,
      badgeFill: RED,
      badgeText: WHITE,
      delay: 0.15,
    },
    {
      label: "Data",
      x: 256,
      y: 66,
      badgeFill: YELLOW,
      badgeText: INK,
      delay: 0.28,
    },
    {
      label: "Arch",
      x: 308,
      y: 98,
      badgeFill: INK,
      badgeText: WHITE,
      delay: 0.41,
    },
    {
      label: "Weights",
      x: 360,
      y: 130,
      badgeFill: RED,
      badgeText: WHITE,
      delay: 0.54,
    },
  ];

  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Vizag lighthouse illuminating four open-source LLM layers: Code, Data, Arch, and Weights"
    >
      <SharedEditorialDefs />

      {/* Distant horizon & coastal birds */}
      <motion.path
        d="M 18 194 Q 145 188 265 194 T 465 192"
        stroke={INK}
        strokeWidth="1.2"
        strokeDasharray="4 4"
        strokeOpacity="0.45"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />

      {/* Gliding coastal birds */}
      {[
        { d: "M 164 42 Q 170 35 176 42 Q 182 35 188 42", delay: 0 },
        { d: "M 192 26 Q 196 21 201 26 Q 206 21 210 26", delay: 0.4 },
        { d: "M 142 64 Q 147 59 152 64 Q 157 59 162 64", delay: 0.8 },
      ].map((bird, idx) => (
        <motion.path
          key={idx}
          d={bird.d}
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ y: [0, -3.5, 0], x: [0, 3, 0] }}
          transition={{
            duration: 3.4,
            delay: bird.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Sweeping layered light beam */}
      <motion.g
        style={{ transformOrigin: "94px 66px" }}
        animate={{ rotate: [-1.8, 1.8, -1.8] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.polygon
          points="96,60 456,12 456,196 96,74"
          fill="url(#rts-a-beam-grad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.55, 0.82, 0.55] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <polygon
          points="96,63 442,38 442,158 96,70"
          fill="url(#rts-a-halftone-yellow)"
          opacity="0.55"
        />
        <line
          x1="96"
          y1="61"
          x2="452"
          y2="16"
          stroke={INK}
          strokeWidth="1"
          strokeDasharray="3 4"
          strokeOpacity="0.35"
        />
        <line
          x1="96"
          y1="73"
          x2="452"
          y2="192"
          stroke={INK}
          strokeWidth="1"
          strokeDasharray="3 4"
          strokeOpacity="0.35"
        />
      </motion.g>

      {/* Vizag coastal cliff / rocky headland */}
      <path
        d="M 16 218 L 32 178 L 62 164 L 116 164 L 146 184 L 164 218 Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M 22 216 L 38 182 L 64 170 L 90 172 L 76 216 Z"
        fill="url(#rts-a-hatch-ink)"
      />
      <path
        d="M 102 166 L 142 186 L 158 216 L 106 216 Z"
        fill="url(#rts-a-halftone-dark)"
      />

      {/* Lighthouse tower */}
      <motion.g
        initial={{ y: 14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Base plinth */}
        <rect
          x="68"
          y="150"
          width="44"
          height="16"
          rx="2"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
        />
        {/* Tapered tower body */}
        <polygon
          points="73,150 79,82 101,82 107,150"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Red editorial bands */}
        <polygon points="75,134 76.5,118 103.5,118 105,134" fill={RED} />
        <polygon points="77.5,104 78.8,89 101.2,89 102.5,104" fill={RED} />
        {/* Tower outline & window */}
        <polygon
          points="73,150 79,82 101,82 107,150"
          fill="none"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <rect
          x="87"
          y="108"
          width="6"
          height="9"
          rx="3"
          fill={INK}
        />
        <rect
          x="86"
          y="136"
          width="8"
          height="14"
          rx="1"
          fill={INK}
        />

        {/* Gallery deck */}
        <rect
          x="74"
          y="77"
          width="32"
          height="6"
          rx="1.5"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.6"
        />
        {/* Lantern room */}
        <rect
          x="80"
          y="56"
          width="20"
          height="21"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.7"
        />
        <motion.circle
          cx="90"
          cy="66.5"
          r="5.5"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.4"
          animate={{ scale: [1, 1.18, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Cupola dome */}
        <path
          d="M 78 56 Q 90 42 102 56 Z"
          fill={RED}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <line x1="90" y1="45" x2="90" y2="39" stroke={INK} strokeWidth="1.8" />
        <circle cx="90" cy="38" r="2" fill={INK} />
      </motion.g>

      {/* 4 Manuscript / Blueprint Layers: Code, Data, Arch, Weights */}
      {layers.map((layer, index) => (
        <motion.g
          key={layer.label}
          initial={{ opacity: 0, x: -18, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: layer.delay, ease: "easeOut" }}
        >
          <motion.g
            animate={{ y: [0, index % 2 === 0 ? -3 : 3, 0] }}
            transition={{
              duration: 3.6 + index * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Offset ink shadow */}
            <rect
              x={layer.x + 3}
              y={layer.y + 3}
              width="98"
              height="74"
              rx="4"
              fill={INK}
              fillOpacity="0.14"
            />
            {/* Blueprint sheet */}
            <rect
              x={layer.x}
              y={layer.y}
              width="98"
              height="74"
              rx="4"
              fill={WHITE}
              stroke={INK}
              strokeWidth="1.7"
            />
            {/* Halftone corner accent */}
            <rect
              x={layer.x + 4}
              y={layer.y + 4}
              width="90"
              height="16"
              rx="2"
              fill={CREAM}
            />
            {/* Pill badge */}
            <rect
              x={layer.x + 7}
              y={layer.y + 6}
              width="48"
              height="13"
              rx="3"
              fill={layer.badgeFill}
              stroke={INK}
              strokeWidth="1.2"
            />
            <text
              x={layer.x + 31}
              y={layer.y + 15.5}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fill={layer.badgeText}
            >
              {layer.label}
            </text>

            {/* Layer-specific blueprint diagram details */}
            {layer.label === "Code" && (
              <g>
                <line
                  x1={layer.x + 10}
                  y1={layer.y + 30}
                  x2={layer.x + 42}
                  y2={layer.y + 30}
                  stroke={RED}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1={layer.x + 16}
                  y1={layer.y + 39}
                  x2={layer.x + 78}
                  y2={layer.y + 39}
                  stroke={INK}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <line
                  x1={layer.x + 16}
                  y1={layer.y + 48}
                  x2={layer.x + 64}
                  y2={layer.y + 48}
                  stroke={INK}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <line
                  x1={layer.x + 10}
                  y1={layer.y + 57}
                  x2={layer.x + 54}
                  y2={layer.y + 57}
                  stroke={INK}
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                  strokeLinecap="round"
                />
              </g>
            )}

            {layer.label === "Data" && (
              <g>
                <rect
                  x={layer.x + 10}
                  y={layer.y + 28}
                  width="78"
                  height="36"
                  rx="2"
                  fill="url(#rts-a-halftone-dark)"
                  stroke={INK}
                  strokeWidth="1.2"
                />
                <rect
                  x={layer.x + 16}
                  y={layer.y + 46}
                  width="12"
                  height="14"
                  fill={YELLOW}
                  stroke={INK}
                  strokeWidth="1.1"
                />
                <rect
                  x={layer.x + 34}
                  y={layer.y + 36}
                  width="12"
                  height="24"
                  fill={RED}
                  stroke={INK}
                  strokeWidth="1.1"
                />
                <rect
                  x={layer.x + 52}
                  y={layer.y + 41}
                  width="12"
                  height="19"
                  fill={WHITE}
                  stroke={INK}
                  strokeWidth="1.1"
                />
                <rect
                  x={layer.x + 70}
                  y={layer.y + 33}
                  width="12"
                  height="27"
                  fill={YELLOW}
                  stroke={INK}
                  strokeWidth="1.1"
                />
              </g>
            )}

            {layer.label === "Arch" && (
              <g>
                <line
                  x1={layer.x + 22}
                  y1={layer.y + 34}
                  x2={layer.x + 49}
                  y2={layer.y + 46}
                  stroke={INK}
                  strokeWidth="1.2"
                />
                <line
                  x1={layer.x + 22}
                  y1={layer.y + 56}
                  x2={layer.x + 49}
                  y2={layer.y + 46}
                  stroke={INK}
                  strokeWidth="1.2"
                />
                <line
                  x1={layer.x + 49}
                  y1={layer.y + 46}
                  x2={layer.x + 76}
                  y2={layer.y + 34}
                  stroke={INK}
                  strokeWidth="1.2"
                />
                <line
                  x1={layer.x + 49}
                  y1={layer.y + 46}
                  x2={layer.x + 76}
                  y2={layer.y + 56}
                  stroke={INK}
                  strokeWidth="1.2"
                />
                {[
                  [22, 34, WHITE],
                  [22, 56, WHITE],
                  [49, 46, YELLOW],
                  [76, 34, RED],
                  [76, 56, WHITE],
                ].map(([cx, cy, fill], i) => (
                  <circle
                    key={i}
                    cx={layer.x + (cx as number)}
                    cy={layer.y + (cy as number)}
                    r="4.5"
                    fill={fill as string}
                    stroke={INK}
                    strokeWidth="1.4"
                  />
                ))}
              </g>
            )}

            {layer.label === "Weights" && (
              <g>
                {[0, 1, 2].map((row) =>
                  [0, 1, 2, 3].map((col) => (
                    <rect
                      key={`${row}-${col}`}
                      x={layer.x + 12 + col * 19}
                      y={layer.y + 28 + row * 12}
                      width="15"
                      height="9"
                      rx="1.5"
                      fill={
                        (row + col) % 3 === 0
                          ? YELLOW
                          : (row + col) % 2 === 0
                            ? CREAM
                            : WHITE
                      }
                      stroke={INK}
                      strokeWidth="1.1"
                    />
                  ))
                )}
              </g>
            )}
          </motion.g>
        </motion.g>
      ))}

      {/* Coastal waves at bottom */}
      {[
        {
          d: "M 14 224 Q 44 214 74 224 T 134 224 T 194 224 T 254 224 T 314 224 T 374 224 T 434 224 T 468 222",
          width: 1.9,
          dx: 8,
          dur: 4.2,
        },
        {
          d: "M 24 236 Q 58 227 92 236 T 160 236 T 228 236 T 296 236 T 364 236 T 432 236 T 466 235",
          width: 1.5,
          dx: -8,
          dur: 5.0,
        },
        {
          d: "M 42 248 Q 82 241 122 248 T 202 248 T 282 248 T 362 248 T 442 248",
          width: 1.2,
          dx: 5,
          dur: 4.6,
        },
      ].map((wave, idx) => (
        <motion.path
          key={idx}
          d={wave.d}
          stroke={INK}
          strokeWidth={wave.width}
          strokeLinecap="round"
          initial={{ pathLength: 0.2, opacity: 0 }}
          animate={{
            pathLength: 1,
            opacity: 1,
            x: [0, wave.dx, 0],
          }}
          transition={{
            pathLength: { duration: 1, ease: "easeOut" },
            opacity: { duration: 0.5 },
            x: { duration: wave.dur, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      ))}
    </svg>
  );
}

/**
 * 2. "open-source-datasets"
 * Detailed coastal village & town community silhouettes sending glowing data streams
 * into an intricate open archive/library shelf with patterned books,
 * halftone shading, and attribution markers.
 */
function OpenSourceDatasetsSvg() {
  const streams = [
    {
      d: "M 136 102 C 178 72, 214 68, 260 76",
      delay: 0.1,
      dotDelay: 0,
    },
    {
      d: "M 158 134 C 194 118, 224 114, 260 120",
      delay: 0.25,
      dotDelay: 0.6,
    },
    {
      d: "M 148 168 C 190 166, 222 162, 260 158",
      delay: 0.4,
      dotDelay: 1.2,
    },
    {
      d: "M 122 198 C 176 204, 218 198, 260 190",
      delay: 0.55,
      dotDelay: 1.8,
    },
  ];

  const shelf1Books = [
    { x: 274, w: 12, h: 40, fill: RED, pattern: "none" },
    { x: 288, w: 15, h: 44, fill: WHITE, pattern: "hatch" },
    { x: 305, w: 11, h: 37, fill: YELLOW, pattern: "none" },
    { x: 318, w: 16, h: 43, fill: CREAM, pattern: "dots" },
    { x: 336, w: 12, h: 41, fill: INK, pattern: "none" },
    { x: 350, w: 14, h: 38, fill: WHITE, pattern: "hatch" },
    { x: 366, w: 13, h: 44, fill: YELLOW, pattern: "dots" },
    { x: 381, w: 16, h: 40, fill: RED, pattern: "none" },
    { x: 400, w: 12, h: 36, fill: WHITE, pattern: "none" },
    { x: 414, w: 18, h: 42, fill: CREAM, pattern: "dots" },
  ];

  const shelf2Books = [
    { x: 274, w: 14, h: 42, fill: YELLOW, pattern: "none" },
    { x: 290, w: 11, h: 38, fill: WHITE, pattern: "dots" },
    { x: 303, w: 15, h: 44, fill: RED, pattern: "none" },
    { x: 320, w: 13, h: 39, fill: CREAM, pattern: "hatch" },
    // Open archive folio in center
    { x: 404, w: 13, h: 41, fill: INK, pattern: "none" },
    { x: 419, w: 14, h: 37, fill: YELLOW, pattern: "dots" },
  ];

  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Coastal village and town communities streaming attributed data into an open archive library"
    >
      <SharedEditorialDefs />

      {/* Coastal hill & ground halftone base */}
      <path
        d="M 16 218 Q 76 196 164 214 L 182 232 L 16 232 Z"
        fill="url(#rts-a-halftone-dark)"
      />
      <path
        d="M 16 218 Q 84 198 168 216"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Coastal palm tree & village/town silhouettes */}
      <g>
        {/* Palm tree */}
        <path
          d="M 38 206 Q 44 168 34 134"
          stroke={INK}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 34 134 Q 18 126 14 136 M 34 134 Q 24 118 36 116 M 34 134 Q 48 120 54 132 M 34 134 Q 48 138 46 148"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Village pitched-roof house */}
        <polygon
          points="46,208 46,176 66,162 86,176 86,208"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <polygon points="46,176 66,162 86,176" fill={RED} stroke={INK} strokeWidth="1.6" />
        <rect x="61" y="188" width="10" height="20" fill={INK} />

        {/* Town community hall / multi-story silhouette */}
        <rect
          x="92"
          y="138"
          width="42"
          height="72"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.7"
        />
        <rect
          x="92"
          y="138"
          width="42"
          height="72"
          fill="url(#rts-a-hatch-fine)"
        />
        {/* Windows */}
        {[0, 1, 2].map((r) =>
          [0, 1].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={100 + c * 16}
              y={148 + r * 16}
              width="9"
              height="9"
              fill={r === 0 && c === 1 ? YELLOW : CREAM}
              stroke={INK}
              strokeWidth="1.2"
            />
          ))
        )}

        {/* Harbor / coastal mast */}
        <rect
          x="140"
          y="174"
          width="26"
          height="36"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.6"
        />
        <line x1="153" y1="174" x2="153" y2="146" stroke={INK} strokeWidth="1.6" />
        <polygon
          points="153,148 168,156 153,164"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.4"
        />

        {/* Community contributor nodes */}
        {[
          { cx: 136, cy: 102, fill: RED },
          { cx: 158, cy: 134, fill: YELLOW },
          { cx: 148, cy: 168, fill: RED },
          { cx: 122, cy: 198, fill: YELLOW },
        ].map((node, i) => (
          <motion.circle
            key={i}
            cx={node.cx}
            cy={node.cy}
            r="5.5"
            fill={node.fill}
            stroke={INK}
            strokeWidth="1.6"
            animate={{ scale: [1, 1.22, 1] }}
            transition={{
              duration: 2.4,
              delay: i * 0.35,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </g>

      {/* Glowing data streams from community to archive */}
      {streams.map((s, idx) => (
        <g key={idx}>
          <motion.path
            d={s.d}
            stroke="url(#rts-a-stream-grad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 1.1, delay: s.delay, ease: "easeOut" }}
          />
          <motion.path
            d={s.d}
            stroke={INK}
            strokeWidth="1.2"
            strokeDasharray="4 6"
            strokeLinecap="round"
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
        </g>
      ))}

      {/* Intricate Open Archive / Library Shelf */}
      <motion.g
        initial={{ opacity: 0, x: 14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        {/* Outer ink shadow */}
        <rect
          x="266"
          y="36"
          width="184"
          height="196"
          rx="4"
          fill={INK}
          fillOpacity="0.14"
        />
        {/* Main bookcase frame */}
        <rect
          x="262"
          y="32"
          width="184"
          height="196"
          rx="4"
          fill={PAPER}
          stroke={INK}
          strokeWidth="2"
        />
        {/* Interior hatch backing */}
        <rect
          x="270"
          y="40"
          width="168"
          height="180"
          fill="url(#rts-a-hatch-fine)"
          stroke={INK}
          strokeWidth="1.2"
        />

        {/* Top Shelf (y=40..94) */}
        <rect
          x="270"
          y="88"
          width="168"
          height="7"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.5"
        />
        {shelf1Books.map((b, i) => (
          <g key={i}>
            <rect
              x={b.x}
              y={88 - b.h}
              width={b.w}
              height={b.h}
              rx="1"
              fill={b.fill}
              stroke={INK}
              strokeWidth="1.4"
            />
            {b.pattern === "dots" && (
              <rect
                x={b.x + 1}
                y={89 - b.h}
                width={b.w - 2}
                height={b.h - 2}
                fill="url(#rts-a-halftone-dark)"
              />
            )}
            {b.pattern === "hatch" && (
              <rect
                x={b.x + 1}
                y={89 - b.h}
                width={b.w - 2}
                height={b.h - 2}
                fill="url(#rts-a-hatch-ink)"
              />
            )}
            <line
              x1={b.x + 2}
              y1={88 - b.h + 7}
              x2={b.x + b.w - 2}
              y2={88 - b.h + 7}
              stroke={b.fill === INK ? WHITE : INK}
              strokeWidth="1"
            />
          </g>
        ))}

        {/* Middle Shelf (y=95..154) */}
        <rect
          x="270"
          y="148"
          width="168"
          height="7"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.5"
        />
        {shelf2Books.map((b, i) => (
          <g key={i}>
            <rect
              x={b.x}
              y={148 - b.h}
              width={b.w}
              height={b.h}
              rx="1"
              fill={b.fill}
              stroke={INK}
              strokeWidth="1.4"
            />
            {b.pattern === "dots" && (
              <rect
                x={b.x + 1}
                y={149 - b.h}
                width={b.w - 2}
                height={b.h - 2}
                fill="url(#rts-a-halftone-dark)"
              />
            )}
          </g>
        ))}

        {/* Open Archive Ledger on Middle Shelf */}
        <g>
          <path
            d="M 338 148 L 338 118 Q 353 114 368 122 Q 383 114 398 118 L 398 148 Q 383 144 368 148 Q 353 144 338 148 Z"
            fill={WHITE}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="368" y1="122" x2="368" y2="148" stroke={INK} strokeWidth="1.3" />
          <line x1="344" y1="127" x2="362" y2="127" stroke={RED} strokeWidth="1.3" />
          <line x1="344" y1="134" x2="360" y2="134" stroke={INK} strokeWidth="1.1" />
          <line x1="374" y1="127" x2="392" y2="127" stroke={INK} strokeWidth="1.3" />
          <line x1="374" y1="134" x2="390" y2="134" stroke={INK} strokeWidth="1.1" />
        </g>

        {/* Bottom Shelf: Attribution Markers & Provenance Seals (y=155..220) */}
        {[
          { cx: 300, cy: 186, tag: "CC", fill: YELLOW },
          { cx: 354, cy: 186, tag: "BY", fill: WHITE },
          { cx: 408, cy: 186, tag: "OS", fill: RED },
        ].map((seal, i) => (
          <motion.g
            key={seal.tag}
            animate={{ y: [0, -2.5, 0] }}
            transition={{
              duration: 2.8,
              delay: i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Ribbon tails */}
            <polygon
              points={`${seal.cx - 7},197 ${seal.cx - 10},213 ${seal.cx - 2},208 ${seal.cx},213`}
              fill={RED}
              stroke={INK}
              strokeWidth="1.2"
            />
            <polygon
              points={`${seal.cx + 7},197 ${seal.cx + 10},213 ${seal.cx + 2},208 ${seal.cx},213`}
              fill={YELLOW}
              stroke={INK}
              strokeWidth="1.2"
            />
            {/* Attribution circle */}
            <circle
              cx={seal.cx}
              cy={seal.cy}
              r="14"
              fill={seal.fill}
              stroke={INK}
              strokeWidth="1.6"
            />
            <text
              x={seal.cx}
              y={seal.cy + 3.5}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fill={seal.fill === RED ? WHITE : INK}
            >
              {seal.tag}
            </text>
          </motion.g>
        ))}
      </motion.g>
    </svg>
  );
}

/**
 * 3. "ai-sovereignty"
 * Rich Dolphin's Nose cliff & Vizag skyline with solar community hub,
 * radiating concentric signal waves, local rooftops, and a fading distant cloud gate.
 */
function AiSovereigntySvg() {
  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Dolphin's Nose cliff and Vizag skyline with a solar community hub radiating local signal waves while a distant cloud gate fades"
    >
      <SharedEditorialDefs />

      {/* Distant fading cloud gate (right) */}
      <motion.g
        animate={{ opacity: [0.62, 0.24, 0.62], scale: [1, 0.96, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "400px 84px" }}
      >
        <path
          d="M 358 106 Q 344 106 344 92 Q 344 79 357 78 Q 362 58 386 58 Q 408 58 416 74 Q 434 72 440 86 Q 446 106 426 106 Z"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {/* Gate bars inside cloud */}
        <rect
          x="380"
          y="74"
          width="32"
          height="26"
          rx="3"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.3"
          strokeDasharray="3 2"
        />
        <line x1="390" y1="74" x2="390" y2="100" stroke={INK} strokeWidth="1.2" strokeOpacity="0.6" />
        <line x1="402" y1="74" x2="402" y2="100" stroke={INK} strokeWidth="1.2" strokeOpacity="0.6" />
        <circle cx="396" cy="87" r="3" fill={RED} fillOpacity="0.6" />
      </motion.g>

      {/* Radiating concentric signal waves from Solar Community Hub (center ~166, 98) */}
      {[38, 62, 88, 114].map((r, idx) => (
        <motion.path
          key={r}
          d={`M ${166 - r * 0.85} ${98 - r * 0.5} A ${r} ${r} 0 0 1 ${166 + r * 0.85} ${98 - r * 0.5}`}
          stroke={idx % 2 === 0 ? RED : INK}
          strokeWidth={idx % 2 === 0 ? "1.8" : "1.4"}
          strokeDasharray={idx === 3 ? "4 4" : undefined}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: 1,
            opacity: [0.2, 0.85, 0.2],
            scale: [0.97, 1.02, 0.97],
          }}
          transition={{
            pathLength: { duration: 0.9, delay: idx * 0.15 },
            opacity: { duration: 3, delay: idx * 0.35, repeat: Infinity, ease: "easeInOut" },
            scale: { duration: 3, delay: idx * 0.35, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{ transformOrigin: "166px 98px" }}
        />
      ))}

      {/* Dolphin's Nose Cliff (left-center) */}
      <path
        d="M 16 230 L 24 146 L 68 118 L 136 106 L 198 110 L 236 142 L 266 196 L 288 230 Z"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M 24 146 L 68 118 L 122 108 L 96 230 L 16 230 Z"
        fill="url(#rts-a-hatch-ink)"
      />
      <path
        d="M 178 112 L 236 142 L 266 196 L 284 230 L 172 230 Z"
        fill="url(#rts-a-halftone-dark)"
      />

      {/* Solar Community Hub atop cliff */}
      <motion.g
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        {/* Community server/hub dome */}
        <rect
          x="146"
          y="88"
          width="40"
          height="24"
          rx="3"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.8"
        />
        <path
          d="M 146 88 Q 166 72 186 88 Z"
          fill={RED}
          stroke={INK}
          strokeWidth="1.6"
        />
        <motion.circle
          cx="166"
          cy="99"
          r="5"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.4"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Angled Solar Panels flanking hub */}
        <g>
          <polygon
            points="100,104 138,94 142,108 104,116"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line x1="113" y1="101" x2="117" y2="113" stroke={INK} strokeWidth="1.1" />
          <line x1="126" y1="98" x2="130" y2="110" stroke={INK} strokeWidth="1.1" />
        </g>
        <g>
          <polygon
            points="192,94 230,104 226,116 188,108"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line x1="204" y1="97" x2="200" y2="110" stroke={INK} strokeWidth="1.1" />
          <line x1="217" y1="101" x2="213" y2="113" stroke={INK} strokeWidth="1.1" />
        </g>
      </motion.g>

      {/* Vizag skyline, port crane & local rooftops */}
      <g>
        {/* Port crane silhouette */}
        <line x1="274" y1="226" x2="282" y2="176" stroke={INK} strokeWidth="1.8" />
        <line x1="282" y1="176" x2="314" y2="168" stroke={INK} strokeWidth="1.6" />
        <line x1="306" y1="170" x2="306" y2="192" stroke={INK} strokeWidth="1.2" strokeDasharray="2 2" />

        {/* Local rooftops cluster */}
        {[
          { x: 298, y: 196, w: 34, h: 32, roof: RED },
          { x: 336, y: 186, w: 38, h: 42, roof: YELLOW },
          { x: 378, y: 200, w: 32, h: 28, roof: RED },
          { x: 414, y: 190, w: 36, h: 38, roof: INK },
        ].map((b, i) => (
          <g key={i}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              fill={WHITE}
              stroke={INK}
              strokeWidth="1.6"
            />
            <polygon
              points={`${b.x - 3},${b.y} ${b.x + b.w / 2},${b.y - 12} ${b.x + b.w + 3},${b.y}`}
              fill={b.roof}
              stroke={INK}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect
              x={b.x + 8}
              y={b.y + 8}
              width="7"
              height="9"
              fill={YELLOW}
              stroke={INK}
              strokeWidth="1.1"
            />
            <rect
              x={b.x + b.w - 15}
              y={b.y + 8}
              width="7"
              height="9"
              fill={CREAM}
              stroke={INK}
              strokeWidth="1.1"
            />
          </g>
        ))}
      </g>

      {/* Coastal shoreline wave */}
      <motion.path
        d="M 16 236 Q 90 228 164 236 T 312 236 T 462 234"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
        animate={{ x: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

/**
 * 4. "llms-cpus-edge"
 * Detailed classroom/clinic desk with an everyday laptop, books, ceiling fan/breeze lines,
 * and a shrinking distant cloud turning into a glowing local offline chip/notebook.
 */
function LlmsCpusEdgeSvg() {
  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Classroom or clinic desk with laptop, books, and ceiling fan as a shrinking distant cloud transforms into a glowing local offline CPU chip"
    >
      <SharedEditorialDefs />

      {/* Ceiling fan & breeze lines (top left) */}
      <g>
        <line x1="112" y1="12" x2="112" y2="30" stroke={INK} strokeWidth="2" />
        <motion.g
          style={{ transformOrigin: "112px 32px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
        >
          <ellipse
            cx="84"
            cy="32"
            rx="24"
            ry="4.5"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.5"
          />
          <ellipse
            cx="140"
            cy="32"
            rx="24"
            ry="4.5"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.5"
          />
        </motion.g>
        <circle cx="112" cy="32" r="6" fill={YELLOW} stroke={INK} strokeWidth="1.6" />

        {/* Breeze lines */}
        {[
          { d: "M 54 54 Q 88 48 122 54 T 186 52", delay: 0 },
          { d: "M 68 68 Q 106 62 144 68 T 204 66", delay: 0.4 },
        ].map((breeze, i) => (
          <motion.path
            key={i}
            d={breeze.d}
            stroke={INK}
            strokeWidth="1.3"
            strokeDasharray="6 6"
            strokeLinecap="round"
            strokeOpacity="0.5"
            animate={{ x: [-4, 8, -4], opacity: [0.3, 0.75, 0.3] }}
            transition={{
              duration: 3,
              delay: breeze.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </g>

      {/* Classroom / Clinic Desk (left-center) */}
      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Desk legs & underside hatch */}
        <rect
          x="44"
          y="188"
          width="10"
          height="52"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.7"
        />
        <rect
          x="244"
          y="188"
          width="10"
          height="52"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.7"
        />
        <rect x="54" y="188" width="190" height="14" fill="url(#rts-a-hatch-ink)" />
        {/* Desk top */}
        <rect
          x="34"
          y="174"
          width="230"
          height="14"
          rx="2"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.9"
        />

        {/* Stacked books on left of desk */}
        <rect
          x="48"
          y="158"
          width="48"
          height="16"
          rx="2"
          fill={RED}
          stroke={INK}
          strokeWidth="1.6"
        />
        <rect
          x="52"
          y="144"
          width="42"
          height="14"
          rx="2"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.6"
        />
        <rect
          x="56"
          y="132"
          width="36"
          height="12"
          rx="2"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.5"
        />

        {/* Everyday Laptop in center of desk */}
        <rect
          x="114"
          y="108"
          width="94"
          height="60"
          rx="4"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.9"
        />
        <rect
          x="120"
          y="114"
          width="82"
          height="48"
          rx="2"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.3"
        />
        {/* Screen terminal/local AI lines */}
        <line x1="128" y1="124" x2="156" y2="124" stroke={RED} strokeWidth="2" strokeLinecap="round" />
        <line x1="128" y1="133" x2="188" y2="133" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="128" y1="142" x2="174" y2="142" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <motion.rect
          x="128"
          y="149"
          width="8"
          height="6"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1"
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.1, repeat: Infinity }}
        />
        {/* Laptop base */}
        <polygon
          points="102,174 114,168 208,168 220,174"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Pen cup / clinic clipboard */}
        <rect
          x="226"
          y="148"
          width="20"
          height="26"
          rx="2"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.6"
        />
        <line x1="232" y1="148" x2="229" y2="134" stroke={RED} strokeWidth="2" strokeLinecap="round" />
        <line x1="240" y1="148" x2="243" y2="136" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {/* Shrinking distant cloud (top right) -> glowing local offline chip/notebook (bottom right) */}
      <motion.g
        style={{ transformOrigin: "386px 56px" }}
        animate={{ scale: [1, 0.84, 1], opacity: [0.75, 0.35, 0.75] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M 352 72 Q 340 72 340 60 Q 340 49 351 48 Q 356 32 376 32 Q 394 32 401 45 Q 416 44 420 56 Q 424 72 406 72 Z"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <line x1="364" y1="42" x2="398" y2="66" stroke={RED} strokeWidth="1.8" strokeLinecap="round" />
      </motion.g>

      {/* Curved transformation arrow */}
      <motion.path
        d="M 384 82 C 384 106, 384 114, 384 130"
        stroke={INK}
        strokeWidth="1.8"
        strokeDasharray="4 4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      <polygon points="379,126 389,126 384,134" fill={INK} />

      {/* Glowing local offline CPU chip / notebook */}
      <motion.g
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.25 }}
      >
        <motion.circle
          cx="384"
          cy="182"
          r="52"
          fill="url(#rts-a-chip-glow)"
          animate={{ scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "384px 182px" }}
        />

        {/* Chip pins */}
        {[-20, -7, 7, 20].map((offset) => (
          <g key={offset}>
            <line
              x1={384 + offset}
              y1="142"
              x2={384 + offset}
              y2="152"
              stroke={INK}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1={384 + offset}
              y1="212"
              x2={384 + offset}
              y2="222"
              stroke={INK}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="344"
              y1={182 + offset}
              x2="354"
              y2={182 + offset}
              stroke={INK}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="414"
              y1={182 + offset}
              x2="424"
              y2={182 + offset}
              stroke={INK}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Chip body */}
        <rect
          x="354"
          y="152"
          width="60"
          height="60"
          rx="6"
          fill={WHITE}
          stroke={INK}
          strokeWidth="2"
        />
        <rect
          x="363"
          y="161"
          width="42"
          height="42"
          rx="3"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.5"
        />
        <text
          x="384"
          y="180"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fill={INK}
        >
          CPU
        </text>
        <text
          x="384"
          y="193"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fill={RED}
        >
          OFFLINE
        </text>
      </motion.g>
    </svg>
  );
}

/**
 * 5. "ai-for-people"
 * Rich 4-part panoramic Vizag livelihood scene:
 * schoolroom, paddy field with farmer/leaf, maternal clinic cross,
 * and coastal fishing boat illuminated by a rising golden sun.
 */
function AiForPeopleSvg() {
  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Four-part Vizag livelihood panorama: schoolroom, paddy field, maternal clinic, and coastal fishing boat illuminated by a rising golden sun"
    >
      <SharedEditorialDefs />

      {/* Rising Golden Sun & Radiating Rays */}
      <motion.g
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <circle cx="240" cy="108" r="78" fill="url(#rts-a-sun-grad)" />
        <motion.circle
          cx="240"
          cy="108"
          r="34"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.8"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "240px 108px" }}
        />
        {/* Sunbeams */}
        {[-65, -40, -15, 15, 40, 65].map((deg, i) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const x1 = 240 + Math.cos(rad) * 42;
          const y1 = 108 + Math.sin(rad) * 42;
          const x2 = 240 + Math.cos(rad) * 68;
          const y2 = 108 + Math.sin(rad) * 68;
          return (
            <motion.line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={INK}
              strokeWidth="1.4"
              strokeDasharray="3 3"
              strokeLinecap="round"
              animate={{ opacity: [0.35, 0.85, 0.35] }}
              transition={{
                duration: 2.6,
                delay: i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}
      </motion.g>

      {/* Rolling panoramic horizon */}
      <path
        d="M 16 184 Q 95 162 175 178 T 335 174 T 464 192"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* 1. Schoolroom (x=22..124) */}
      <g>
        <rect
          x="26"
          y="138"
          width="66"
          height="40"
          rx="2"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.7"
        />
        <rect x="31" y="143" width="56" height="30" fill={CREAM} />
        <text
          x="59"
          y="162"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fill={INK}
        >
          A B C
        </text>
        {/* Student desk & open book */}
        <rect
          x="36"
          y="196"
          width="50"
          height="8"
          rx="1.5"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.5"
        />
        <line x1="42" y1="204" x2="42" y2="226" stroke={INK} strokeWidth="1.6" />
        <line x1="80" y1="204" x2="80" y2="226" stroke={INK} strokeWidth="1.6" />
        {/* Student head & shoulders */}
        <circle cx="96" cy="184" r="6" fill={INK} />
        <path d="M 86 206 Q 96 192 106 206" fill={RED} stroke={INK} strokeWidth="1.4" />
      </g>

      {/* 2. Paddy field with farmer & swaying rice leaf (x=126..234) */}
      <g>
        {/* Terraced paddy ridges */}
        <path
          d="M 124 202 Q 176 190 228 202"
          stroke={INK}
          strokeWidth="1.5"
        />
        <path
          d="M 120 218 Q 176 206 232 218"
          stroke={INK}
          strokeWidth="1.5"
        />
        <path
          d="M 124 202 Q 176 190 228 202 L 232 218 Q 176 206 120 218 Z"
          fill="url(#rts-a-halftone-yellow)"
        />
        {/* Farmer silhouette in conical hat */}
        <circle cx="152" cy="176" r="5" fill={INK} />
        <polygon
          points="140,174 152,164 164,174"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.4"
        />
        <path d="M 144 198 L 148 182 L 156 182 L 160 198" fill={INK} />

        {/* Swaying paddy stalks / leaf */}
        {[184, 198, 212].map((px, i) => (
          <motion.path
            key={px}
            d={`M ${px} 214 Q ${px + 4} 192 ${px + 10} 178 M ${px} 204 Q ${px - 8} 192 ${px - 10} 184`}
            stroke={INK}
            strokeWidth="1.6"
            strokeLinecap="round"
            style={{ transformOrigin: `${px}px 214px` }}
            animate={{ rotate: [-3, 3, -3] }}
            transition={{
              duration: 3.2,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </g>

      {/* 3. Maternal Clinic Cross (x=240..344) */}
      <g>
        <polygon
          points="248,166 290,144 332,166"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <rect
          x="254"
          y="166"
          width="72"
          height="54"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.7"
        />
        {/* Bold Red Medical Cross */}
        <motion.path
          d="M 284 174 H 296 V 184 H 306 V 196 H 296 V 206 H 284 V 196 H 274 V 184 H 284 Z"
          fill={RED}
          stroke={INK}
          strokeWidth="1.4"
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "290px 190px" }}
        />
        {/* Caregiver pulse line */}
        <motion.path
          d="M 258 214 H 274 L 280 207 L 286 218 L 292 212 H 322"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.2 }}
        />
      </g>

      {/* 4. Coastal Fishing Boat (x=348..460) */}
      <g>
        <motion.g
          animate={{ y: [0, -3.5, 0], rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "406px 202px" }}
        >
          {/* Sail */}
          <polygon
            points="404,142 438,184 404,184"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line x1="404" y1="138" x2="404" y2="196" stroke={INK} strokeWidth="1.8" />
          {/* Boat hull */}
          <path
            d="M 366 196 L 446 196 L 432 214 L 378 214 Z"
            fill={RED}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Fisher silhouette */}
          <circle cx="386" cy="184" r="4.5" fill={INK} />
          <line x1="386" y1="188" x2="386" y2="196" stroke={INK} strokeWidth="2.2" />
        </motion.g>

        {/* Coastal waves under boat */}
        <motion.path
          d="M 342 222 Q 368 214 394 222 T 446 222 T 470 220"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
          animate={{ x: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M 354 234 Q 382 227 410 234 T 464 234"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinecap="round"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </g>
    </svg>
  );
}

export function RichThemeSvgA({ themeId }: { themeId: string }) {
  switch (themeId) {
    case "fully-opensource-llms":
      return <FullyOpenSourceLlmsSvg />;
    case "open-source-datasets":
      return <OpenSourceDatasetsSvg />;
    case "ai-sovereignty":
      return <AiSovereigntySvg />;
    case "llms-cpus-edge":
      return <LlmsCpusEdgeSvg />;
    case "ai-for-people":
      return <AiForPeopleSvg />;
    default:
      return null;
  }
}
