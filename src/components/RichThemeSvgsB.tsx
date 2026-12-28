"use client";

import { motion } from "framer-motion";

const INK = "#0D0D0D";
const YELLOW = "#FFD400";
const RED = "#D91E18";
const WHITE = "#FFFFFF";
const CREAM = "#F1EDE2";
const PAPER = "#FAF8F3";

function LlmsTinkeringSvg() {
  const loomCells = [
    { x: 294, y: 86, colors: [YELLOW, RED, WHITE, YELLOW] },
    { x: 312, y: 86, colors: [RED, WHITE, YELLOW, RED] },
    { x: 330, y: 86, colors: [WHITE, YELLOW, RED, WHITE] },
    { x: 348, y: 86, colors: [YELLOW, RED, WHITE, YELLOW] },
    { x: 294, y: 104, colors: [WHITE, YELLOW, RED, WHITE] },
    { x: 312, y: 104, colors: [YELLOW, RED, WHITE, YELLOW] },
    { x: 330, y: 104, colors: [RED, WHITE, YELLOW, RED] },
    { x: 348, y: 104, colors: [WHITE, YELLOW, RED, WHITE] },
    { x: 294, y: 122, colors: [RED, WHITE, YELLOW, RED] },
    { x: 312, y: 122, colors: [WHITE, YELLOW, RED, WHITE] },
    { x: 330, y: 122, colors: [YELLOW, RED, WHITE, YELLOW] },
    { x: 348, y: 122, colors: [RED, WHITE, YELLOW, RED] },
  ];

  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Artisan veranda workbench with handloom weave, sketchbook, tuning dials, and floating prompt ribbons"
    >
      <defs>
        <pattern id="dots-llms" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill={INK} fillOpacity="0.16" />
        </pattern>
        <pattern id="hatch-llms" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1.2" strokeOpacity="0.22" />
        </pattern>
      </defs>

      {/* Veranda architectural arches in background */}
      <motion.g
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <path
          d="M36 196 V74 C36 42 78 42 78 74 V196"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.6"
        />
        <path
          d="M96 196 V66 C96 34 156 34 156 66 V196"
          fill="url(#dots-llms)"
          stroke={INK}
          strokeWidth="1.6"
        />
        <path
          d="M396 196 V72 C396 42 444 42 444 72 V196"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.6"
        />
        {/* Veranda railing & floor line */}
        <line x1="20" y1="196" x2="460" y2="196" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="36" y1="148" x2="444" y2="148" stroke={INK} strokeWidth="1.4" strokeDasharray="4 4" />
      </motion.g>

      {/* Potted veranda palm silhouette on left */}
      <motion.g
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <path d="M54 196 L48 172 H72 L66 196 Z" fill={RED} stroke={INK} strokeWidth="1.6" />
        <motion.path
          d="M60 172 C58 148 44 134 32 128 C46 138 54 152 58 172"
          fill={INK}
          animate={{ rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "60px 172px" }}
        />
        <motion.path
          d="M60 172 C62 146 76 132 88 126 C74 136 66 150 62 172"
          fill={INK}
          animate={{ rotate: [1.5, -1.5, 1.5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "60px 172px" }}
        />
      </motion.g>

      {/* Workbench body & under-shadow */}
      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15 }}
      >
        <polygon points="88,186 392,186 378,228 102,228" fill="url(#hatch-llms)" />
        <rect x="84" y="176" width="312" height="14" rx="2" fill={PAPER} stroke={INK} strokeWidth="1.8" />
        <rect x="98" y="190" width="14" height="44" fill={CREAM} stroke={INK} strokeWidth="1.6" />
        <rect x="368" y="190" width="14" height="44" fill={CREAM} stroke={INK} strokeWidth="1.6" />
        {/* Lower shelf */}
        <rect x="112" y="212" width="256" height="8" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
      </motion.g>

      {/* Tuning dials console on workbench front-left */}
      <motion.g
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        <rect x="96" y="142" width="76" height="34" rx="4" fill={WHITE} stroke={INK} strokeWidth="1.7" />
        <circle cx="116" cy="159" r="10" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
        <motion.line
          x1="116"
          y1="159"
          x2="116"
          y2="151"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
          animate={{ rotate: [0, 75, -35, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "116px 159px" }}
        />
        <circle cx="144" cy="159" r="10" fill={CREAM} stroke={INK} strokeWidth="1.5" />
        <motion.line
          x1="144"
          y1="159"
          x2="151"
          y2="159"
          stroke={RED}
          strokeWidth="1.8"
          strokeLinecap="round"
          animate={{ rotate: [0, -110, 45, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "144px 159px" }}
        />
        <circle cx="164" cy="151" r="2.5" fill={RED} stroke={INK} strokeWidth="1" />
        <circle cx="164" cy="164" r="2.5" fill={YELLOW} stroke={INK} strokeWidth="1" />
      </motion.g>

      {/* Open sketchbook on workbench center */}
      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3 }}
      >
        {/* Left & right pages */}
        <path
          d="M182 156 C198 152 214 154 224 160 V176 C214 172 198 172 182 175 Z"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.6"
        />
        <path
          d="M266 156 C250 152 234 154 224 160 V176 C234 172 250 172 266 175 Z"
          fill={PAPER}
          stroke={INK}
          strokeWidth="1.6"
        />
        {/* Animated sketch strokes */}
        <motion.path
          d="M190 163 Q204 157 216 164"
          stroke={RED}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        />
        <motion.path
          d="M232 165 Q245 157 258 163"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.7 }}
        />
      </motion.g>

      {/* Handloom frame with shifting geometric weave patterns */}
      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
      >
        {/* Frame posts */}
        <rect x="282" y="68" width="8" height="108" fill={PAPER} stroke={INK} strokeWidth="1.7" />
        <rect x="372" y="68" width="8" height="108" fill={PAPER} stroke={INK} strokeWidth="1.7" />
        <rect x="276" y="64" width="110" height="10" rx="2" fill={YELLOW} stroke={INK} strokeWidth="1.7" />
        <rect x="280" y="152" width="102" height="8" fill={CREAM} stroke={INK} strokeWidth="1.5" />

        {/* Warp threads */}
        {[294, 306, 318, 330, 342, 354, 366].map((wx) => (
          <line key={wx} x1={wx} y1="74" x2={wx} y2="152" stroke={INK} strokeWidth="1" strokeOpacity="0.45" />
        ))}

        {/* Geometric weave grid shifting colors */}
        {loomCells.map((cell, idx) => (
          <motion.polygon
            key={`${cell.x}-${cell.y}`}
            points={`${cell.x + 9},${cell.y} ${cell.x + 18},${cell.y + 9} ${cell.x + 9},${cell.y + 18} ${cell.x},${cell.y + 9}`}
            stroke={INK}
            strokeWidth="1.3"
            animate={{ fill: cell.colors }}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              delay: (idx % 4) * 0.35,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Gliding shuttle */}
        <motion.g
          animate={{ x: [-12, 16, -12] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M312 144 L344 144 L350 148 L344 152 L312 152 L306 148 Z"
            fill={RED}
            stroke={INK}
            strokeWidth="1.4"
          />
          <circle cx="328" cy="148" r="2" fill={YELLOW} />
        </motion.g>
      </motion.g>

      {/* Floating prompt & idea ribbons rising from sketchbook & loom */}
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.path
          d="M206 146 C194 122 232 108 214 82 C202 66 226 52 246 48"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.4 }}
        />
        <motion.path
          d="M236 144 C252 118 228 96 254 74 C268 62 284 52 302 44"
          stroke={RED}
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.6 }}
        />
        {/* Floating idea tags along ribbons */}
        <motion.rect
          x="196"
          y="96"
          width="26"
          height="12"
          rx="6"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.5"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="244"
          y="64"
          width="32"
          height="13"
          rx="6.5"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.5"
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Spark star */}
        <motion.path
          d="M248 34 L251 41 L258 44 L251 47 L248 54 L245 47 L238 44 L245 41 Z"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.3"
          animate={{ scale: [0.9, 1.15, 0.9], rotate: [0, 15, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "248px 44px" }}
        />
      </motion.g>
    </svg>
  );
}

function AgentsAutomationSvg() {
  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Vizag harbor gantry crane lifting cargo blocks while workers relax by a steaming tea stall at sunset"
    >
      <defs>
        <pattern id="dots-agents" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill={RED} fillOpacity="0.22" />
        </pattern>
        <pattern id="hatch-agents" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1.2" strokeOpacity="0.2" />
        </pattern>
      </defs>

      {/* Setting sun & halftone sunset aura */}
      <motion.g
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="258" cy="144" r="56" fill="url(#dots-agents)" />
        <path
          d="M214 156 A44 44 0 0 1 302 156 Z"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.7"
        />
        <path
          d="M230 156 A28 28 0 0 1 286 156 Z"
          fill={RED}
          fillOpacity="0.85"
          stroke={INK}
          strokeWidth="1.4"
        />
      </motion.g>

      {/* Harbor horizon & water ripples */}
      <line x1="16" y1="156" x2="464" y2="156" stroke={INK} strokeWidth="1.6" />
      <motion.path
        d="M170 166 Q190 162 210 166 T250 166 T290 166"
        stroke={INK}
        strokeWidth="1.4"
        strokeLinecap="round"
        animate={{ x: [-6, 6, -6] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M196 176 Q216 172 236 176 T276 176"
        stroke={RED}
        strokeWidth="1.4"
        strokeLinecap="round"
        animate={{ x: [6, -6, 6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Cargo dock deck */}
      <rect x="24" y="188" width="432" height="22" fill={PAPER} stroke={INK} strokeWidth="1.8" />
      <rect x="24" y="210" width="432" height="14" fill="url(#hatch-agents)" stroke={INK} strokeWidth="1.5" />

      {/* Gantry crane structure */}
      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Legs */}
        <path d="M58 188 L76 62 H92 L78 188 Z" fill={CREAM} stroke={INK} strokeWidth="1.7" />
        <path d="M168 188 L150 62 H166 L186 188 Z" fill={CREAM} stroke={INK} strokeWidth="1.7" />
        {/* Lattice cross-bracing */}
        <line x1="69" y1="138" x2="177" y2="138" stroke={INK} strokeWidth="1.5" />
        <line x1="74" y1="98" x2="170" y2="98" stroke={INK} strokeWidth="1.5" />
        <line x1="74" y1="98" x2="177" y2="138" stroke={INK} strokeWidth="1.3" />
        <line x1="170" y1="98" x2="69" y2="138" stroke={INK} strokeWidth="1.3" />
        {/* Overhead boom */}
        <rect x="34" y="48" width="212" height="14" rx="2" fill={RED} stroke={INK} strokeWidth="1.8" />
        {/* Operator cab */}
        <rect x="92" y="64" width="28" height="20" rx="2" fill={YELLOW} stroke={INK} strokeWidth="1.6" />
        <rect x="97" y="68" width="12" height="9" fill={WHITE} stroke={INK} strokeWidth="1.2" />
      </motion.g>

      {/* Animated trolley & lifted cargo block */}
      <motion.g
        animate={{ x: [0, 56, 56, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="116" y="42" width="24" height="10" rx="2" fill={INK} />
        <motion.line
          x1="128"
          y1="52"
          x2="128"
          y2="112"
          stroke={INK}
          strokeWidth="1.6"
          animate={{ y2: [112, 92, 126, 112] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.g
          animate={{ y: [0, -20, 14, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="110" y="112" width="36" height="24" rx="2" fill={YELLOW} stroke={INK} strokeWidth="1.7" />
          <line x1="118" y1="112" x2="118" y2="136" stroke={INK} strokeWidth="1.3" />
          <line x1="138" y1="112" x2="138" y2="136" stroke={INK} strokeWidth="1.3" />
        </motion.g>
      </motion.g>

      {/* Sorted structured cargo stack on dock */}
      <g>
        <rect x="198" y="164" width="34" height="24" fill={WHITE} stroke={INK} strokeWidth="1.6" />
        <rect x="234" y="164" width="34" height="24" fill={YELLOW} stroke={INK} strokeWidth="1.6" />
        <rect x="216" y="140" width="34" height="24" fill={RED} stroke={INK} strokeWidth="1.6" />
        <circle cx="233" cy="152" r="4" fill={WHITE} stroke={INK} strokeWidth="1.2" />
      </g>

      {/* Coastal tea stall & relaxing workers on right */}
      <motion.g
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* Stall posts & corrugated awning */}
        <line x1="322" y1="126" x2="322" y2="188" stroke={INK} strokeWidth="1.8" />
        <line x1="422" y1="126" x2="422" y2="188" stroke={INK} strokeWidth="1.8" />
        <polygon points="310,126 436,118 430,134 314,134" fill={YELLOW} stroke={INK} strokeWidth="1.7" />
        {/* Counter */}
        <rect x="330" y="156" width="84" height="32" fill={PAPER} stroke={INK} strokeWidth="1.7" />
        {/* Kettle & tea glasses */}
        <ellipse cx="352" cy="149" rx="10" ry="7" fill={RED} stroke={INK} strokeWidth="1.5" />
        <path d="M362 147 L369 143" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <rect x="380" y="147" width="8" height="9" fill={WHITE} stroke={INK} strokeWidth="1.3" />
        <rect x="394" y="147" width="8" height="9" fill={WHITE} stroke={INK} strokeWidth="1.3" />

        {/* Rising steam curls */}
        <motion.path
          d="M352 138 C348 130 356 126 352 118"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinecap="round"
          animate={{ y: [0, -6, -12], opacity: [0.2, 0.85, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.path
          d="M384 142 C380 135 388 131 384 124"
          stroke={INK}
          strokeWidth="1.3"
          strokeLinecap="round"
          animate={{ y: [0, -5, -10], opacity: [0.2, 0.8, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: 0.7, ease: "easeOut" }}
        />

        {/* Relaxing worker silhouettes */}
        <circle cx="304" cy="154" r="6" fill={INK} />
        <path d="M294 188 L297 162 H311 L314 188 Z" fill={INK} />
        <circle cx="440" cy="156" r="6" fill={INK} />
        <path d="M430 188 L433 164 H447 L450 188 Z" fill={INK} />
      </motion.g>
    </svg>
  );
}

function AiSafetyGuardrailsSvg() {
  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Bay of Bengal breakwater and lighthouse calming turbulent red waves into parallel yellow and ink lines"
    >
      <defs>
        <pattern id="dots-safety" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill={RED} fillOpacity="0.28" />
        </pattern>
        <pattern id="hatch-safety" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1.3" strokeOpacity="0.22" />
        </pattern>
      </defs>

      {/* Turbulent red waves on the left */}
      <motion.g
        animate={{ y: [-3, 3, -3], x: [-2, 3, -2] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M16 142 C42 96 74 166 106 112 C128 74 152 132 174 114 V212 H16 Z"
          fill="url(#dots-safety)"
        />
        <path
          d="M16 154 C44 106 76 174 112 118 C134 84 158 138 178 122 L178 216 H16 Z"
          fill={RED}
          fillOpacity="0.88"
          stroke={INK}
          strokeWidth="1.8"
        />
        <path
          d="M16 178 C52 146 84 192 122 152 C146 128 164 162 178 152"
          stroke={INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M28 196 C66 174 104 204 146 178"
          stroke={WHITE}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Lighthouse & stepped breakwater wall */}
      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Stepped breakwater blocks */}
        <polygon points="168,216 184,132 232,132 248,216" fill={PAPER} stroke={INK} strokeWidth="1.9" />
        <polygon points="184,132 208,132 208,216 168,216" fill="url(#hatch-safety)" />
        <rect x="160" y="210" width="98" height="12" fill={CREAM} stroke={INK} strokeWidth="1.7" />

        {/* Lighthouse tower */}
        <polygon points="190,132 196,58 220,58 226,132" fill={WHITE} stroke={INK} strokeWidth="1.8" />
        <polygon points="193,96 223,96 225,114 191,114" fill={RED} stroke={INK} strokeWidth="1.5" />
        <polygon points="195,68 221,68 222,82 194,82" fill={RED} stroke={INK} strokeWidth="1.5" />
        {/* Lantern room & dome */}
        <rect x="194" y="42" width="28" height="16" fill={YELLOW} stroke={INK} strokeWidth="1.7" />
        <path d="M190 42 L208 28 L226 42 Z" fill={INK} />

        {/* Sweeping lighthouse beam */}
        <motion.polygon
          points="222,48 456,22 456,78 222,54"
          fill={YELLOW}
          fillOpacity="0.26"
          animate={{ opacity: [0.18, 0.42, 0.18] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.g>

      {/* Protective human-review emblem on breakwater */}
      <motion.g
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        <motion.path
          d="M208 144 L228 152 V170 C228 184 208 194 208 194 C208 194 188 184 188 170 V152 Z"
          fill={YELLOW}
          stroke={INK}
          strokeWidth="1.8"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "208px 168px" }}
        />
        {/* Human-eye / oversight glyph */}
        <path
          d="M195 168 C200 161 216 161 221 168 C216 175 200 175 195 168 Z"
          fill={WHITE}
          stroke={INK}
          strokeWidth="1.5"
        />
        <circle cx="208" cy="168" r="3.5" fill={RED} stroke={INK} strokeWidth="1.3" />
      </motion.g>

      {/* Calm parallel yellow & ink lines to the right */}
      <g>
        {[
          { y: 146, color: INK, delay: 0.3 },
          { y: 158, color: YELLOW, delay: 0.4 },
          { y: 170, color: INK, delay: 0.5 },
          { y: 182, color: YELLOW, delay: 0.6 },
          { y: 194, color: INK, delay: 0.7 },
          { y: 206, color: YELLOW, delay: 0.8 },
        ].map((line, i) => (
          <motion.path
            key={line.y}
            d={`M252 ${line.y} C310 ${line.y - 2} 380 ${line.y + 2} 458 ${line.y}`}
            stroke={line.color}
            strokeWidth={i % 2 === 1 ? "3.2" : "1.8"}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1, x: [0, 4, 0] }}
            transition={{
              pathLength: { duration: 1.1, delay: line.delay },
              x: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
            }}
          />
        ))}
      </g>
    </svg>
  );
}

function OpensourceHardwareRoboticsSvg() {
  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Open-hardware drafting table with unrolling blueprint, rotating gear rings, solar moisture sensor, and modular parts"
    >
      <defs>
        <pattern id="dots-hw" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill={INK} fillOpacity="0.18" />
        </pattern>
        <pattern id="hatch-hw" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1.2" strokeOpacity="0.2" />
        </pattern>
      </defs>

      {/* Drafting table frame & trestle legs */}
      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <polygon points="48,202 432,202 414,236 66,236" fill="url(#hatch-hw)" />
        <rect x="40" y="54" width="400" height="148" rx="4" fill={PAPER} stroke={INK} strokeWidth="1.8" />
        <rect x="64" y="202" width="14" height="36" fill={CREAM} stroke={INK} strokeWidth="1.6" />
        <rect x="402" y="202" width="14" height="36" fill={CREAM} stroke={INK} strokeWidth="1.6" />
      </motion.g>

      {/* Unrolling blueprint sheet */}
      <motion.g
        initial={{ scaleX: 0.35, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
        style={{ transformOrigin: "72px 128px" }}
      >
        <rect x="72" y="72" width="268" height="112" fill={WHITE} stroke={INK} strokeWidth="1.6" />
        <rect x="72" y="72" width="268" height="112" fill="url(#dots-hw)" />
        {/* Rolled scroll edge on right */}
        <ellipse cx="340" cy="128" rx="8" ry="56" fill={YELLOW} stroke={INK} strokeWidth="1.6" />
        <ellipse cx="340" cy="128" rx="3" ry="48" fill={CREAM} stroke={INK} strokeWidth="1.2" />
      </motion.g>

      {/* Concentric rotating gear & compass rings */}
      <g>
        <motion.circle
          cx="206"
          cy="128"
          r="42"
          stroke={INK}
          strokeWidth="1.8"
          strokeDasharray="8 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "206px 128px" }}
        />
        <motion.circle
          cx="206"
          cy="128"
          r="28"
          stroke={RED}
          strokeWidth="2"
          strokeDasharray="12 5"
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "206px 128px" }}
        />
        <circle cx="206" cy="128" r="14" fill={YELLOW} stroke={INK} strokeWidth="1.6" />
        <circle cx="206" cy="128" r="4.5" fill={INK} />
        {/* Compass crosshair */}
        <line x1="154" y1="128" x2="258" y2="128" stroke={INK} strokeWidth="1" strokeDasharray="3 3" />
        <line x1="206" y1="78" x2="206" y2="178" stroke={INK} strokeWidth="1" strokeDasharray="3 3" />
      </g>

      {/* Modular repairable parts on left */}
      <motion.g
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.3 }}
      >
        <rect x="88" y="88" width="44" height="30" rx="3" fill={YELLOW} stroke={INK} strokeWidth="1.5" />
        <circle cx="96" cy="96" r="2.2" fill={INK} />
        <circle cx="124" cy="96" r="2.2" fill={INK} />
        <circle cx="96" cy="110" r="2.2" fill={INK} />
        <circle cx="124" cy="110" r="2.2" fill={INK} />
        <rect x="102" y="96" width="16" height="14" fill={WHITE} stroke={INK} strokeWidth="1.3" />
        {/* Hex nut & wrench */}
        <polygon points="104,138 114,138 119,147 114,156 104,156 99,147" fill={RED} stroke={INK} strokeWidth="1.5" />
        <circle cx="109" cy="147" r="3.5" fill={WHITE} stroke={INK} strokeWidth="1.2" />
        <path
          d="M126 164 L152 146"
          stroke={INK}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Solar moisture sensor module on right */}
      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        {/* Solar panel */}
        <polygon points="366,92 422,82 414,116 358,126" fill={INK} stroke={INK} strokeWidth="1.7" />
        <line x1="384" y1="89" x2="376" y2="123" stroke={YELLOW} strokeWidth="1.3" />
        <line x1="404" y1="85" x2="396" y2="119" stroke={YELLOW} strokeWidth="1.3" />
        <line x1="362" y1="109" x2="418" y2="99" stroke={YELLOW} strokeWidth="1.3" />
        {/* Sensor stem & soil probes */}
        <rect x="382" y="122" width="12" height="34" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <line x1="385" y1="156" x2="385" y2="186" stroke={RED} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="391" y1="156" x2="391" y2="186" stroke={RED} strokeWidth="2.2" strokeLinecap="round" />
        {/* Pulsing telemetry arcs */}
        <motion.path
          d="M378 72 Q390 62 402 72"
          stroke={RED}
          strokeWidth="1.6"
          strokeLinecap="round"
          animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M372 64 Q390 50 408 64"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={{ opacity: [0.1, 0.85, 0.1], y: [0, -4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: 0.3, ease: "easeInOut" }}
        />
      </motion.g>
    </svg>
  );
}

function PolicyGovernanceRegulationSvg() {
  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto max-h-[300px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Open-air community hall with drawn curtains, rising columns, balanced scale beam, and unfolding public charter scroll"
    >
      <defs>
        <pattern id="dots-policy" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill={INK} fillOpacity="0.16" />
        </pattern>
        <pattern id="hatch-policy" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke={INK} strokeWidth="1.2" strokeOpacity="0.22" />
        </pattern>
      </defs>

      {/* Open-air hall cornice & rising columns */}
      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <rect x="34" y="28" width="412" height="12" fill={PAPER} stroke={INK} strokeWidth="1.8" />
        <rect x="46" y="40" width="388" height="8" fill={YELLOW} stroke={INK} strokeWidth="1.5" />

        {/* Left & right fluted columns */}
        {[64, 114, 344, 394].map((cx) => (
          <g key={cx}>
            <rect x={cx} y="48" width="22" height="148" fill={PAPER} stroke={INK} strokeWidth="1.6" />
            <line x1={cx + 7} y1="54" x2={cx + 7} y2="190" stroke={INK} strokeWidth="1" strokeOpacity="0.45" />
            <line x1={cx + 15} y1="54" x2={cx + 15} y2="190" stroke={INK} strokeWidth="1" strokeOpacity="0.45" />
            <rect x={cx - 4} y="48" width="30" height="8" fill="url(#hatch-policy)" stroke={INK} strokeWidth="1.4" />
            <rect x={cx - 4} y="188" width="30" height="8" fill={CREAM} stroke={INK} strokeWidth="1.4" />
          </g>
        ))}
      </motion.g>

      {/* Drawn red curtains framing the hall */}
      <motion.g
        initial={{ scaleX: 1.15 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <path
          d="M42 48 H108 C94 96 76 132 42 186 Z"
          fill={RED}
          stroke={INK}
          strokeWidth="1.7"
        />
        <path
          d="M438 48 H372 C386 96 404 132 438 186 Z"
          fill={RED}
          stroke={INK}
          strokeWidth="1.7"
        />
      </motion.g>

      {/* Balanced scale beam in center */}
      <g>
        <rect x="234" y="64" width="12" height="88" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <polygon points="224,152 256,152 248,140 232,140" fill={INK} />
        <motion.g
          animate={{ rotate: [-2.5, 2.5, -2.5] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "240px 72px" }}
        >
          <rect x="176" y="68" width="128" height="7" rx="3" fill={YELLOW} stroke={INK} strokeWidth="1.6" />
          <circle cx="240" cy="72" r="5" fill={RED} stroke={INK} strokeWidth="1.5" />
          {/* Left pan */}
          <line x1="184" y1="75" x2="172" y2="108" stroke={INK} strokeWidth="1.3" />
          <line x1="184" y1="75" x2="196" y2="108" stroke={INK} strokeWidth="1.3" />
          <path d="M168 108 H200 C196 118 172 118 168 108 Z" fill={WHITE} stroke={INK} strokeWidth="1.5" />
          {/* Right pan */}
          <line x1="296" y1="75" x2="284" y2="108" stroke={INK} strokeWidth="1.3" />
          <line x1="296" y1="75" x2="308" y2="108" stroke={INK} strokeWidth="1.3" />
          <path d="M280 108 H312 C308 118 284 118 280 108 Z" fill={WHITE} stroke={INK} strokeWidth="1.5" />
        </motion.g>
      </g>

      {/* Round-table gathering & silhouettes */}
      <g>
        <ellipse cx="240" cy="186" rx="112" ry="26" fill="url(#dots-policy)" stroke={INK} strokeWidth="1.8" />
        {[154, 194, 286, 326].map((px, idx) => (
          <motion.g
            key={px}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, delay: idx * 0.4, ease: "easeInOut" }}
          >
            <circle cx={px} cy="152" r="7" fill={INK} />
            <path d={`M${px - 10} 178 C${px - 8} 162 ${px + 8} 162 ${px + 10} 178 Z`} fill={INK} />
          </motion.g>
        ))}
      </g>

      {/* Unfolding public charter scroll in foreground */}
      <motion.g
        initial={{ scaleX: 0.4, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.25, ease: "easeOut" }}
        style={{ transformOrigin: "240px 214px" }}
      >
        <rect x="174" y="196" width="132" height="42" rx="3" fill={WHITE} stroke={INK} strokeWidth="1.7" />
        <rect x="166" y="194" width="10" height="46" rx="5" fill={YELLOW} stroke={INK} strokeWidth="1.6" />
        <rect x="304" y="194" width="10" height="46" rx="5" fill={YELLOW} stroke={INK} strokeWidth="1.6" />
        {/* Charter lines drawing on */}
        <motion.line
          x1="188"
          y1="208"
          x2="262"
          y2="208"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
        />
        <motion.line
          x1="188"
          y1="218"
          x2="254"
          y2="218"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.75 }}
        />
        <motion.line
          x1="188"
          y1="228"
          x2="240"
          y2="228"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.9 }}
        />
        {/* Red seal */}
        <circle cx="282" cy="218" r="9" fill={RED} stroke={INK} strokeWidth="1.5" />
        <circle cx="282" cy="218" r="3.5" fill={YELLOW} />
      </motion.g>
    </svg>
  );
}

export function RichThemeSvgB({ themeId }: { themeId: string }) {
  switch (themeId) {
    case "llms-tinkering":
      return <LlmsTinkeringSvg />;
    case "agents-automation":
      return <AgentsAutomationSvg />;
    case "ai-safety-guardrails":
      return <AiSafetyGuardrailsSvg />;
    case "opensource-hardware-robotics":
      return <OpensourceHardwareRoboticsSvg />;
    case "policy-governance-regulation":
      return <PolicyGovernanceRegulationSvg />;
    default:
      return null;
  }
}
