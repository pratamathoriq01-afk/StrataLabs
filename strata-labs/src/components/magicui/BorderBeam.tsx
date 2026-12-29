"use client";

import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
}

/**
 * Lightweight, GPU-friendly BorderBeam adapted for Airy Alabaster surfaces.
 * Uses explicit cross-browser `.border-beam-mask` (WebKit xor + standard exclude)
 * so the animated conic light stays strictly confined to the 1.5px border edge.
 */
export function BorderBeam({
  className,
  duration = 9,
  colorFrom = "#6366F1",
  colorTo = "#10B981",
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "border-beam-mask pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] p-[1.5px]",
        className
      )}
    >
      <div
        className="animate-border-beam-spin absolute -inset-[120%] opacity-80"
        style={
          {
            "--beam-duration": `${duration}s`,
            background: `conic-gradient(from 0deg, transparent 0deg, transparent 265deg, ${colorFrom} 315deg, ${colorTo} 348deg, transparent 360deg)`,
          } as React.CSSProperties
        }
      />
    </div>
  );
}
