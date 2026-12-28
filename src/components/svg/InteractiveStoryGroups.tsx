"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const PAPER = "#FAF8F3";
const YELLOW = "#FFD400";
const RED = "#D91E18";
const INK = "#0D0D0D";
const WHITE = "#FFFFFF";
const CREAM = "#F1EDE2";

export interface StoryGroupProps {
  className?: string;
}

/**
 * 1. AiBotAssistantGroup
 * Friendly open-source AI helper bot + speech bubble that tilts toward the mouse
 * on hover, blinks/pulses its yellow visor, and displays "Telugu Voice & Open Models".
 */
export function AiBotAssistantGroup({
  className = "w-full max-w-[260px]",
}: StoryGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 20, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const tiltRotate = useTransform(smoothX, [-1, 1], [-7, 7]);
  const headShiftX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const headShiftY = useTransform(smoothY, [-1, 1], [-4, 4]);
  const bubbleShiftX = useTransform(smoothX, [-1, 1], [3, -3]);
  const bubbleShiftY = useTransform(smoothY, [-1, 1], [2, -2]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex flex-col items-center select-none cursor-pointer ${className}`}
    >
      <svg
        viewBox="0 0 220 170"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Friendly open-source AI helper bot with speech bubble: Telugu Voice & Open Models"
      >
        {/* Soft warm-paper ground shadow (no card border) */}
        <motion.ellipse
          cx="86"
          cy="152"
          rx="42"
          ry="6"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.5"
          strokeDasharray="3 3"
          animate={{ scaleX: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.25 }}
          style={{ transformOrigin: "86px 152px" }}
        />

        {/* Bot Group - tilts toward mouse */}
        <motion.g
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotate: tiltRotate,
                  x: headShiftX,
                  y: headShiftY,
                  transformOrigin: "86px 136px",
                }
          }
        >
          {/* Antenna */}
          <line
            x1="86"
            y1="38"
            x2="86"
            y2="20"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <motion.circle
            cx="86"
            cy="16"
            r="5"
            fill={hovered ? YELLOW : RED}
            stroke={INK}
            strokeWidth="1.5"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: hovered ? [1, 1.25, 1] : [1, 1.08, 1] }
            }
            transition={{ duration: hovered ? 0.9 : 2.2, repeat: Infinity }}
            style={{ transformOrigin: "86px 16px" }}
          />

          {/* Side audio/ear pods */}
          <rect
            x="38"
            y="58"
            width="8"
            height="22"
            rx="3"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.5"
          />
          <rect
            x="126"
            y="58"
            width="8"
            height="22"
            rx="3"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.5"
          />

          {/* Bot Head */}
          <rect
            x="46"
            y="38"
            width="80"
            height="56"
            rx="12"
            fill={WHITE}
            stroke={INK}
            strokeWidth="1.5"
          />

          {/* Visor background */}
          <rect
            x="55"
            y="49"
            width="62"
            height="28"
            rx="7"
            fill={INK}
            stroke={INK}
            strokeWidth="1.5"
          />

          {/* Blinking / pulsing yellow visor eyes & glow */}
          <motion.rect
            x="58"
            y="52"
            width="56"
            height="22"
            rx="5"
            fill={YELLOW}
            animate={
              prefersReducedMotion
                ? { opacity: hovered ? 1 : 0.85 }
                : {
                    opacity: hovered ? [0.85, 1, 0.85] : [0.7, 0.95, 0.7],
                  }
            }
            transition={{ duration: hovered ? 1.1 : 2.4, repeat: Infinity }}
          />

          {/* Visor eyes (blink via scaleY) */}
          <motion.g
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scaleY: [1, 1, 0.12, 1, 1],
                  }
            }
            transition={{
              duration: hovered ? 2.1 : 3.8,
              times: [0, 0.45, 0.5, 0.55, 1],
              repeat: Infinity,
            }}
            style={{ transformOrigin: "86px 63px" }}
          >
            <rect x="69" y="58" width="8" height="10" rx="3" fill={INK} />
            <rect x="95" y="58" width="8" height="10" rx="3" fill={INK} />
          </motion.g>

          {/* Friendly mouth line */}
          <path
            d="M78 84 Q86 89 94 84"
            fill="none"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Neck */}
          <rect
            x="77"
            y="94"
            width="18"
            height="8"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.5"
          />

          {/* Torso */}
          <path
            d="M54 102 H118 A8 8 0 0 1 126 110 V134 A8 8 0 0 1 118 142 H54 A8 8 0 0 1 46 134 V110 A8 8 0 0 1 54 102 Z"
            fill={PAPER}
            stroke={INK}
            strokeWidth="1.5"
          />

          {/* Open-source badge on chest */}
          <circle
            cx="86"
            cy="122"
            r="10"
            fill={hovered ? YELLOW : WHITE}
            stroke={INK}
            strokeWidth="1.5"
          />
          <circle
            cx="86"
            cy="122"
            r="4"
            fill={RED}
            stroke={INK}
            strokeWidth="1.5"
          />

          {/* Helper arms */}
          <path
            d="M46 112 C36 112 34 124 40 130"
            fill="none"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <motion.path
            d="M126 112 C136 112 140 104 142 96"
            fill="none"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={
              prefersReducedMotion
                ? undefined
                : hovered
                  ? { rotate: [0, -10, 8, 0] }
                  : { rotate: 0 }
            }
            transition={{ duration: 0.9, repeat: hovered ? Infinity : 0 }}
            style={{ transformOrigin: "126px 112px" }}
          />
        </motion.g>

        {/* Speech Bubble */}
        <motion.g
          style={
            prefersReducedMotion
              ? undefined
              : { x: bubbleShiftX, y: bubbleShiftY }
          }
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <path
            d="M138 24 H206 A8 8 0 0 1 214 32 V62 A8 8 0 0 1 206 70 H158 L142 82 L146 70 H138 A8 8 0 0 1 130 62 V32 A8 8 0 0 1 138 24 Z"
            fill={WHITE}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Voice waveform bars inside speech bubble */}
          {[
            { x: 147, hIdle: 8, hHover: 18 },
            { x: 156, hIdle: 16, hHover: 24 },
            { x: 165, hIdle: 11, hHover: 20 },
            { x: 174, hIdle: 19, hHover: 26 },
            { x: 183, hIdle: 12, hHover: 18 },
            { x: 192, hIdle: 9, hHover: 14 },
          ].map((bar, idx) => (
            <motion.rect
              key={bar.x}
              x={bar.x}
              y={47 - bar.hIdle / 2}
              width="4"
              rx="2"
              height={bar.hIdle}
              fill={idx % 2 === 0 ? RED : YELLOW}
              stroke={INK}
              strokeWidth="1.5"
              animate={
                prefersReducedMotion
                  ? undefined
                  : hovered
                    ? {
                        height: [bar.hIdle, bar.hHover, bar.hIdle],
                        y: [
                          47 - bar.hIdle / 2,
                          47 - bar.hHover / 2,
                          47 - bar.hIdle / 2,
                        ],
                      }
                    : { height: bar.hIdle, y: 47 - bar.hIdle / 2 }
              }
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                repeat: hovered ? Infinity : 0,
              }}
            />
          ))}
        </motion.g>
      </svg>

      <p className="mt-1.5 text-center font-mono text-xs font-semibold tracking-tight text-[#0D0D0D]">
        Telugu Voice &amp; Open Models
      </p>
    </motion.div>
  );
}

/**
 * 2. CoastalBoatGroup
 * Visakhapatnam coastal boat + wave lines + lighthouse signal that rocks gently
 * on hover and illuminates safe-wave arcs.
 */
export function CoastalBoatGroup({
  className = "w-full max-w-[280px]",
}: StoryGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const beamTilt = useTransform(smoothX, [-1, 1], [-5, 5]);
  const waveShift = useTransform(smoothX, [-1, 1], [-4, 4]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
  };

  const handlePointerLeave = () => {
    setHovered(false);
    pointerX.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-flex flex-col items-center select-none cursor-pointer ${className}`}
    >
      <svg
        viewBox="0 0 240 165"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Visakhapatnam coastal boat with lighthouse signal and safe-wave arcs"
      >
        {/* Lighthouse Beam Cone (illuminates on hover) */}
        <motion.g
          style={
            prefersReducedMotion
              ? undefined
              : { rotate: beamTilt, transformOrigin: "190px 44px" }
          }
        >
          <motion.polygon
            points="186,44 36,16 36,78"
            fill={YELLOW}
            initial={{ opacity: 0.14 }}
            animate={{ opacity: hovered ? 0.42 : 0.14 }}
            transition={{ duration: 0.3 }}
          />
        </motion.g>

        {/* Safe-Wave Arcs radiating from lighthouse */}
        {[20, 32, 44].map((radius, idx) => (
          <motion.path
            key={radius}
            d={`M ${190 - radius} 44 A ${radius} ${radius} 0 0 0 ${190 - radius * 0.45} ${44 + radius * 0.88}`}
            fill="none"
            stroke={idx === 1 ? RED : YELLOW}
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={
              prefersReducedMotion
                ? { opacity: hovered ? 1 : 0.25 }
                : hovered
                  ? { opacity: [0.35, 1, 0.35] }
                  : { opacity: 0.22 }
            }
            transition={{
              duration: 1.4,
              delay: idx * 0.22,
              repeat: hovered ? Infinity : 0,
            }}
          />
        ))}

        {/* Coastal Headland Rock */}
        <path
          d="M158 124 Q174 108 194 112 Q214 110 226 124 Z"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Lighthouse Tower */}
        <g>
          <polygon
            points="180,113 184,50 196,50 200,113"
            fill={WHITE}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Red editorial stripes */}
          <polygon
            points="182.5,84 183.3,70 196.7,70 197.5,84"
            fill={RED}
            stroke={INK}
            strokeWidth="1.5"
          />
          <polygon
            points="181,106 181.6,96 198.4,96 199,106"
            fill={RED}
            stroke={INK}
            strokeWidth="1.5"
          />
          {/* Lantern gallery */}
          <rect
            x="181"
            y="47"
            width="18"
            height="4"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.5"
          />
          <motion.rect
            x="184"
            y="36"
            width="12"
            height="11"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.5"
            animate={{ fillOpacity: hovered ? 1 : 0.7 }}
            transition={{ duration: 0.25 }}
          />
          {/* Lighthouse cap */}
          <polygon
            points="181,36 190,27 199,36"
            fill={RED}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Visakhapatnam Coastal Boat - rocks gently on hover */}
        <motion.g
          animate={
            prefersReducedMotion
              ? undefined
              : hovered
                ? { rotate: [-2.8, 2.8, -2.8], y: [0, -2.5, 0] }
                : { rotate: 0, y: 0 }
          }
          transition={{
            duration: 2.2,
            repeat: hovered ? Infinity : 0,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "82px 116px" }}
        >
          {/* Mast & Pennant */}
          <line
            x1="82"
            y1="90"
            x2="82"
            y2="54"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <polygon
            points="82,55 102,61 82,67"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Cabin */}
          <rect
            x="64"
            y="88"
            width="34"
            height="18"
            rx="2"
            fill={WHITE}
            stroke={INK}
            strokeWidth="1.5"
          />
          <rect
            x="70"
            y="93"
            width="9"
            height="7"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.5"
          />
          <rect
            x="83"
            y="93"
            width="9"
            height="7"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.5"
          />

          {/* Boat Hull */}
          <path
            d="M32 106 H134 L120 124 H46 Z"
            fill={WHITE}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Red Hull Trim */}
          <path
            d="M37 112 H129 L125 117 H41 Z"
            fill={RED}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Layered Coastal Wave Lines */}
        <motion.g
          style={prefersReducedMotion ? undefined : { x: waveShift }}
        >
          <path
            d="M14 125 Q32 118 50 125 T86 125 T122 125 T158 125 T194 125 T228 125"
            fill="none"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <motion.path
            d="M22 135 Q40 129 58 135 T94 135 T130 135 T166 135 T202 135"
            fill="none"
            stroke={hovered ? YELLOW : INK}
            strokeWidth="1.5"
            strokeLinecap="round"
            transition={{ duration: 0.25 }}
          />
          <path
            d="M38 145 Q56 140 74 145 T110 145 T146 145 T182 145"
            fill="none"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>

      <p className="mt-1.5 text-center font-mono text-xs font-semibold tracking-tight text-[#0D0D0D]">
        Coastal Early-Warning
      </p>
    </motion.div>
  );
}

/**
 * 3. SolarNodeGroup
 * Community solar panel + local server box that brightens its yellow solar cells
 * and lights up local connection lines on mouse hover.
 */
export function SolarNodeGroup({
  className = "w-full max-w-[270px]",
}: StoryGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 200, damping: 22 });
  const sunRotate = useTransform(smoothX, [-1, 1], [-12, 12]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
  };

  const handlePointerLeave = () => {
    setHovered(false);
    pointerX.set(0);
  };

  const solarCells = [
    { x: 30, y: 66 },
    { x: 52, y: 66 },
    { x: 74, y: 66 },
    { x: 26, y: 82 },
    { x: 48, y: 82 },
    { x: 70, y: 82 },
  ];

  return (
    <motion.div
      ref={containerRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex flex-col items-center select-none cursor-pointer ${className}`}
    >
      <svg
        viewBox="0 0 230 165"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Community solar panel powering a local server box"
      >
        {/* Sun icon above panel */}
        <motion.g
          style={
            prefersReducedMotion
              ? undefined
              : { rotate: sunRotate, transformOrigin: "44px 30px" }
          }
        >
          <motion.circle
            cx="44"
            cy="30"
            r="10"
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.5"
            animate={{ scale: hovered ? 1.12 : 1 }}
            transition={{ duration: 0.25 }}
            style={{ transformOrigin: "44px 30px" }}
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 44 + Math.cos(rad) * 14;
            const y1 = 30 + Math.sin(rad) * 14;
            const x2 = 44 + Math.cos(rad) * (hovered ? 20 : 17);
            const y2 = 30 + Math.sin(rad) * (hovered ? 20 : 17);
            return (
              <line
                key={angle}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={INK}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            );
          })}
        </motion.g>

        {/* Ground baseline */}
        <line
          x1="20"
          y1="142"
          x2="210"
          y2="142"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Solar Panel Mount */}
        <line
          x1="58"
          y1="102"
          x2="58"
          y2="142"
          stroke={INK}
          strokeWidth="1.5"
        />
        <line
          x1="44"
          y1="142"
          x2="72"
          y2="142"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Solar Panel Frame */}
        <polygon
          points="24,60 100,60 92,102 16,102"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Yellow Solar Cells (brighten on hover) */}
        {solarCells.map((cell, idx) => (
          <motion.polygon
            key={`${cell.x}-${cell.y}`}
            points={`${cell.x},${cell.y} ${cell.x + 18},${cell.y} ${cell.x + 15},${cell.y + 12} ${cell.x - 3},${cell.y + 12}`}
            fill={YELLOW}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
            animate={{
              fillOpacity: hovered ? 1 : 0.42,
            }}
            transition={{
              duration: 0.25,
              delay: hovered ? idx * 0.04 : 0,
            }}
          />
        ))}

        {/* Local Connection Lines (solar -> server box -> community) */}
        <path
          d="M66 122 H132"
          fill="none"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Lit energy pulse along connection line on hover */}
        <motion.path
          d="M66 122 H132"
          fill="none"
          stroke={YELLOW}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="10 10"
          animate={
            prefersReducedMotion
              ? { opacity: hovered ? 1 : 0 }
              : hovered
                ? { opacity: 1, strokeDashoffset: [20, 0] }
                : { opacity: 0 }
          }
          transition={{
            opacity: { duration: 0.2 },
            strokeDashoffset: {
              duration: 0.7,
              repeat: hovered ? Infinity : 0,
              ease: "linear",
            },
          }}
        />

        {/* Upper mesh link line */}
        <path
          d="M96 86 C116 86 116 106 132 106"
          fill="none"
          stroke={INK}
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <motion.path
          d="M96 86 C116 86 116 106 132 106"
          fill="none"
          stroke={RED}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: hovered ? 1 : 0,
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Local Server Box */}
        <g>
          {/* Mini mesh antenna on server */}
          <line
            x1="184"
            y1="72"
            x2="184"
            y2="52"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <motion.circle
            cx="184"
            cy="49"
            r="3.5"
            fill={hovered ? YELLOW : RED}
            stroke={INK}
            strokeWidth="1.5"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: hovered ? [1, 1.3, 1] : 1 }
            }
            transition={{ duration: 1, repeat: hovered ? Infinity : 0 }}
            style={{ transformOrigin: "184px 49px" }}
          />

          {/* Server chassis */}
          <rect
            x="132"
            y="72"
            width="66"
            height="70"
            rx="4"
            fill={WHITE}
            stroke={INK}
            strokeWidth="1.5"
          />

          {/* Server rack blades */}
          {[82, 102, 122].map((y, idx) => (
            <g key={y}>
              <rect
                x="140"
                y={y}
                width="50"
                height="12"
                rx="2"
                fill={CREAM}
                stroke={INK}
                strokeWidth="1.5"
              />
              {/* Status LED */}
              <motion.circle
                cx="148"
                cy={y + 6}
                r="2.5"
                fill={idx === 0 ? RED : YELLOW}
                stroke={INK}
                strokeWidth="1.5"
                animate={{
                  opacity: hovered ? [0.5, 1, 0.5] : 0.75,
                }}
                transition={{
                  duration: 0.9,
                  delay: idx * 0.18,
                  repeat: hovered ? Infinity : 0,
                }}
              />
              {/* Vent slits */}
              <line
                x1="164"
                y1={y + 6}
                x2="182"
                y2={y + 6}
                stroke={INK}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </svg>

      <p className="mt-1.5 text-center font-mono text-xs font-semibold tracking-tight text-[#0D0D0D]">
        Solar Edge Nodes
      </p>
    </motion.div>
  );
}
