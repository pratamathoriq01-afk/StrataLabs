"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";

export interface PlatformLayerLabel {
  tag: string;
  title: string;
  metric: string;
}

/**
 * Interactive 3D Isometric Layered Platform Stack with crisp right-aligned callout cards
 * and recognizable vector icons inside each slab so every layer is immediately clear.
 */
export function IsometricPlatformStack({
  activeLayer,
  onSelectLayer,
  labels,
}: {
  activeLayer: number;
  onSelectLayer: (idx: number) => void;
  labels: PlatformLayerLabel[];
}) {
  const { dir } = useLanguage();
  const isRtl = dir === "rtl";
  const cx = 178;
  const rx = 122; // half-width of isometric diamond
  const ry = 50; // half-height of isometric diamond

  const slabs = [
    {
      idx: 0,
      baseY: 256,
      fillTop: "url(#slabAmberTop)",
      fillSide: "#E2E5F5",
      activeTop: "url(#slabIndigoTop)",
      activeSide: "#3730A3",
      accent: "#D97706",
    },
    {
      idx: 1,
      baseY: 202,
      fillTop: "url(#slabEmeraldTop)",
      fillSide: "#D9EFE6",
      activeTop: "url(#slabIndigoTop)",
      activeSide: "#3730A3",
      accent: "#059669",
    },
    {
      idx: 2,
      baseY: 148,
      fillTop: "url(#slabCoreTop)",
      fillSide: "#C7CCEE",
      activeTop: "url(#slabIndigoTop)",
      activeSide: "#3730A3",
      accent: "#4F46E5",
    },
    {
      idx: 3,
      baseY: 94,
      fillTop: "url(#slabSkyTop)",
      fillSide: "#DCE4F7",
      activeTop: "url(#slabIndigoTop)",
      activeSide: "#3730A3",
      accent: "#0284C7",
    },
  ];

  const renderSlabIcon = (idx: number, y: number, isActive: boolean) => {
    const stroke = isActive ? "#FFFFFF" : slabs[idx]?.accent ?? "#4F46E5";
    switch (idx) {
      case 0: // QR / Menu Grid
        return (
          <g stroke={stroke} strokeWidth="1.6" fill="none">
            <rect x={cx - 6} y={y - 6} width="5" height="5" rx="1" />
            <rect x={cx + 1} y={y - 6} width="5" height="5" rx="1" />
            <rect x={cx - 6} y={y + 1} width="5" height="5" rx="1" />
            <circle cx={cx + 3.5} cy={y + 3.5} r="2" fill={stroke} stroke="none" />
          </g>
        );
      case 1: // 3-Pillar Costing Bars
        return (
          <g fill={stroke}>
            <rect x={cx - 6.5} y={y + 1} width="3.2" height="5.5" rx="1" />
            <rect x={cx - 1.6} y={y - 2.5} width="3.2" height="9" rx="1" />
            <rect x={cx + 3.3} y={y - 5.5} width="3.2" height="12" rx="1" />
          </g>
        );
      case 2: // POS Hub Terminal
        return (
          <g stroke={stroke} strokeWidth="1.6" fill="none" strokeLinecap="round">
            <rect x={cx - 6.5} y={y - 6} width="13" height="12" rx="2.5" />
            <line x1={cx - 3.5} y1={y - 1.5} x2={cx + 3.5} y2={y - 1.5} />
            <line x1={cx - 3.5} y1={y + 2.2} x2={cx + 1.5} y2={y + 2.2} />
          </g>
        );
      default: // AI Sparkle
        return (
          <path
            d={`M ${cx} ${y - 7} L ${cx + 2} ${y - 2} L ${cx + 7} ${y} L ${cx + 2} ${y + 2} L ${cx} ${y + 7} L ${cx - 2} ${y + 2} L ${cx - 7} ${y} L ${cx - 2} ${y - 2} Z`}
            fill={isActive ? "#34D399" : stroke}
          />
        );
    }
  };

  return (
    <svg
      viewBox="0 0 536 358"
      direction="ltr"
      style={{ direction: "ltr" }}
      className="h-auto w-full select-none"
      role="img"
      aria-label="Strata Labs 3D Isometric Platform Architecture"
    >
      <defs>
        {slabs.map((slab) => (
          <clipPath key={`clip-${slab.idx}`} id={`pillClip-${slab.idx}`}>
            <rect
              x="348"
              y={slab.baseY - 20}
              width="172"
              height="40"
              rx="10"
            />
          </clipPath>
        ))}
        <radialGradient id="isoFloorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.2" />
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
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#4F46E5" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0.95" />
        </linearGradient>

        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Floor Shadow */}
      <ellipse cx={cx} cy="316" rx="142" ry="30" fill="url(#isoFloorShadow)" />

      {/* Vertical Data Spine Connecting All 4 Layers */}
      <line
        x1={cx}
        y1="62"
        x2={cx}
        y2="278"
        stroke="url(#beamVertical)"
        strokeWidth="2.4"
        strokeDasharray="5 5"
      />

      {/* Animated Rising Data Pulse Orbs */}
      {[0, 1.3].map((delay) => (
        <motion.circle
          key={delay}
          cx={cx}
          r="3.8"
          fill="#10B981"
          filter="url(#softGlow)"
          initial={{ cy: 270, opacity: 0 }}
          animate={{ cy: [270, 74], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 2.6,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Render Slabs Bottom-to-Top With Attached Right Callout Cards */}
      {slabs.map((slab) => {
        const isActive = activeLayer === slab.idx;
        const liftY = isActive ? -8 : 0;
        const meta = labels[slab.idx] ?? {
          tag: `0${slab.idx + 1}`,
          title: `Layer 0${slab.idx + 1}`,
          metric: "Realtime",
        };
        const leftX = cx - rx;
        const rightX = cx + rx;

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
              d={`M ${leftX} ${slab.baseY} L ${cx} ${slab.baseY + ry} L ${cx} ${slab.baseY + ry + 14} L ${leftX} ${slab.baseY + 14} Z`}
              fill={isActive ? "#312E81" : slab.fillSide}
              opacity={isActive ? 0.96 : 0.85}
            />

            {/* Isometric Right Thickness Wall */}
            <path
              d={`M ${rightX} ${slab.baseY} L ${cx} ${slab.baseY + ry} L ${cx} ${slab.baseY + ry + 14} L ${rightX} ${slab.baseY + 14} Z`}
              fill={isActive ? slab.activeSide : "#CBD0E6"}
              opacity={isActive ? 0.98 : 0.8}
            />

            {/* Isometric Top Diamond Surface */}
            <path
              d={`M ${cx} ${slab.baseY - ry} L ${rightX} ${slab.baseY} L ${cx} ${slab.baseY + ry} L ${leftX} ${slab.baseY} Z`}
              fill={isActive ? slab.activeTop : slab.fillTop}
              stroke={isActive ? "#818CF8" : "#D4D8EC"}
              strokeWidth={isActive ? 1.8 : 1.1}
            />

            {/* Inner Glass Frame */}
            <path
              d={`M ${cx} ${slab.baseY - 35} L ${cx + 86} ${slab.baseY} L ${cx} ${slab.baseY + 35} L ${cx - 86} ${slab.baseY} Z`}
              fill="none"
              stroke={isActive ? "rgba(255,255,255,0.28)" : "rgba(79,70,229,0.12)"}
              strokeWidth="1"
            />

            {/* Center Emblem + Recognizable Layer Icon */}
            <circle
              cx={cx}
              cy={slab.baseY}
              r={isActive ? 16 : 14}
              fill={isActive ? "rgba(255,255,255,0.18)" : "#FFFFFF"}
              stroke={isActive ? "#A5B4FC" : "#DCE0F2"}
              strokeWidth="1.2"
            />
            {renderSlabIcon(slab.idx, slab.baseY, isActive)}

            {/* Connector Line From Slab Right Corner -> Interactive Callout Pill */}
            <line
              x1={rightX}
              y1={slab.baseY}
              x2="334"
              y2={slab.baseY}
              stroke={isActive ? "#4F46E5" : "#D4D8EC"}
              strokeWidth={isActive ? 2 : 1.2}
              strokeDasharray={isActive ? undefined : "3 3"}
            />
            <circle
              cx="334"
              cy={slab.baseY}
              r={isActive ? 3.5 : 2.5}
              fill={isActive ? "#4F46E5" : "#CBD0E6"}
            />

            {/* Right-Side Interactive Callout Card (LTR & RTL Safe via ClipPath) */}
            <rect
              x="342"
              y={slab.baseY - 22}
              width="184"
              height="44"
              rx="12"
              fill={isActive ? "#EEF2FF" : "#FFFFFF"}
              stroke={isActive ? "#4F46E5" : "#E4E6F0"}
              strokeWidth={isActive ? 1.6 : 1.1}
            />
            <g clipPath={`url(#pillClip-${slab.idx})`}>
              <text
                x={isRtl ? 514 : 354}
                y={slab.baseY - 5}
                fontSize={isRtl ? "9" : "9.5"}
                fontWeight="700"
                textAnchor="start"
                direction={isRtl ? "rtl" : "ltr"}
                style={{ direction: isRtl ? "rtl" : "ltr" }}
                fill={isActive ? "#4F46E5" : "#71717A"}
                fontFamily="Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
              >
                {meta.tag}
              </text>
              <text
                x={isRtl ? 514 : 354}
                y={slab.baseY + 11}
                fontSize={isRtl ? "10.5" : "11.5"}
                fontWeight="700"
                textAnchor="start"
                direction={isRtl ? "rtl" : "ltr"}
                style={{ direction: isRtl ? "rtl" : "ltr" }}
                fill={isActive ? "#18181B" : "#3F3F46"}
                fontFamily="Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
              >
                {meta.title}
              </text>
            </g>
            <circle
              cx={isRtl ? 356 : 512}
              cy={slab.baseY}
              r="3.5"
              fill={isActive ? "#10B981" : "#D4D8EC"}
            />
          </motion.g>
        );
      })}

      {/* Floating Top Sparkle Halo */}
      <motion.g
        animate={{ y: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle
          cx={cx}
          cy="34"
          r="14"
          fill="#EEF2FF"
          stroke="#C7D2FE"
          strokeWidth="1.2"
        />
        <path
          d={`M${cx} 26 L${cx + 2.4} 31.6 L${cx + 8} 34 L${cx + 2.4} 36.4 L${cx} 42 L${cx - 2.4} 36.4 L${cx - 8} 34 L${cx - 2.4} 31.6 Z`}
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
      direction="ltr"
      style={{ direction: "ltr" }}
      className="h-auto w-full select-none"
      role="img"
      aria-label="TLS 1.3 Encryption and Private Cloud Database"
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
        <path
          d="M 160 32 L 204 50 V 94 C 204 126 184 148 160 159 C 136 148 116 126 116 94 V 50 Z"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />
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
      direction="ltr"
      style={{ direction: "ltr" }}
      className="h-auto w-full select-none"
      role="img"
      aria-label="Realtime Profit and Cashflow Analytics"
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

      <circle cx="218" cy="38" r="6" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />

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

/**
 * Minimalist 3D Git Repository & Source Code Ownership Card (For Source Code Bento Card).
 */
export function IsometricCodeVault() {
  return (
    <svg
      viewBox="0 0 280 185"
      direction="ltr"
      style={{ direction: "ltr" }}
      className="h-auto w-full select-none"
      role="img"
      aria-label="Private Git Repository and Full Source Code Ownership"
    >
      <defs>
        <linearGradient id="codeCardBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4F5FF" />
          <stop offset="100%" stopColor="#F2FBF7" />
        </linearGradient>
        <linearGradient id="gitSpine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      {/* Outer Soft Architectural Frame */}
      <rect
        x="20"
        y="18"
        width="236"
        height="148"
        rx="20"
        fill="url(#codeCardBg)"
        stroke="#DCE0F5"
        strokeWidth="1.4"
      />

      {/* Elevated Crisp White Git Repository Window */}
      <rect
        x="32"
        y="30"
        width="212"
        height="124"
        rx="14"
        fill="#FFFFFF"
        stroke="#E4E7F4"
        strokeWidth="1.1"
      />

      {/* Window Top Bar */}
      <line x1="32" y1="56" x2="244" y2="56" stroke="#F0F1F7" strokeWidth="1" />
      <circle cx="46" cy="43" r="3" fill="#E2E5F2" />
      <circle cx="56" cy="43" r="3" fill="#E2E5F2" />
      <circle cx="66" cy="43" r="3" fill="#E2E5F2" />

      {/* Branch Badge: main */}
      <rect x="82" y="36" width="52" height="14" rx="5" fill="#EEF2FF" />
      <circle cx="91" cy="43" r="2.5" fill="#4F46E5" />
      <text
        x="98"
        y="46.2"
        fontSize="8.5"
        fontWeight="700"
        fill="#4338CA"
        fontFamily="JetBrains Mono, ui-monospace, monospace"
      >
        main
      </text>

      {/* Ownership Pill: PRIVATE */}
      <rect x="176" y="36" width="56" height="14" rx="5" fill="#ECFDF5" />
      <text
        x="184"
        y="46.2"
        fontSize="8"
        fontWeight="700"
        fill="#047857"
        fontFamily="Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
      >
        PRIVATE
      </text>

      {/* Git Commit Spine + Abstract Clean Source Code Rows */}
      <line
        x1="54"
        y1="72"
        x2="54"
        y2="136"
        stroke="url(#gitSpine)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M 54 90 Q 68 92 68 104 Q 68 116 54 118"
        fill="none"
        stroke="#818CF8"
        strokeWidth="1.8"
        strokeDasharray="3 2"
      />

      {[
        { y: 74, w1: 68, w2: 46, node: "#4F46E5" },
        { y: 94, w1: 88, w2: 34, node: "#6366F1" },
        { y: 114, w1: 60, w2: 58, node: "#10B981" },
        { y: 134, w1: 96, w2: 28, node: "#10B981" },
      ].map((row, i) => (
        <g key={row.y}>
          <circle
            cx="54"
            cy={row.y}
            r="4.2"
            fill="#FFFFFF"
            stroke={row.node}
            strokeWidth="2.2"
          />
          <motion.rect
            x="78"
            y={row.y - 3.5}
            width={row.w1}
            height="7"
            rx="3.5"
            fill={i === 0 ? "#4F46E5" : i === 2 ? "#10B981" : "#CBD5E1"}
            opacity={i === 0 || i === 2 ? 0.85 : 0.7}
            initial={{ scaleX: 0.4, opacity: 0.4 }}
            whileInView={{ scaleX: 1, opacity: i === 0 || i === 2 ? 0.85 : 0.7 }}
            viewport={{ once: true }}
            style={{ transformOrigin: "78px center" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          />
          <rect
            x={78 + row.w1 + 8}
            y={row.y - 3.5}
            width={row.w2}
            height="7"
            rx="3.5"
            fill="#E2E8F0"
          />
        </g>
      ))}

      {/* Floating Indigo Code Emblem (Top-Left) */}
      <motion.g
        animate={{ y: [-2, 2, -2] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x="8"
          y="8"
          width="34"
          height="34"
          rx="11"
          fill="#4F46E5"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M 21 21 L 16.5 25 L 21 29 M 29 21 L 33.5 25 L 29 29 M 26.5 19.5 L 23.5 30.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Floating Emerald Verified Ownership Emblem (Bottom-Right) */}
      <motion.g
        animate={{ y: [2, -2.5, 2] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle
          cx="248"
          cy="150"
          r="15"
          fill="#ECFDF5"
          stroke="#A7F3D0"
          strokeWidth="1.5"
        />
        <path
          d="M 242 150.5 L 246 154.5 L 254.5 146"
          fill="none"
          stroke="#059669"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}
