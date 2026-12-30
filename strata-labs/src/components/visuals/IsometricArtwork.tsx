"use client";

import { motion } from "framer-motion";

/**
 * Interactive 3D Isometric Layered Platform Stack (Mekari Platform & AI inspired).
 * Clicking or syncing `activeLayer` (0..3) physically elevates & illuminates that layer in 3D space!
 */
export function IsometricPlatformStack({
  activeLayer,
  onSelectLayer,
}: {
  activeLayer: number;
  onSelectLayer: (idx: number) => void;
}) {
  // Visual order from top slab to bottom slab:
  // Top (layer 3): Profit & AI Copilot
  // Upper-mid (layer 2): ServeCore POS Hub (Core)
  // Lower-mid (layer 1): MarginLab 3-Pillar HPP
  // Bottom (layer 0): Menu Digital AI & QRIS
  const slabs = [
    {
      idx: 0,
      baseY: 250,
      label: "MENU AI & QRIS",
      fillTop: "url(#slabAmberTop)",
      fillSide: "#E2E5F5",
      activeTop: "url(#slabIndigoTop)",
      activeSide: "#3730A3",
      accent: "#D97706",
    },
    {
      idx: 1,
      baseY: 196,
      label: "MARGINLAB HPP",
      fillTop: "url(#slabEmeraldTop)",
      fillSide: "#D9EFE6",
      activeTop: "url(#slabIndigoTop)",
      activeSide: "#3730A3",
      accent: "#059669",
    },
    {
      idx: 2,
      baseY: 142,
      label: "SERVECORE POS",
      fillTop: "url(#slabCoreTop)",
      fillSide: "#C7CCEE",
      activeTop: "url(#slabIndigoTop)",
      activeSide: "#3730A3",
      accent: "#4F46E5",
    },
    {
      idx: 3,
      baseY: 88,
      label: "PROFIT & AI COPILOT",
      fillTop: "url(#slabSkyTop)",
      fillSide: "#DCE4F7",
      activeTop: "url(#slabIndigoTop)",
      activeSide: "#3730A3",
      accent: "#0284C7",
    },
  ];

  return (
    <svg
      viewBox="0 0 460 360"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Arsitektur Platform 3D Isometrik Strata Labs"
    >
      <defs>
        <radialGradient id="isoFloorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#6366F1" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="slabIndigoTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="55%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#3730A3" />
        </linearGradient>

        <linearGradient id="slabCoreTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EEF0FF" />
          <stop offset="100%" stopColor="#DFE3FC" />
        </linearGradient>

        <linearGradient id="slabEmeraldTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="100%" stopColor="#D1FAE5" />
        </linearGradient>

        <linearGradient id="slabAmberTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#F3F4FC" />
        </linearGradient>

        <linearGradient id="slabSkyTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0F9FF" />
          <stop offset="100%" stopColor="#E6EEFF" />
        </linearGradient>

        <linearGradient id="beamVertical" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#4F46E5" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0.9" />
        </linearGradient>

        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Subtle Isometric Dot Matrix Floor */}
      <ellipse cx="230" cy="312" rx="160" ry="38" fill="url(#isoFloorShadow)" />

      {/* Vertical Data Spine Connecting All 4 Layers */}
      <line
        x1="230"
        y1="62"
        x2="230"
        y2="275"
        stroke="url(#beamVertical)"
        strokeWidth="2.5"
        strokeDasharray="5 5"
      />

      {/* Animated Rising Data Pulse Orbs */}
      {[0, 1.3].map((delay) => (
        <motion.circle
          key={delay}
          cx="230"
          r="4"
          fill="#10B981"
          filter="url(#softGlow)"
          initial={{ cy: 268, opacity: 0 }}
          animate={{ cy: [268, 72], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 2.6,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Render Bottom-to-Top So Isometric Painter's Order Is Exact */}
      {slabs.map((slab) => {
        const isActive = activeLayer === slab.idx;
        const liftY = isActive ? -10 : 0;

        return (
          <motion.g
            key={slab.idx}
            animate={{ y: liftY }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onClick={() => onSelectLayer(slab.idx)}
            className="cursor-pointer"
          >
            {/* Isometric Left Thickness Wall */}
            <path
              d={`M 96 ${slab.baseY} L 230 ${slab.baseY + 56} L 230 ${slab.baseY + 72} L 96 ${slab.baseY + 16} Z`}
              fill={isActive ? "#312E81" : slab.fillSide}
              opacity={isActive ? 0.96 : 0.85}
            />

            {/* Isometric Right Thickness Wall */}
            <path
              d={`M 364 ${slab.baseY} L 230 ${slab.baseY + 56} L 230 ${slab.baseY + 72} L 364 ${slab.baseY + 16} Z`}
              fill={isActive ? slab.activeSide : "#CBD0E6"}
              opacity={isActive ? 0.98 : 0.8}
            />

            {/* Isometric Top Diamond Surface */}
            <path
              d={`M 230 ${slab.baseY - 56} L 364 ${slab.baseY} L 230 ${slab.baseY + 56} L 96 ${slab.baseY} Z`}
              fill={isActive ? slab.activeTop : slab.fillTop}
              stroke={isActive ? "#818CF8" : "#D4D8EC"}
              strokeWidth={isActive ? 1.8 : 1.1}
            />

            {/* Subtle Inner Glass Frame */}
            <path
              d={`M 230 ${slab.baseY - 40} L 326 ${slab.baseY} L 230 ${slab.baseY + 40} L 134 ${slab.baseY} Z`}
              fill="none"
              stroke={isActive ? "rgba(255,255,255,0.28)" : "rgba(79,70,229,0.12)"}
              strokeWidth="1"
            />

            {/* Floating Layer Emblem & Crisp Isometric Micro-Tiles */}
            <circle
              cx="230"
              cy={slab.baseY}
              r={isActive ? 14 : 11}
              fill={isActive ? "rgba(255,255,255,0.18)" : "#FFFFFF"}
              stroke={isActive ? "#A5B4FC" : "#DCE0F2"}
              strokeWidth="1.2"
            />
            <circle
              cx="230"
              cy={slab.baseY}
              r="4.5"
              fill={isActive ? "#34D399" : slab.accent}
            />

            {/* Mini Decorative Nodes Left & Right on Slab */}
            <circle
              cx="166"
              cy={slab.baseY}
              r="3.2"
              fill={isActive ? "rgba(255,255,255,0.55)" : "#A5B4FC"}
            />
            <circle
              cx="294"
              cy={slab.baseY}
              r="3.2"
              fill={isActive ? "#34D399" : "#6EE7B7"}
            />

            {/* Crisp Right Callout Connector + Badge Pill */}
            <line
              x1="364"
              y1={slab.baseY}
              x2="384"
              y2={slab.baseY}
              stroke={isActive ? "#4F46E5" : "#D4D8EC"}
              strokeWidth={isActive ? 2 : 1.2}
            />
            <circle
              cx="386"
              cy={slab.baseY}
              r={isActive ? 4 : 3}
              fill={isActive ? "#4F46E5" : "#CBD0E6"}
            />
          </motion.g>
        );
      })}

      {/* Floating Top Emerald Sparkle Halo */}
      <motion.g
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle
          cx="230"
          cy="32"
          r="15"
          fill="#EEF2FF"
          stroke="#C7D2FE"
          strokeWidth="1.2"
        />
        <path
          d="M230 23 L232.6 29.4 L239 32 L232.6 34.6 L230 41 L227.4 34.6 L221 32 L227.4 29.4 Z"
          fill="#4F46E5"
        />
      </motion.g>
    </svg>
  );
}

/**
 * 3D Isometric Encrypted Shield & Private Cloud Database Cylinder (For Security Bento Card).
 */
export function IsometricSecurityVault() {
  return (
    <svg
      viewBox="0 0 320 230"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Ilustrasi 3D Enkripsi TLS dan Database Privat"
    >
      <defs>
        <radialGradient id="secShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vaultCyl" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EEF2FF" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCE0F9" />
        </linearGradient>
        <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="60%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
        <linearGradient id="ringEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#10B981" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#6366F1" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="202" rx="112" ry="20" fill="url(#secShadow)" />

      {/* Outer Orbiting TLS 1.3 Encryption Ring */}
      <ellipse
        cx="160"
        cy="148"
        rx="116"
        ry="34"
        fill="none"
        stroke="url(#ringEmerald)"
        strokeWidth="2"
        strokeDasharray="6 6"
      />

      {/* 3D Stacked Private Cloud Database Cylinder */}
      {[158, 128, 98].map((y, idx) => (
        <g key={y}>
          <path
            d={`M 96 ${y} L 96 ${y + 22} A 64 20 0 0 0 224 ${y + 22} L 224 ${y} Z`}
            fill="url(#vaultCyl)"
            stroke="#C7D2FE"
            strokeWidth="1.2"
          />
          <ellipse
            cx="160"
            cy={y}
            rx="64"
            ry="20"
            fill={idx === 2 ? "#EEF2FF" : "#F8F9FF"}
            stroke="#A5B4FC"
            strokeWidth="1.2"
          />
          <circle cx="118" cy={y + 12} r="3" fill="#10B981" />
          <circle cx="129" cy={y + 14} r="2.5" fill="#6366F1" opacity="0.6" />
        </g>
      ))}

      {/* Elevated 3D Royal-Indigo Shield + White Padlock */}
      <motion.g
        animate={{ y: [-3, 3, -3] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M 160 22 L 214 44 V 96 C 214 134 189 160 160 172 C 131 160 106 134 106 96 V 44 Z"
          fill="url(#shieldGrad)"
          stroke="#A5B4FC"
          strokeWidth="1.8"
        />
        {/* Glossy Inner Shield Highlight */}
        <path
          d="M 160 32 L 204 50 V 94 C 204 126 184 148 160 159 C 136 148 116 126 116 94 V 50 Z"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />
        {/* Minimal White Padlock */}
        <path
          d="M 147 92 V 82 A 13 13 0 0 1 173 82 V 92"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <rect
          x="140"
          y="91"
          width="40"
          height="32"
          rx="8"
          fill="#FFFFFF"
        />
        <circle cx="160" cy="105" r="4" fill="#4F46E5" />
        <rect x="158.2" y="107" width="3.6" height="8" rx="1.8" fill="#4F46E5" />
      </motion.g>

      {/* Floating Emerald Verification Orbs */}
      <motion.g
        animate={{ y: [2, -4, 2] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="254" cy="76" r="14" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.4" />
        <path
          d="M248 76.5 L252.2 80.5 L260.5 72"
          fill="none"
          stroke="#059669"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
      <motion.g
        animate={{ y: [-2, 4, -2] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="64" cy="108" r="12" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.4" />
        <circle cx="64" cy="108" r="4.5" fill="#4F46E5" />
      </motion.g>
    </svg>
  );
}

/**
 * 3D Isometric Profit & Cashflow Growth Visual (For Wide Bento Card).
 */
export function IsometricAnalyticsDashboard() {
  const bars = [
    { x: 64, h: 38, color: "#A5B4FC" },
    { x: 96, h: 56, color: "#818CF8" },
    { x: 128, h: 72, color: "#6366F1" },
    { x: 160, h: 92, color: "#4F46E5" },
    { x: 192, h: 112, color: "#10B981" },
  ];

  return (
    <svg
      viewBox="0 0 280 185"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Ilustrasi 3D Analitik Profit dan Arus Kas"
    >
      <defs>
        <linearGradient id="dashBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F6FF" />
          <stop offset="100%" stopColor="#ECFDF5" />
        </linearGradient>
        <linearGradient id="trendCurve" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      {/* Tilted Frosted Dashboard Card */}
      <rect
        x="24"
        y="18"
        width="228"
        height="148"
        rx="20"
        fill="url(#dashBg)"
        stroke="#DCE0F5"
        strokeWidth="1.4"
      />
      <rect
        x="36"
        y="30"
        width="204"
        height="124"
        rx="14"
        fill="#FFFFFF"
        stroke="#ECEEF8"
        strokeWidth="1"
      />

      {/* Horizontal Grid Hairlines */}
      {[56, 86, 116, 140].map((y) => (
        <line
          key={y}
          x1="48"
          y1={y}
          x2="228"
          y2={y}
          stroke="#F1F2F7"
          strokeWidth="1"
        />
      ))}

      {/* Ascending 3D-Styled Bars */}
      {bars.map((bar, i) => (
        <motion.rect
          key={bar.x}
          x={bar.x}
          y={140 - bar.h}
          width="20"
          height={bar.h}
          rx="6"
          fill={bar.color}
          initial={{ scaleY: 0.4, opacity: 0.7 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true }}
          style={{ transformOrigin: `${bar.x + 10}px 140px` }}
          transition={{ duration: 0.55, delay: i * 0.08 }}
        />
      ))}

      {/* Smooth Upward Profit Curve */}
      <motion.path
        d="M 56 122 Q 112 104 148 76 T 218 38"
        fill="none"
        stroke="url(#trendCurve)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />

      {/* Glowing Peak Dot */}
      <circle cx="218" cy="38" r="6" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />

      {/* Floating Mini AI Sparkle Badge Top-Left */}
      <motion.g
        animate={{ y: [-2, 2, -2] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x="10"
          y="8"
          width="34"
          height="34"
          rx="11"
          fill="#4F46E5"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M27 17 L29.2 22.8 L35 25 L29.2 27.2 L27 33 L24.8 27.2 L19 25 L24.8 22.8 Z"
          fill="#FFFFFF"
        />
      </motion.g>
    </svg>
  );
}
