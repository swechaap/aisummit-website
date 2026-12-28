"use client";

import React, { useEffect, useRef } from "react";
import rough from "roughjs";
import { motion } from "framer-motion";
import {
  BookOpen,
  Library,
  Radio,
  Cpu,
  Users,
  Wrench,
  Clock,
  ShieldCheck,
  Cog,
  Scale,
  ArrowUpRight,
} from "lucide-react";

interface SceneProps {
  themeId: string;
  active: boolean;
}

const THEME_VISUALS: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    secondary: string;
    fill: string;
    hachure: string;
    angle: number;
    tag: string;
    activeTag: string;
  }
> = {
  "fully-opensource-llms": {
    icon: BookOpen,
    secondary: "Code · Data · Weights",
    fill: "#FFD400",
    hachure: "#0D0D0D",
    angle: -40,
    tag: "4 open layers",
    activeTag: "Open to inspect",
  },
  "open-source-datasets": {
    icon: Library,
    secondary: "Community stories & dialects",
    fill: "#F1EDE2",
    hachure: "#D91E18",
    angle: 45,
    tag: "Attributed corpus",
    activeTag: "Shared with credit",
  },
  "ai-sovereignty": {
    icon: Radio,
    secondary: "Local neighborhood hub",
    fill: "#FFD400",
    hachure: "#D91E18",
    angle: 15,
    tag: "Local control",
    activeTag: "No vendor lock-in",
  },
  "llms-cpus-edge": {
    icon: Cpu,
    secondary: "Runs on everyday laptops",
    fill: "#F1EDE2",
    hachure: "#0D0D0D",
    angle: -20,
    tag: "Low-power ready",
    activeTag: "Works offline",
  },
  "ai-for-people": {
    icon: Users,
    secondary: "School · Field · Clinic · Coast",
    fill: "#FFD400",
    hachure: "#0D0D0D",
    angle: 60,
    tag: "Everyday utility",
    activeTag: "Human first",
  },
  "llms-tinkering": {
    icon: Wrench,
    secondary: "Craft & local experiments",
    fill: "#F1EDE2",
    hachure: "#D91E18",
    angle: -55,
    tag: "Maker bench",
    activeTag: "Built to remix",
  },
  "agents-automation": {
    icon: Clock,
    secondary: "Less drudgery, more rest",
    fill: "#FFD400",
    hachure: "#0D0D0D",
    angle: 30,
    tag: "Workflow aid",
    activeTag: "Time returned",
  },
  "ai-safety-guardrails": {
    icon: ShieldCheck,
    secondary: "People keep the final say",
    fill: "#F1EDE2",
    hachure: "#D91E18",
    angle: -35,
    tag: "Human review",
    activeTag: "Accountable",
  },
  "opensource-hardware-robotics": {
    icon: Cog,
    secondary: "Open blueprints & sensors",
    fill: "#FFD400",
    hachure: "#0D0D0D",
    angle: 0,
    tag: "Right to repair",
    activeTag: "Fix at home",
  },
  "policy-governance-regulation": {
    icon: Scale,
    secondary: "Public rules in daylight",
    fill: "#F1EDE2",
    hachure: "#0D0D0D",
    angle: 70,
    tag: "Civic charter",
    activeTag: "Open oversight",
  },
};

export function ThemeScene({ themeId, active }: SceneProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const meta = THEME_VISUALS[themeId] ?? THEME_VISUALS["ai-for-people"];
  const Icon = meta.icon;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const rc = rough.svg(svg);

    // Subtle hand-drawn diagonal risograph block
    svg.appendChild(
      rc.rectangle(16, 14, 108, 76, {
        fill: meta.fill,
        fillStyle: "hachure",
        hachureAngle: meta.angle,
        hachureGap: 6,
        fillWeight: 1.1,
        stroke: "#0D0D0D",
        strokeWidth: 1.3,
        roughness: 1.25,
      })
    );

    // Accent ring on the right
    svg.appendChild(
      rc.circle(262, 52, 58, {
        fill: active ? "#FFD400" : "#FFFFFF",
        fillStyle: "cross-hatch",
        hachureGap: 7,
        stroke: meta.hachure,
        strokeWidth: 1.3,
        roughness: 1.2,
      })
    );

    // Connecting hand-drawn arc
    svg.appendChild(
      rc.curve(
        [
          [124, 52],
          [178, active ? 28 : 42],
          [232, 52],
        ],
        {
          stroke: active ? "#D91E18" : "#0D0D0D",
          strokeWidth: 1.6,
          strokeLineDash: active ? undefined : [5, 5],
          roughness: 1.1,
        }
      )
    );
  }, [active, meta.angle, meta.fill, meta.hachure]);

  return (
    <div className="relative w-full h-28 bg-paper border border-ink overflow-hidden">
      <svg
        ref={svgRef}
        viewBox="0 0 320 104"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        aria-hidden="true"
      />

      {/* Crisp Icon Medallion */}
      <motion.div
        animate={{
          rotate: active ? -4 : 0,
          scale: active ? 1.08 : 1,
        }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className={`absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 border-[1.5px] border-ink flex items-center justify-center shadow-[3px_3px_0_#0d0d0d] ${
          active ? "bg-red text-white" : "bg-white text-ink"
        }`}
      >
        <Icon className="w-6 h-6" />
      </motion.div>

      {/* Right State Label */}
      <motion.div
        animate={{ y: active ? -2 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white border border-ink px-2.5 py-1.5 shadow-[2px_2px_0_#0d0d0d] flex items-center gap-1.5"
      >
        <span className="font-mono text-[11px] font-semibold text-ink whitespace-nowrap">
          {active ? meta.activeTag : meta.tag}
        </span>
        <ArrowUpRight className={`w-3.5 h-3.5 ${active ? "text-red" : "text-graphite"}`} />
      </motion.div>
    </div>
  );
}
