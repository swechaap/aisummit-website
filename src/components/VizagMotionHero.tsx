"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Cohesive, mouse-reactive Calendar Landscape Hero.
 * Groups related illustrated elements into interactive story clusters:
 * 1) Farm & Drone Group (hover/move tilts drone & highlights crop aid)
 * 2) Satellite & Community Learning Group (hover/move pulses beam & highlights local learning)
 */
export function VizagMotionHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [activeGroup, setActiveGroup] = useState<"farm" | "community" | null>(null);
  const [droneOffset, setDroneOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const hillsY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  const handleFarmPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setDroneOffset({ x: nx * 24, y: ny * 14 });
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full flex flex-col justify-between overflow-hidden bg-paper border-b-[1.5px] border-ink"
    >
      {/* Top Editorial Content */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-10 sm:pt-14 md:pt-16 text-center"
      >
        <motion.p
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-xs sm:text-sm text-red font-semibold tracking-wide mb-2.5"
        >
          Visakhapatnam · February 19–20
        </motion.p>

        <motion.h1
          initial={{ y: 36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ink leading-[1.04] max-w-4xl mx-auto"
        >
          Open Source AI Summit
        </motion.h1>

        <motion.p
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3.5 text-sm sm:text-lg text-graphite max-w-2xl mx-auto leading-relaxed"
        >
          Towards People-Centered AI — transparent models, open datasets, and community-owned
          technology built with farmers, students, workers, and researchers.
        </motion.p>

        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <Link href="/register" className="btn-red text-sm sm:text-base">
            Register
          </Link>
          <Link href="/cfp" className="btn-outline text-sm sm:text-base">
            Submit proposal
          </Link>
        </motion.div>
      </motion.div>

      {/* Full-Width Panoramic Landscape Story Stage */}
      <div className="relative z-10 w-full mt-6">
        <div className="relative w-full aspect-[16/7] sm:aspect-[16/5] min-h-[220px] overflow-hidden">
          {/* 1. Rolling Farm Hills, Village House & Clouds */}
          <motion.img
            src="/calendar/landscape-hills.png"
            alt="Rolling farm fields, planted rows, village house, and clouds"
            style={{ y: hillsY }}
            className="absolute inset-x-0 bottom-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
          />

          {/* Connecting Knowledge/Signal Arc */}
          <svg
            viewBox="0 0 1200 380"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <motion.path
              d="M1040,70 Q620,10 210,125"
              fill="none"
              stroke="#D91E18"
              strokeWidth={activeGroup ? 3 : 2}
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: activeGroup ? 1 : 0.75 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
            <motion.path
              d="M210,210 Q480,145 810,225"
              fill="none"
              stroke="#FFD400"
              strokeWidth={activeGroup ? 3.5 : 2.5}
              strokeDasharray="8 6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 0.3, ease: "easeInOut" }}
            />
          </svg>

          {/* GROUP 1: Interactive Farm, Water Tower, Drone & Sprinkler Cluster */}
          <div
            onMouseEnter={() => setActiveGroup("farm")}
            onMouseLeave={() => {
              setActiveGroup(null);
              setDroneOffset({ x: 0, y: 0 });
            }}
            onPointerMove={handleFarmPointer}
            className="absolute left-0 bottom-0 w-[40%] h-full cursor-pointer"
          >
            <motion.img
              src="/calendar/water-tower.png"
              alt="Village water tower"
              animate={{ scale: activeGroup === "farm" ? 1.04 : 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="absolute left-[56%] bottom-[16%] w-[22%] max-w-[104px] pointer-events-none select-none"
            />

            <motion.img
              src="/calendar/drone.png"
              alt="Agricultural monitoring drone"
              animate={{
                x: droneOffset.x,
                y: droneOffset.y - (activeGroup === "farm" ? 6 : 0),
                rotate: droneOffset.x * 0.25,
              }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="absolute left-[26%] top-[15%] w-[28%] min-w-[52px] max-w-[115px] pointer-events-none select-none"
            />

            <motion.img
              src="/calendar/sprinkler-field.png"
              alt="Sprinkler irrigating crops in the field"
              animate={{ scale: activeGroup === "farm" ? 1.06 : [1, 1.025, 1] }}
              transition={
                activeGroup === "farm"
                  ? { type: "spring", stiffness: 220, damping: 20 }
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              style={{ transformOrigin: "bottom center" }}
              className="absolute left-[6%] bottom-0 w-[64%] min-w-[120px] max-w-[265px] pointer-events-none select-none"
            />

            {activeGroup === "farm" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="hidden sm:block absolute left-[10%] top-[6%] bg-white border border-ink px-2.5 py-1 text-[11px] font-mono font-semibold text-ink shadow-[2px_2px_0_#0d0d0d]"
              >
                Open Crop &amp; Weather Aid
              </motion.div>
            )}
          </div>

          {/* GROUP 2: Interactive Satellite, Tree & Community Learning Cluster */}
          <div
            onMouseEnter={() => setActiveGroup("community")}
            onMouseLeave={() => setActiveGroup(null)}
            className="absolute right-0 bottom-0 w-[44%] h-full cursor-pointer"
          >
            <motion.img
              src="/calendar/satellite.png"
              alt="Orbiting satellite"
              animate={{
                y: activeGroup === "community" ? -10 : [0, -6, 0],
                rotate: activeGroup === "community" ? 6 : [-2.5, 2.5, -2.5],
              }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[18%] top-[4%] w-[22%] min-w-[44px] max-w-[90px] pointer-events-none select-none"
            />

            <motion.img
              src="/calendar/tree.png"
              alt="Village tree"
              animate={{ rotate: activeGroup === "community" ? 1.5 : [-0.6, 0.6, -0.6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "bottom center" }}
              className="hidden sm:block absolute right-[52%] bottom-[14%] w-[28%] max-w-[140px] pointer-events-none select-none"
            />

            <motion.img
              src="/calendar/village-learning.png"
              alt="Community elder, women, children, and youth learning together with laptops and books"
              animate={{ scale: activeGroup === "community" ? 1.03 : 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              style={{ transformOrigin: "bottom right" }}
              className="absolute right-[6%] bottom-0 w-[76%] min-w-[165px] max-w-[350px] pointer-events-none select-none"
            />

            {activeGroup === "community" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="hidden sm:block absolute right-[10%] top-[6%] bg-yellow border border-ink px-2.5 py-1 text-[11px] font-mono font-semibold text-ink shadow-[2px_2px_0_#0d0d0d]"
              >
                Telugu Learning &amp; Local Knowledge
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
