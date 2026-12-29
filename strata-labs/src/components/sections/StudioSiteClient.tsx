"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  ShieldCheck,
  Database,
  MapPin,
  Calculator,
  LineChart,
  UtensilsCrossed,
  ReceiptText,
} from "lucide-react";
import { SERVICE_FORMATS, SITE_CONFIG } from "@/data/config";
import { PROJECTS, type ProjectSlug } from "@/data/projects";
import { Navbar } from "@/components/sections/Navbar";
import { HeroEngineShowcase } from "@/components/sections/HeroEngineShowcase";
import { PillarsInteractive } from "@/components/sections/PillarsInteractive";
import { ProcessStepsInteractive } from "@/components/sections/ProcessStepsInteractive";
import { SavingsCalculator } from "@/components/sections/SavingsCalculator";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { EnterpriseTrustStrip } from "@/components/sections/EnterpriseTrustStrip";
import { BriefFormWA } from "@/components/sections/BriefFormWA";
import {
  StrataAiAgentWidget,
  StrataAiFaqBanner,
} from "@/components/sections/StrataAiAgent";
import { Footer } from "@/components/sections/Footer";
import { FounderAvatar } from "@/components/ui/FounderAvatar";
import { MobileSnapCarousel } from "@/components/ui/MobileSnapCarousel";
import { BlurFade } from "@/components/magicui/BlurFade";
import { BorderBeam } from "@/components/magicui/BorderBeam";
import { CapabilityMarquee } from "@/components/magicui/CapabilityMarquee";
import { EcosystemBeam } from "@/components/magicui/EcosystemBeam";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

function EcosystemIcon({ slug }: { slug: ProjectSlug }) {
  switch (slug) {
    case "marginlab":
      return <Calculator className="h-5 w-5 text-emerald-700" />;
    case "equilens":
      return <LineChart className="h-5 w-5 text-indigo-700" />;
    case "menu-digital":
      return <UtensilsCrossed className="h-5 w-5 text-amber-700" />;
    case "kasir-pos":
      return <ReceiptText className="h-5 w-5 text-sky-700" />;
  }
}

function ecosystemIconSurface(slug: ProjectSlug) {
  switch (slug) {
    case "marginlab":
      return "border-emerald-100 bg-emerald-50/80";
    case "equilens":
      return "border-indigo-100 bg-indigo-50/80";
    case "menu-digital":
      return "border-amber-100 bg-amber-50/80";
    case "kasir-pos":
      return "border-sky-100 bg-sky-50/80";
  }
}

export function StudioSiteClient() {
  const { t, c } = useLanguage();
  const [mobileOwnershipTab, setMobileOwnershipTab] = useState<
    "strata" | "saas"
  >("strata");

  const saasCard = (
    <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#E8E8EC] bg-white p-6">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E]">
          {t.sections.saasEyebrow}
        </span>
        <h3 className="mt-2 text-lg font-bold tracking-[-0.02em] text-[#141416]">
          {t.sections.saasTitle}
        </h3>
        <p className="mt-1 font-mono text-xs text-[#52525C]">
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
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#DCE0F7] bg-gradient-to-b from-[#F5F6FF] via-white to-white p-6 shadow-[0_14px_40px_rgba(79,70,229,0.08)]">
      <BorderBeam duration={11} colorFrom="#6366F1" colorTo="#10B981" />
      <div className="relative z-10">
        <span className="inline-flex rounded-full bg-indigo-100/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
          {t.sections.oneTimeBadge}
        </span>
        <h3 className="mt-3 text-lg font-bold tracking-[-0.02em] text-[#141416]">
          {t.sections.oneTimeTitle}
        </h3>
        <p className="mt-1 font-mono text-xs font-semibold text-indigo-700">
          {t.sections.oneTimeSub}
        </p>

        <ul className="mt-5 space-y-3 border-t border-[#E8EAF6] pt-5 text-sm leading-[1.55] text-[#141416]">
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
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#141416] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
        >
          {t.sections.oneTimeCta}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F9F9FB] text-[#141416]">
      <Navbar />

      <main>
        {/* SEKSI 1 — FOUNDER-LED PORTFOLIO HERO + INTERACTIVE LIVE PREVIEW */}
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 sm:pt-14 sm:pb-14 lg:px-8 lg:pt-20 lg:pb-16">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <BlurFade className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E8EC] bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#141416] shadow-2xs sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t.hero.badge}
              </div>

              <h1 className="mt-4 text-balance text-[clamp(1.95rem,4.4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#141416] sm:mt-6">
                {t.hero.headline}
              </h1>

              <p className="mt-4 max-w-xl text-pretty text-sm leading-[1.65] text-[#52525C] sm:mt-5 sm:text-[17px]">
                {t.hero.subBeforeName}{" "}
                <strong className="font-semibold text-[#141416]">
                  {SITE_CONFIG.FOUNDER_NAME}
                </strong>
                {t.hero.subMiddle}{" "}
                <strong className="font-semibold text-[#141416]">
                  {t.hero.subBold}
                </strong>
              </p>

              {/* COMPACT FOUNDER STRIP ON MOBILE (< lg) */}
              <div className="mt-5 flex items-center gap-3.5 rounded-2xl border border-[#E8E8EC] bg-white p-3 shadow-2xs lg:hidden">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#ECECF2] bg-[#F3F4F8]">
                  <Image
                    src={SITE_CONFIG.FOUNDER_IMAGE}
                    alt={`${SITE_CONFIG.FOUNDER_NAME} — ${SITE_CONFIG.FOUNDER_ROLE}`}
                    fill
                    priority
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold tracking-[-0.01em] text-[#141416]">
                    {SITE_CONFIG.FOUNDER_NAME} — {SITE_CONFIG.FOUNDER_ROLE}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10px] text-[#64646E]">
                    {SITE_CONFIG.LOCATION}
                  </p>
                </div>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                <a
                  href="#ekosistem"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#141416] px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-[#2A2A30] sm:flex-none sm:px-6 sm:text-sm"
                >
                  {t.hero.ctaDemos}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#brief"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#DDDDE4] bg-white px-5 py-3 text-xs font-semibold text-[#141416] transition-colors hover:border-[#141416] sm:flex-none sm:px-6 sm:text-sm"
                >
                  {t.hero.ctaDiscuss}
                </a>
              </div>

              {/* Clean Icon-Backed Proof Strip */}
              <div className="mt-6 grid grid-cols-1 gap-2 border-t border-[#E8E8EC] pt-5 text-xs text-[#52525C] sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2 sm:pt-6">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  {t.hero.trust1}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Database className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
                  {t.hero.trust2}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#64646E]" />
                  {t.hero.trust3}
                </span>
              </div>
            </BlurFade>

            {/* FULL EDITORIAL PORTRAIT ON DESKTOP (lg+) */}
            <BlurFade delay={0.1} className="hidden lg:col-span-5 lg:block">
              <FounderAvatar variant="portrait" priority />
            </BlurFade>
          </div>

          {/* Interactive 4-Tab Frosted Glass Showcase (THE ONLY PLACE FOR MINI-UI PREVIEWS — 0% DUPLICATION!) */}
          <BlurFade delay={0.14} className="mt-9 sm:mt-14 lg:mt-16">
            <HeroEngineShowcase />
          </BlurFade>
        </section>

        {/* MAGIC UI MARQUEE — CAPABILITY & COMPLIANCE TICKER */}
        <CapabilityMarquee />

        {/* SEKSI 2 — TIGA FOKUS · SATU EKOSISTEM */}
        <section className="mx-auto max-w-6xl px-4 py-11 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <BlurFade>
            <PillarsInteractive />
          </BlurFade>
        </section>

        {/* SEKSI 3 — KATALOG STUDI KASUS & DAMPAK BISNIS (CLEAN WHITE BAND + DEDUPED OUTCOME CARDS + LIVE DOTS CAROUSEL) */}
        <section
          id="ekosistem"
          className="scroll-mt-20 border-y border-[#EAEBF0] bg-white/75"
        >
          <div className="mx-auto max-w-6xl px-4 py-11 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <BlurFade className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {t.sections.ecosystemEyebrow}
              </p>
              <h2 className="mt-2 text-balance text-[clamp(1.5rem,2.8vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#141416]">
                {t.sections.ecosystemTitle}
              </h2>
              <p className="mt-3 text-pretty text-sm leading-[1.65] text-[#52525C] sm:text-base">
                {t.sections.ecosystemSub}
              </p>
            </BlurFade>

            {/* Deduped Business-Outcome Case Study Cards (Zero Mini-UI Repetition, Live Pagination Dots on Mobile) */}
            <MobileSnapCarousel
              itemCount={PROJECTS.length}
              gridFrom="md"
              desktopGridClassName="md:grid-cols-2 md:gap-6"
              slideClassName="w-[86%] max-w-[350px]"
              className="mt-7 sm:mt-10"
              ariaLabel={t.sections.ecosystemTitle}
            >
              {PROJECTS.map((project) => {
                const locProj = c.projects[project.slug];
                const locStat = c.showcase.stats[project.slug];
                return (
                  <article
                    key={project.slug}
                    className="group flex h-full flex-col justify-between rounded-[24px] border border-[#E8E8EC] bg-white p-5 shadow-[0_6px_24px_rgba(20,20,22,0.03)] transition-all hover:border-[#C8CAD6] hover:shadow-[0_14px_38px_rgba(20,20,22,0.06)] sm:p-6"
                  >
                    <div>
                      {/* Clean 1-Row Header (Zero Badge Fatigue!) */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border",
                              ecosystemIconSurface(project.slug)
                            )}
                          >
                            <EcosystemIcon slug={project.slug} />
                          </span>
                          <div>
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E]">
                              {project.number} · {project.category}
                            </span>
                            <h3 className="text-lg font-bold tracking-[-0.025em] text-[#141416] sm:text-xl">
                              {project.title}
                            </h3>
                          </div>
                        </div>
                        <span className="rounded-full bg-[#F4F5F9] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#52525C]">
                          {project.shortTag}
                        </span>
                      </div>

                      <p className="mt-4 text-pretty text-sm leading-[1.6] text-[#52525C]">
                        {locProj.tagline}
                      </p>

                      {/* 2 Concrete Proof Metrics */}
                      <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl border border-[#F0F0F5] bg-[#FAFAFC] p-3">
                        <div>
                          <p className="font-mono text-[10px] text-[#64646E]">
                            {locStat.stat1Label}
                          </p>
                          <p className="mt-0.5 truncate font-mono text-xs font-bold text-[#141416]">
                            {project.metrics[0]?.value}
                          </p>
                        </div>
                        <div className="border-l border-[#EAEBF2] pl-2.5">
                          <p className="font-mono text-[10px] text-[#64646E]">
                            {locStat.stat2Label}
                          </p>
                          <p className="mt-0.5 truncate font-mono text-xs font-bold text-emerald-700">
                            {locStat.stat2Text}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#F1F1F5] pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E2E2E8] bg-white px-4 py-2 text-xs font-semibold text-[#141416] transition-colors hover:border-[#141416]"
                      >
                        {t.sections.caseStudyBtn}
                      </Link>
                      {project.isInternalDemo ? (
                        <Link
                          href={project.liveUrl}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
                        >
                          {t.sections.openDemoBtn}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
                        >
                          {t.sections.openDemoBtn}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </MobileSnapCarousel>

            {/* MAGIC UI ANIMATED BEAM — CONNECTED ARCHITECTURE DIAGRAM */}
            <BlurFade delay={0.08} className="mt-10 sm:mt-14">
              <EcosystemBeam />
            </BlurFade>
          </div>
        </section>

        {/* SEKSI 4 — MODEL KEPEMILIKAN ASET + SAVINGS CALCULATOR + 4 FORMAT SISTEM */}
        <section
          id="kepemilikan"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-11 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
        >
          {/* MOBILE 2-TAB OWNERSHIP COMPARISON (< lg) — 100% Localized! */}
          <div className="lg:hidden">
            <div className="flex items-start gap-3.5">
              <Image
                src="/images/stratalab-mark.png"
                alt={SITE_CONFIG.STUDIO_NAME}
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-xl object-contain"
              />
              <div>
                <h2 className="text-balance text-[clamp(1.5rem,2.8vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#141416]">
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
                    ? "bg-[#141416] text-white shadow-xs"
                    : "text-[#52525C]"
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
                    ? "bg-[#141416] text-white shadow-xs"
                    : "text-[#52525C]"
                )}
              >
                {c.ownership.tabSaas}
              </button>
            </div>

            <div className="mt-3">
              {mobileOwnershipTab === "strata" ? strataCard : saasCard}
            </div>
          </div>

          {/* DESKTOP 3-COLUMN COMPARISON (lg+) */}
          <div className="hidden items-stretch gap-6 lg:grid lg:grid-cols-12">
            <BlurFade className="flex flex-col justify-between lg:col-span-4 lg:pr-4">
              <div>
                <Image
                  src="/images/stratalab-mark.png"
                  alt={SITE_CONFIG.STUDIO_NAME}
                  width={42}
                  height={42}
                  className="h-10 w-10 rounded-xl object-contain"
                />
                <h2 className="mt-5 text-balance text-[clamp(1.5rem,2.8vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#141416]">
                  {t.sections.ownershipTitle}
                </h2>
                <p className="mt-3 text-pretty text-sm leading-[1.65] text-[#52525C]">
                  {t.sections.ownershipSub}
                </p>
              </div>
              <p className="mt-6 font-mono text-[11px] text-[#64646E]">
                {t.sections.ownershipNote}
              </p>
            </BlurFade>

            <BlurFade delay={0.07} className="lg:col-span-4">
              {saasCard}
            </BlurFade>

            <BlurFade delay={0.12} className="lg:col-span-4">
              {strataCard}
            </BlurFade>
          </div>

          {/* INTERACTIVE SAVINGS CALCULATOR */}
          <BlurFade delay={0.08}>
            <SavingsCalculator />
          </BlurFade>

          {/* 4 Modular Format Sistem (MobileSnapCarousel with Live Dots + Desktop 4-Col Grid) */}
          <div id="layanan" className="scroll-mt-20 mt-10 sm:mt-14">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#52525C]">
                {t.sections.formatsHeading}
              </p>
              <p className="text-xs text-[#64646E]">{t.sections.formatsNote}</p>
            </div>

            <MobileSnapCarousel
              itemCount={SERVICE_FORMATS.length}
              gridFrom="sm"
              desktopGridClassName="sm:grid-cols-2 lg:grid-cols-4 sm:gap-4"
              slideClassName="w-[84%] max-w-[300px]"
              ariaLabel={t.sections.formatsHeading}
            >
              {SERVICE_FORMATS.map((fmt, idx) => {
                const locFmt = c.formats[idx];
                return (
                  <a
                    key={fmt.id}
                    href={`?format=${encodeURIComponent(fmt.title)}#brief`}
                    className="group flex h-full flex-col justify-between rounded-[20px] border border-[#E8E8EC] bg-white p-5 transition-all hover:border-[#141416] hover:shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-indigo-600">
                          {fmt.number}
                        </span>
                        <span className="rounded-full bg-[#F4F5F8] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#52525C]">
                          {locFmt.duration}
                        </span>
                      </div>
                      <h3 className="mt-3.5 text-[15px] font-bold tracking-[-0.02em] text-[#141416]">
                        {locFmt.title}
                      </h3>
                      <p className="mt-2 text-pretty text-xs leading-[1.6] text-[#52525C]">
                        {locFmt.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#141416] group-hover:underline">
                      {t.sections.chooseFormat}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                );
              })}
            </MobileSnapCarousel>
          </div>
        </section>

        {/* SEKSI 5 — ALUR KERJA (CLEAN WHITE BAND + SWIPEABLE MOBILE STEPPER + DESKTOP GRID) */}
        <section
          id="alur"
          className="scroll-mt-20 border-y border-[#EAEBF0] bg-white/75"
        >
          <div className="mx-auto max-w-6xl px-4 py-11 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
            <BlurFade>
              <ProcessStepsInteractive />
            </BlurFade>
          </div>
        </section>

        {/* SEKSI 6 — SPLIT FAQ ACCORDION + COMPACT AI PROMPT */}
        <section
          id="faq"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-11 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
        >
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <BlurFade className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {t.sections.faqEyebrow}
              </p>
              <h2 className="mt-2 text-balance text-[clamp(1.5rem,2.8vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-[#141416]">
                {t.sections.faqTitle}
              </h2>
              <p className="mt-3 text-pretty text-sm leading-[1.65] text-[#52525C]">
                {t.sections.faqSub}
              </p>
              <StrataAiFaqBanner />
            </BlurFade>

            <BlurFade delay={0.08} className="lg:col-span-8">
              <FaqAccordion />
            </BlurFade>
          </div>
        </section>

        {/* SEKSI 6.5 — ENTERPRISE SECURITY & OWNERSHIP GUARANTEE */}
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8 lg:pb-12">
          <BlurFade>
            <EnterpriseTrustStrip />
          </BlurFade>
        </section>

        {/* SEKSI 7 — PROJECT BRIEF FORM → WHATSAPP */}
        <section
          id="brief"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 pt-4 pb-16 sm:px-6 sm:pt-6 sm:pb-20 lg:px-8 lg:pb-28"
        >
          <BlurFade>
            <Suspense
              fallback={
                <div className="h-[420px] rounded-[32px] border border-[#E8E8EC] bg-white" />
              }
            >
              <BriefFormWA />
            </Suspense>
          </BlurFade>
        </section>
      </main>

      <Footer />
      <StrataAiAgentWidget />
    </div>
  );
}
