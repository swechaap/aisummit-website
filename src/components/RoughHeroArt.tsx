"use client";

import React, { useEffect, useRef } from "react";
import rough from "roughjs";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sprout,
  Sun,
  Store,
  HeartPulse,
  BookOpen,
  Anchor,
  Radio,
  Laptop,
} from "lucide-react";

const SCENES = [
  {
    id: "farm",
    label: "Agriculture",
    detail: "Crop & weather voice aid",
    icon: Sprout,
    accent: "bg-yellow",
    text: "text-ink",
  },
  {
    id: "craft",
    label: "Artisans",
    detail: "Local craft & market tools",
    icon: Store,
    accent: "bg-red",
    text: "text-white",
  },
  {
    id: "health",
    label: "Health",
    detail: "Rural care checklists",
    icon: HeartPulse,
    accent: "bg-white",
    text: "text-red",
  },
  {
    id: "edu",
    label: "Education",
    detail: "Telugu learning offline",
    icon: BookOpen,
    accent: "bg-yellow",
    text: "text-ink",
  },
  {
    id: "compute",
    label: "Local Compute",
    detail: "CPU-friendly small models",
    icon: Laptop,
    accent: "bg-ink",
    text: "text-yellow",
  },
  {
    id: "coast",
    label: "Coastal Vizag",
    detail: "Safe sea & fishing alerts",
    icon: Anchor,
    accent: "bg-red",
    text: "text-white",
  },
];

export function RoughHeroMural() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const sunY = useTransform(scrollYProgress, [0, 1], [-8, 18]);
  const hillX = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    // Clear previous drawings on StrictMode re-mount
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const rc = rough.svg(svg);

    // Subtle background diagonal paper rays
    svg.appendChild(
      rc.circle(830, 56, 74, {
        fill: "#FFD400",
        fillStyle: "hachure",
        hachureAngle: -40,
        hachureGap: 6,
        stroke: "#0D0D0D",
        strokeWidth: 1.4,
        roughness: 1.3,
      })
    );

    // Rolling Vizag hills — back layer
    svg.appendChild(
      rc.path("M-20,175 Q220,105 460,152 T980,128 L980,240 L-20,240 Z", {
        fill: "#F1EDE2",
        fillStyle: "solid",
        stroke: "#0D0D0D",
        strokeWidth: 1.4,
        roughness: 1.1,
      })
    );

    // Foreground textured field band
    svg.appendChild(
      rc.path("M-20,192 Q180,165 390,195 T780,180 T980,194 L980,240 L-20,240 Z", {
        fill: "#FFD400",
        fillStyle: "hachure",
        hachureAngle: 50,
        hachureGap: 10,
        fillWeight: 0.9,
        stroke: "#0D0D0D",
        strokeWidth: 1.2,
        roughness: 1.2,
      })
    );

    // Coastal wave lines on the right
    svg.appendChild(
      rc.path("M690,164 Q760,150 830,164 T960,158", {
        stroke: "#D91E18",
        strokeWidth: 1.8,
        roughness: 1.4,
      })
    );
    svg.appendChild(
      rc.path("M710,180 Q780,166 850,180 T960,174", {
        stroke: "#0D0D0D",
        strokeWidth: 1.3,
        roughness: 1.4,
      })
    );

    // Hand-drawn signal arcs connecting community hub
    svg.appendChild(
      rc.curve(
        [
          [110, 82],
          [260, 42],
          [480, 62],
          [690, 48],
          [815, 92],
        ],
        {
          stroke: "#D91E18",
          strokeWidth: 1.4,
          strokeLineDash: [6, 6],
          roughness: 1.3,
        }
      )
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full border-[1.5px] border-ink bg-white overflow-hidden"
    >
      {/* Top hairline halftone accent strip */}
      <div
        className="h-2 w-full bg-yellow border-b border-ink"
        style={{
          backgroundImage:
            "radial-gradient(#0d0d0d 0.85px, transparent 0.85px)",
          backgroundSize: "7px 7px",
        }}
        aria-hidden="true"
      />

      {/* Rough.js Hand-Drawn Panorama Layer */}
      <div className="relative h-56 sm:h-64 md:h-72 bg-paper">
        <motion.svg
          ref={svgRef}
          viewBox="0 0 960 240"
          preserveAspectRatio="xMidYMax slice"
          style={{ x: hillX }}
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        />

        {/* Floating Satellite / Signal Beacon */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-4 left-5 sm:top-6 sm:left-10 flex items-center gap-2 bg-white border-[1.5px] border-ink px-2.5 py-1.5 shadow-[2px_2px_0_#0d0d0d]"
        >
          <Radio className="w-4 h-4 text-red" />
          <span className="font-mono text-[11px] font-semibold text-ink">
            Open Knowledge Network
          </span>
        </motion.div>

        {/* Sun stamp */}
        <motion.div
          style={{ y: sunY }}
          className="hidden sm:flex absolute top-5 right-8 items-center justify-center w-11 h-11 rounded-full bg-yellow border-[1.5px] border-ink shadow-[2px_2px_0_#0d0d0d]"
          aria-hidden="true"
        >
          <Sun className="w-5 h-5 text-ink" />
        </motion.div>

        {/* Grounded People & Sector Stations */}
        <div className="relative z-10 h-full flex items-end px-3 sm:px-6 pb-4 sm:pb-5">
          <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {SCENES.map((scene, idx) => {
              const Icon = scene.icon;
              return (
                <motion.div
                  key={scene.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -5 }}
                  className="bg-white border-[1.5px] border-ink p-2.5 sm:p-3 shadow-[3px_3px_0_#0d0d0d] flex flex-col gap-1.5"
                >
                  <div
                    className={`w-8 h-8 border border-ink flex items-center justify-center ${scene.accent} ${scene.text}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-display text-xs sm:text-sm font-bold text-ink">
                      {scene.label}
                    </p>
                    <p className="text-[11px] text-graphite hidden sm:block">
                      {scene.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
