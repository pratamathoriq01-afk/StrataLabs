"use client";

import { Suspense, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, Minus, Sparkles } from "lucide-react";
import { SERVICE_FORMATS, SITE_CONFIG } from "@/data/config";
import { Navbar } from "@/components/sections/Navbar";
import { HeroEngineShowcase } from "@/components/sections/HeroEngineShowcase";
import { ProcessStepsInteractive } from "@/components/sections/ProcessStepsInteractive";
import { EnterpriseTrustStrip } from "@/components/sections/EnterpriseTrustStrip";
import { SavingsCalculator } from "@/components/sections/SavingsCalculator";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { BriefFormWA } from "@/components/sections/BriefFormWA";
import {
  StrataAiAgentWidget,
  StrataAiFaqBanner,
} from "@/components/sections/StrataAiAgent";
import { Footer } from "@/components/sections/Footer";
import { FounderAvatar } from "@/components/ui/FounderAvatar";
import { MobileSnapCarousel } from "@/components/ui/MobileSnapCarousel";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { BlurFade } from "@/components/magicui/BlurFade";
import { BorderBeam } from "@/components/magicui/BorderBeam";
import { EcosystemBeam } from "@/components/magicui/EcosystemBeam";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

type IndustryFilter = "all" | "fnb" | "retail" | "b2b";

const INDUSTRY_FORMAT_MAP: Record<IndustryFilter, string[]> = {
  all: [],
  fnb: ["dashboard-profit", "kasir-pos-menu"],
  retail: ["kasir-pos-menu", "web-app-operasional"],
  b2b: ["web-app-operasional", "automasi-ai-agent"],
};

export function StudioSiteClient() {
  const { locale, t, c } = useLanguage();
  const isIdOrMs = locale === "id" || locale === "ms";
  const [mobileOwnershipTab, setMobileOwnershipTab] = useState<
    "strata" | "saas"
  >("strata");
  const [industryFilter, setIndustryFilter] = useState<IndustryFilter>("all");
  const ownershipTouchStart = useRef<{ x: number; y: number } | null>(null);

  const handleOwnershipTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    ownershipTouchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleOwnershipTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = ownershipTouchStart.current;
    ownershipTouchStart.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) {
        setMobileOwnershipTab("saas");
      } else {
        setMobileOwnershipTab("strata");
      }
    }
  };

  const heroProofs = [
    {
      value: "4 Sistem",
      label: isIdOrMs ? "Live & siap diuji" : "Live sandbox demos",
    },
    {
      value: "0%",
      label: isIdOrMs ? "Biaya sewa bulanan" : "Monthly software rent",
    },
    {
      value: "841+ IDX",
      label: isIdOrMs ? "Skala data analitik" : "Live analytics scale",
    },
    {
      value: "100%",
      label: isIdOrMs ? "Kode & DB milik klien" : "Private client IP",
    },
  ];

  const industryPills: Array<{ id: IndustryFilter; label: string }> = isIdOrMs
    ? [
        { id: "all", label: "Semua Bisnis" },
        { id: "fnb", label: "Kafe & F&B" },
        { id: "retail", label: "Retail & Grosir" },
        { id: "b2b", label: "Analitik & B2B" },
      ]
    : [
        { id: "all", label: "All Industries" },
        { id: "fnb", label: "Cafe & F&B" },
        { id: "retail", label: "Retail & Store" },
        { id: "b2b", label: "Analytics & B2B" },
      ];

  const saasCard = (
    <div className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[#E6E7EE] bg-white p-5 sm:p-6">
      <div>
        <p className="text-xs font-semibold text-[#64646E]">
          {t.sections.saasEyebrow}
        </p>
        <h3 className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-[#18181B]">
          {t.sections.saasTitle}
        </h3>
        <p className="mt-1 font-sans text-xs font-semibold tabular-nums text-[#52525C]">
          {c.ownership.saasPrice}
        </p>
        <p className="mt-0.5 text-[11px] text-[#7E7E8A]">
          {c.ownership.saasSubnote}
        </p>

        <ul className="mt-5 space-y-3 border-t border-[#F1F1F5] pt-5 text-sm leading-[1.55] text-[#52525C]">
          {c.ownership.saasBullets.map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#B0B0BC]" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const strataCard = (
    <div className="relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#D4D8FA] bg-gradient-to-b from-[#F5F6FF] via-white to-white p-5 shadow-[0_14px_40px_rgba(79,70,229,0.08)] sm:p-6">
      <BorderBeam duration={11} colorFrom="#6366F1" colorTo="#10B981" />
      <div className="relative z-10">
        <span className="inline-flex rounded-lg bg-indigo-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
          {t.sections.oneTimeBadge}
        </span>
        <h3 className="mt-3 text-lg font-bold tracking-[-0.02em] text-[#18181B]">
          {t.sections.oneTimeTitle}
        </h3>
        <p className="mt-1 font-sans text-xs font-semibold tabular-nums text-indigo-700">
          {t.sections.oneTimeSub}
        </p>

        <ul className="mt-5 space-y-3 border-t border-[#E8EAF6] pt-5 text-sm leading-[1.55] text-[#18181B]">
          {c.ownership.strataBullets.map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span className="font-medium">{line}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-6">
        <a
          href="#brief"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(79,70,229,0.2)] transition-colors hover:bg-indigo-700"
        >
          {t.sections.oneTimeCta}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-[#F9F9FB] text-[#18181B]">
      <Navbar />

      <main className="w-full min-w-0">
        {/* BAB 1: MEKARI-GRADE ATMOSPHERIC HERO + 4-METRIC PROOF BAR */}
        <section className="mekari-hero-aura relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-18 lg:pb-20">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <BlurFade className="min-w-0 lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE0F7] bg-[#F4F3FF] px-3 py-1 text-xs font-semibold text-indigo-700">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                  {t.hero.badge}
                </span>

                <h1 className="mt-4 text-balance text-[clamp(1.85rem,4.1vw,3.15rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#18181B]">
                  {t.hero.headline}
                </h1>

                <p className="mt-4 max-w-xl text-pretty text-sm leading-[1.7] text-[#52525C] sm:mt-5 sm:text-[17px]">
                  {t.hero.subBeforeName}{" "}
                  <strong className="font-semibold text-[#18181B]">
                    {SITE_CONFIG.FOUNDER_NAME}
                  </strong>{" "}
                  {t.hero.subMiddle}{" "}
                  <strong className="font-semibold text-[#18181B]">
                    {t.hero.subBold}
                  </strong>
                </p>

                {/* Compact Founder Strip on Mobile (< lg) */}
                <div className="mt-5 flex min-w-0 items-center gap-3 rounded-2xl border border-[#E4E6F2] bg-white/95 p-3 shadow-2xs backdrop-blur-sm lg:hidden">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#ECECF2] bg-[#F3F4F8]">
                    <Image
                      src={SITE_CONFIG.FOUNDER_IMAGE}
                      alt={`${SITE_CONFIG.FOUNDER_NAME}, ${SITE_CONFIG.FOUNDER_ROLE}`}
                      fill
                      priority
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold tracking-[-0.01em] text-[#18181B]">
                      {SITE_CONFIG.FOUNDER_NAME}
                    </p>
                    <p className="truncate text-xs text-[#64646E]">
                      {SITE_CONFIG.FOUNDER_ROLE}
                    </p>
                  </div>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <a
                    href="#ekosistem"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(79,70,229,0.24)] transition-all hover:bg-indigo-700 sm:px-6 sm:text-sm"
                  >
                    <span className="truncate">{t.hero.ctaDemos}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </a>
                  <a
                    href="#brief"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE0EC] bg-white/95 px-4 py-3 text-xs font-semibold text-indigo-700 transition-colors hover:border-indigo-300 hover:bg-[#F5F6FF] sm:px-6 sm:text-sm"
                  >
                    <span className="truncate">{t.hero.ctaDiscuss}</span>
                  </a>
                </div>

                {/* Hero 4-Metric Proof Strip (Immediate Visual Authority) */}
                <div className="mt-7 grid grid-cols-2 gap-3 border-t border-[#E6E7F2] pt-5 sm:grid-cols-4 sm:gap-4">
                  {heroProofs.map((proof) => (
                    <div key={proof.value} className="min-w-0">
                      <p className="font-sans text-base font-extrabold tracking-tight tabular-nums text-[#18181B] sm:text-lg">
                        {proof.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-[#64646E]">
                        {proof.label}
                      </p>
                    </div>
                  ))}
                </div>
              </BlurFade>

              {/* Full Editorial Portrait on Desktop (lg+) */}
              <BlurFade
                delay={0.1}
                className="hidden min-w-0 lg:col-span-5 lg:block"
              >
                <FounderAvatar variant="portrait" priority />
              </BlurFade>
            </div>
          </div>
        </section>

        {/* BAB 2: FLAGSHIP INTERACTIVE 4-SYSTEM SHOWCASE */}
        <section
          id="ekosistem"
          className="scroll-mt-24 border-t border-[#EAEBF0] bg-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <BlurFade className="max-w-2xl">
              <p className="text-xs font-semibold text-indigo-600 sm:text-sm">
                {t.sections.ecosystemEyebrow}
              </p>
              <h2 className="mt-2 text-balance text-[clamp(1.5rem,2.8vw,2.25rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
                {t.sections.ecosystemTitle}
              </h2>
              <p className="mt-3 text-pretty text-sm leading-[1.68] text-[#52525C] sm:text-base">
                {t.sections.ecosystemSub}
              </p>
            </BlurFade>

            <BlurFade delay={0.08} className="mt-7 min-w-0 sm:mt-10">
              <HeroEngineShowcase />
            </BlurFade>
          </div>
        </section>

        {/* BAB 3: SPLIT INTERACTIVE ARCHITECTURE + 3D ISOMETRIC PLATFORM STACK (MEKARI STYLE) */}
        <section className="border-y border-[#E6E4F8] bg-[#F4F3FF]/75">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <BlurFade className="min-w-0">
              <EcosystemBeam />
            </BlurFade>
          </div>
        </section>

        {/* BAB 4: BAYAR SEKALI VS SAAS + KALKULATOR HEMAT + FILTER INDUSTRI */}
        <section
          id="kepemilikan"
          className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
        >
          {/* Mobile Swipeable 2-Tab Comparison (< lg) */}
          <div className="min-w-0 lg:hidden">
            <div className="flex items-start gap-3.5">
              <Image
                src="/images/stratalab-mark.png"
                alt={SITE_CONFIG.STUDIO_NAME}
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-xl object-contain"
              />
              <div className="min-w-0">
                <h2 className="text-balance text-[clamp(1.45rem,2.8vw,2.25rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
                  {t.sections.ownershipTitle}
                </h2>
                <p className="mt-2 text-pretty text-xs leading-[1.65] text-[#52525C] sm:text-sm">
                  {t.sections.ownershipSub}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E5E6EC] bg-white p-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setMobileOwnershipTab("strata")}
                className={cn(
                  "min-h-[42px] rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer",
                  mobileOwnershipTab === "strata"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-[#52525C] hover:text-[#18181B]"
                )}
              >
                {c.ownership.tabStrata}
              </button>
              <button
                type="button"
                onClick={() => setMobileOwnershipTab("saas")}
                className={cn(
                  "min-h-[42px] rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer",
                  mobileOwnershipTab === "saas"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-[#52525C] hover:text-[#18181B]"
                )}
              >
                {c.ownership.tabSaas}
              </button>
            </div>

            <div
              onTouchStart={handleOwnershipTouchStart}
              onTouchEnd={handleOwnershipTouchEnd}
              className="mt-3 touch-pan-y"
            >
              {mobileOwnershipTab === "strata" ? strataCard : saasCard}
            </div>

            <div className="mt-3.5 flex items-center justify-between px-0.5">
              <div className="flex items-center gap-1.5">
                {(["strata", "saas"] as const).map((tabKey) => (
                  <button
                    key={tabKey}
                    type="button"
                    aria-label={
                      tabKey === "strata"
                        ? c.ownership.tabStrata
                        : c.ownership.tabSaas
                    }
                    onClick={() => setMobileOwnershipTab(tabKey)}
                    className={cn(
                      "h-2 rounded-full transition-all cursor-pointer",
                      mobileOwnershipTab === tabKey
                        ? "w-6 bg-indigo-600"
                        : "w-2 bg-[#CFCFD9]"
                    )}
                  />
                ))}
              </div>
              <span className="font-sans text-[11px] font-semibold tabular-nums text-[#64646E]">
                {mobileOwnershipTab === "strata" ? "1 / 2" : "2 / 2"}
              </span>
            </div>
          </div>

          {/* Desktop 3-Column Comparison (lg+) */}
          <div className="hidden items-start gap-6 lg:grid lg:grid-cols-12">
            <BlurFade className="min-w-0 lg:col-span-4 lg:pr-4 lg:pt-2">
              <Image
                src="/images/stratalab-mark.png"
                alt={SITE_CONFIG.STUDIO_NAME}
                width={42}
                height={42}
                className="h-10 w-10 rounded-xl object-contain"
              />
              <h2 className="mt-5 text-balance text-[clamp(1.5rem,2.6vw,2.15rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
                {t.sections.ownershipTitle}
              </h2>
              <p className="mt-3 text-pretty text-sm leading-[1.68] text-[#52525C]">
                {t.sections.ownershipSub}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#E4E6F2] bg-white px-3.5 py-2 text-xs font-semibold text-indigo-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t.sections.ownershipNote}
              </p>
            </BlurFade>

            <BlurFade delay={0.07} className="h-full min-w-0 lg:col-span-4">
              {saasCard}
            </BlurFade>

            <BlurFade delay={0.12} className="h-full min-w-0 lg:col-span-4">
              {strataCard}
            </BlurFade>
          </div>

          {/* Interactive Savings Calculator (Auto-Fills Brief Form!) */}
          <BlurFade delay={0.08} className="min-w-0">
            <SavingsCalculator />
          </BlurFade>

          {/* EMPAT FORMAT LAYANAN + FEATURE F2 (1-KLIK FILTER INDUSTRI) */}
          <div id="layanan" className="scroll-mt-24 mt-14 sm:mt-16">
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[#18181B] sm:text-xl">
                  {t.sections.formatsHeading}
                </h3>
                <p className="mt-0.5 text-xs text-[#64646E]">
                  {t.sections.formatsNote}
                </p>
              </div>

              {/* Feature F2: 1-Click Business Industry Quick-Match Filter */}
              <div
                role="group"
                aria-label="Filter industri bisnis"
                className="flex flex-wrap items-center gap-1.5"
              >
                {industryPills.map((pill) => {
                  const active = industryFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setIndustryFilter(pill.id)}
                      className={cn(
                        "rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                        active
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "border border-[#E4E6F0] bg-white text-[#52525C] hover:border-indigo-300 hover:text-indigo-700"
                      )}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <MobileSnapCarousel
              key={industryFilter}
              itemCount={SERVICE_FORMATS.length}
              gridFrom="sm"
              desktopGridClassName="sm:grid-cols-2 lg:grid-cols-4 sm:gap-4"
              ariaLabel={t.sections.formatsHeading}
            >
              {[...SERVICE_FORMATS]
                .map((fmt, idx) => ({ fmt, locFmt: c.formats[idx] }))
                .sort((a, b) => {
                  if (industryFilter === "all") return 0;
                  const aMatch = INDUSTRY_FORMAT_MAP[industryFilter].includes(
                    a.fmt.id
                  )
                    ? 0
                    : 1;
                  const bMatch = INDUSTRY_FORMAT_MAP[industryFilter].includes(
                    b.fmt.id
                  )
                    ? 0
                    : 1;
                  return aMatch - bMatch;
                })
                .map(({ fmt, locFmt }) => {
                  const isMatched =
                    industryFilter !== "all" &&
                    INDUSTRY_FORMAT_MAP[industryFilter].includes(fmt.id);
                  const isDimmed = industryFilter !== "all" && !isMatched;

                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => {
                        window.dispatchEvent(
                          new CustomEvent("strata-select-format", {
                            detail: { format: fmt.title },
                          })
                        );
                        document
                          .getElementById("brief")
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={cn(
                        "group relative flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border bg-white p-5 text-left transition-all cursor-pointer",
                        isMatched
                          ? "border-indigo-500/70 bg-gradient-to-b from-[#F5F6FF] via-white to-white shadow-[0_12px_30px_rgba(79,70,229,0.12)]"
                          : isDimmed
                            ? "border-[#ECECF2] opacity-60 hover:border-indigo-300 hover:opacity-100"
                            : "border-[#E6E7EE] hover:border-indigo-300 hover:shadow-[0_10px_28px_rgba(79,70,229,0.07)]"
                      )}
                    >
                      {isMatched && (
                        <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-indigo-600" />
                      )}
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-sans text-xs font-bold tabular-nums text-indigo-600">
                            {fmt.number}
                          </span>
                          {isMatched ? (
                            <span className="rounded-lg bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                              {isIdOrMs ? "Paling Cocok" : "Best Fit"}
                            </span>
                          ) : (
                            <span className="rounded-lg bg-[#F4F5FA] px-2.5 py-0.5 text-[11px] font-medium text-[#52525C]">
                              {locFmt.duration}
                            </span>
                          )}
                        </div>
                        <h4 className="mt-3.5 text-[15px] font-bold tracking-[-0.015em] text-[#18181B]">
                          {locFmt.title}
                        </h4>
                        <p className="mt-2 text-pretty text-xs leading-[1.65] text-[#52525C]">
                          {locFmt.description}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 group-hover:underline">
                        {t.sections.chooseFormat}
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  );
                })}
            </MobileSnapCarousel>
          </div>
        </section>

        {/* BAB 5: ASYMMETRIC ENTERPRISE BENTO GRID (KEAMANAN, ENKRIPSI & DAMPAK NYATA) */}
        <section
          id="keamanan"
          className="scroll-mt-24 border-y border-[#E6E8F2] bg-[#F7F8FC]"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <BlurFade className="min-w-0">
              <EnterpriseTrustStrip />
            </BlurFade>
          </div>
        </section>

        {/* BAB 6: ALUR KERJA 4 TAHAP (SWIPEABLE + COLLAPSIBLE) */}
        <section id="alur" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <BlurFade className="min-w-0">
              <ProcessStepsInteractive />
            </BlurFade>
          </div>
        </section>

        {/* BAB 7: FAQ RINGKAS + INLINE PROMPT AI */}
        <section
          id="faq"
          className="scroll-mt-24 border-t border-[#EAEBF0] bg-[#F9F9FB]"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              <BlurFade className="min-w-0 lg:col-span-4">
                <p className="text-xs font-semibold text-indigo-600 sm:text-sm">
                  {t.sections.faqEyebrow}
                </p>
                <h2 className="mt-2 text-balance text-[clamp(1.5rem,2.8vw,2.25rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
                  {t.sections.faqTitle}
                </h2>
                <p className="mt-3 text-pretty text-sm leading-[1.68] text-[#52525C]">
                  {t.sections.faqSub}
                </p>
                <StrataAiFaqBanner />
              </BlurFade>

              <BlurFade delay={0.08} className="min-w-0 lg:col-span-8">
                <FaqAccordion />
              </BlurFade>
            </div>
          </div>
        </section>

        {/* BAB 8: DEEP-INDIGO ENTERPRISE CLOSING BANNER + PROJECT BRIEF FORM */}
        <section
          id="brief"
          className="scroll-mt-24 bg-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <BlurFade className="min-w-0">
              <Suspense
                fallback={
                  <div className="h-[460px] rounded-3xl bg-[#1E1B4B]" />
                }
              >
                <BriefFormWA />
              </Suspense>
            </BlurFade>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTopButton />
      <StrataAiAgentWidget />
    </div>
  );
}
