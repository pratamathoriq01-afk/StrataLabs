"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface SandboxTopBarProps {
  active: "marginlab" | "menu-digital" | "kasir-pos";
  onReset?: () => void;
  onlineQueueCount?: number;
}

const DEMO_TABS = [
  { id: "marginlab" as const, label: "01 MarginLab", href: "/demo/marginlab" },
  {
    id: "menu-digital" as const,
    label: "03 Menu Digital AI",
    href: "/demo/menu-digital",
  },
  {
    id: "kasir-pos" as const,
    label: "04 ServeCore POS",
    href: "/demo/kasir-pos",
  },
];

export function SandboxTopBar({
  active,
  onReset,
  onlineQueueCount = 0,
}: SandboxTopBarProps) {
  const formatParam =
    active === "marginlab"
      ? "Dashboard Profit & Laporan Otomatis"
      : "Sistem Kasir POS & Menu Digital Custom";

  return (
    <div className="sticky top-0 z-50 border-b border-[#E5E6EC] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6">
        {/* Left: Sandbox indicator + Back */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/site#ekosistem"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E6EC] bg-[#FAFAFC] px-3 py-1.5 text-xs font-semibold text-[#141416] transition-colors hover:border-[#141416]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Strata Labs</span>
          </Link>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Mode Simulasi · Data Dummy</span>
          </div>
        </div>

        {/* Center: Instant Sandbox Switcher */}
        <nav
          aria-label="Pilih Simulator"
          className="order-3 flex w-full items-center gap-1 overflow-x-auto rounded-full border border-[#EAEBF0] bg-[#F5F6FA] p-1 sm:order-2 sm:w-auto"
        >
          {DEMO_TABS.map((tab) => {
            const isActive = tab.id === active;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all",
                  isActive
                    ? "bg-[#141416] text-white shadow-2xs"
                    : "text-[#64646E] hover:text-[#141416]"
                )}
              >
                {tab.label}
                {tab.id === "kasir-pos" && onlineQueueCount > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.2 font-mono text-[10px] font-bold",
                      isActive
                        ? "bg-emerald-400 text-[#141416]"
                        : "bg-emerald-100 text-emerald-700"
                    )}
                  >
                    {onlineQueueCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Reset & Convert CTA */}
        <div className="order-2 flex items-center gap-2 sm:order-3">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              title="Kembalikan data simulasi ke awal"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E6EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#64646E] transition-colors hover:border-[#141416] hover:text-[#141416]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Reset Demo</span>
            </button>
          )}

          <Link
            href={`/site?format=${encodeURIComponent(formatParam)}#brief`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
          >
            <span>Pesan Sistem Ini</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
