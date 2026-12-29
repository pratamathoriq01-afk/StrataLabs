"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import { SERVICE_FORMATS, SITE_CONFIG } from "@/data/config";
import { PROJECTS } from "@/data/projects";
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
import { ProjectPreview } from "@/components/previews/ProjectPreview";
import { BlurFade } from "@/components/magicui/BlurFade";
import { BorderBeam } from "@/components/magicui/BorderBeam";
import { CapabilityMarquee } from "@/components/magicui/CapabilityMarquee";
import { EcosystemBeam } from "@/components/magicui/EcosystemBeam";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

function badgeColor(tint: "mint" | "indigo" | "peach" | "sky") {
  switch (tint) {
    case "mint":
      return "bg-emerald-50 text-emerald-700";
    case "indigo":
      return "bg-indigo-50 text-indigo-700";
    case "peach":
      return "bg-amber-50 text-amber-800";
    case "sky":
      return "bg-sky-50 text-sky-700";
  }
}

export function StudioSiteClient() {
  const { t, c } = useLanguage();
  const [mobileOwnershipTab, setMobileOwnershipTab] = useState<
    "strata" | "saas"
  >("strata");

  const saasCard = (
    <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#E8E8EC] bg-white p-5 sm:p-6">
      <div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E]">
          {t.sections.saasEyebrow}
        </span>
        <h3 className="mt-2 text-lg font-bold tracking-[-0.02em] text-[#141416]">
          {t.sections.saasTitle}
        </h3>
        <p className="mt-1 font-mono text-xs text-[#64646E]">
          {c.ownership.saasPrice}
        </p>
        <p className="mt-0.5 text-[11px] text-[#8E8E98]">
          {c.ownership.saasSubnote}
        </p>

        <ul className="mt-5 space-y-3 border-t border-[#F1F1F5] pt-5 text-sm text-[#64646E]">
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
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#DCE0F7] bg-gradient-to-b from-[#F5F6FF] via-white to-white p-5 shadow-[0_14px_40px_rgba(79,70,229,0.08)] sm:p-6">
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

        <ul className="mt-5 space-y-3 border-t border-[#E8EAF6] pt-5 text-sm text-[#141416]">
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
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141416] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
        >
          {t.sections.oneTimeCta}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-[100dvh] bg-[#F9F9FB] text-[#141416]">
      <Navbar />

      <main>
        {/* SEKSI 1 — FOUNDER-LED PORTFOLIO HERO */}
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-9 sm:px-6 sm:pt-14 sm:pb-12 lg:px-8 lg:pt-20">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <BlurFade className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E8EC] bg-white px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#141416] shadow-2xs sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t.hero.badge}
              </div>

              <h1 className="mt-4 text-[32px] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#141416] sm:mt-6 sm:text-5xl lg:text-[58px] lg:leading-[1.03]">
                {t.hero.headline}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#64646E] sm:mt-5 sm:text-[17px]">
                {t.hero.subBeforeName}{" "}
                <strong className="font-semibold text-[#141416]">
                  {SITE_CONFIG.FOUNDER_NAME}
                </strong>
                {t.hero.subMiddle}{" "}
                <strong className="font-semibold text-[#141416]">
                  {t.hero.subBold}
                </strong>
              </p>

              {/* COMPACT FOUNDER STRIP ON MOBILE (< lg) — Saves ~380px vertical scroll! */}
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
                    {SITE_CONFIG.LOCATION} · 4 Live Systems
                  </p>
                </div>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                <a
                  href="#ekosistem"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#141416] px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-[#2A2A30] sm:flex-none sm:px-6 sm:text-sm"
                >
                  {t.hero.ctaDemos}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#brief"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#DDDDE4] bg-white px-5 py-3 text-xs font-semibold text-[#141416] transition-colors hover:border-[#141416] sm:flex-none sm:px-6 sm:text-sm"
                >
                  {t.hero.ctaDiscuss}
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#E8E8EC] pt-4 font-mono text-[11px] text-[#64646E] sm:mt-8 sm:gap-x-6 sm:pt-6 sm:text-xs">
                <span>{t.hero.trust1}</span>
                <span className="hidden sm:inline">•</span>
                <span>{t.hero.trust2}</span>
                <span className="hidden sm:inline">•</span>
                <span>{t.hero.trust3}</span>
              </div>
            </BlurFade>

            {/* FULL EDITORIAL PORTRAIT ON DESKTOP (lg+) */}
            <BlurFade delay={0.1} className="hidden lg:col-span-5 lg:block">
              <FounderAvatar variant="portrait" priority />
            </BlurFade>
          </div>

          {/* Interactive 4-Tab Frosted Glass Showcase */}
          <BlurFade delay={0.14} className="mt-9 sm:mt-14 lg:mt-16">
            <HeroEngineShowcase />
          </BlurFade>
        </section>

        {/* MAGIC UI MARQUEE — CAPABILITY & COMPLIANCE TICKER */}
        <CapabilityMarquee />

        {/* SEKSI 2 — TIGA FOKUS · SATU EKOSISTEM (IN-PLACE MOBILE SWITCHER + DESKTOP GRID) */}
        <section className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-20">
          <BlurFade>
            <PillarsInteractive />
          </BlurFade>
        </section>

        {/* SEKSI 3 — EKOSISTEM LIVE (HORIZONTAL SNAP CAROUSEL ON MOBILE, 2×2 GRID ON DESKTOP) */}
        <section
          id="ekosistem"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-20"
        >
          <BlurFade className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {t.sections.ecosystemEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.04em] text-[#141416] sm:text-4xl">
                {t.sections.ecosystemTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#64646E] sm:mt-3 sm:text-base">
                {t.sections.ecosystemSub}
              </p>
            </div>
            <span className="rounded-full border border-[#E6E7EF] bg-white px-3 py-1 font-mono text-[10px] font-semibold text-[#64646E] md:hidden">
              Swipe 1–4 →
            </span>
          </BlurFade>

          {/* Horizontal swipe carousel on mobile (< md), 2-column grid on md+ */}
          <div className="-mx-4 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 no-scrollbar md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {PROJECTS.map((project, idx) => (
              <BlurFade
                key={project.slug}
                delay={idx * 0.05}
                className="w-[86vw] max-w-[360px] shrink-0 snap-center md:w-auto md:max-w-none"
              >
                <article className="group flex h-full flex-col justify-between rounded-[24px] border border-[#E8E8EC] bg-white p-5 shadow-[0_8px_28px_rgba(20,20,22,0.03)] transition-all hover:border-[#D4D4DC] hover:shadow-[0_14px_38px_rgba(20,20,22,0.06)] sm:p-6">
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64646E]">
                        {project.number} · {project.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${badgeColor(project.accentTint)}`}
                      >
                        Interactive Demo
                      </span>
                    </div>

                    <ProjectPreview slug={project.slug} />

                    <h3 className="mt-5 text-xl font-bold tracking-[-0.03em] text-[#141416]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#64646E]">
                      {c.projects[project.slug].tagline}
                    </p>
                    <p className="mt-3 font-mono text-[11px] font-medium text-[#141416]">
                      {c.projects[project.slug].highlightMetric}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#F1F1F5] pt-4 sm:mt-6">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E2E8] bg-white px-4 py-2 text-xs font-semibold text-[#141416] transition-colors hover:border-[#141416]"
                    >
                      {t.sections.caseStudyBtn}
                    </Link>
                    {project.isInternalDemo ? (
                      <Link
                        href={project.liveUrl}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
                      >
                        {t.sections.openDemoBtn}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30]"
                      >
                        {t.sections.openDemoBtn}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              </BlurFade>
            ))}
          </div>

          {/* MAGIC UI ANIMATED BEAM — CONNECTED ARCHITECTURE DIAGRAM */}
          <BlurFade delay={0.1} className="mt-9 sm:mt-14">
            <EcosystemBeam />
          </BlurFade>
        </section>

        {/* SEKSI 4 — MODEL KEPEMILIKAN ASET + SAVINGS CALCULATOR + 4 FORMAT SISTEM */}
        <section
          id="kepemilikan"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-20"
        >
          {/* MOBILE 2-TAB OWNERSHIP COMPARISON (< lg) — Cuts vertical stacking in half! */}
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
                <h2 className="text-2xl font-extrabold tracking-[-0.04em] text-[#141416] sm:text-3xl">
                  {t.sections.ownershipTitle}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64646E] sm:text-sm">
                  {t.sections.ownershipSub}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E5E6EC] bg-white p-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setMobileOwnershipTab("strata")}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-xs font-bold transition-all cursor-pointer",
                  mobileOwnershipTab === "strata"
                    ? "bg-[#141416] text-white shadow-xs"
                    : "text-[#64646E]"
                )}
              >
                Strata Labs (1×)
              </button>
              <button
                type="button"
                onClick={() => setMobileOwnershipTab("saas")}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-xs font-bold transition-all cursor-pointer",
                  mobileOwnershipTab === "saas"
                    ? "bg-[#141416] text-white shadow-xs"
                    : "text-[#64646E]"
                )}
              >
                SaaS Langganan
              </button>
            </div>

            <div className="mt-3">
              {mobileOwnershipTab === "strata" ? strataCard : saasCard}
            </div>
          </div>

          {/* DESKTOP 3-COLUMN COMPARISON (lg+) */}
          <div className="hidden items-stretch gap-6 lg:grid lg:grid-cols-12">
            {/* Left Intro Column */}
            <BlurFade className="flex flex-col justify-between lg:col-span-4 lg:pr-4">
              <div>
                <Image
                  src="/images/stratalab-mark.png"
                  alt={SITE_CONFIG.STUDIO_NAME}
                  width={42}
                  height={42}
                  className="h-10 w-10 rounded-xl object-contain"
                />
                <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.04em] text-[#141416] sm:text-4xl">
                  {t.sections.ownershipTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#64646E]">
                  {t.sections.ownershipSub}
                </p>
              </div>
              <p className="mt-6 font-mono text-[11px] text-[#64646E]">
                {t.sections.ownershipNote}
              </p>
            </BlurFade>

            {/* Middle Column — SaaS Subscription */}
            <BlurFade delay={0.07} className="lg:col-span-4">
              {saasCard}
            </BlurFade>

            {/* Right Column — Strata Labs One-Time Ownership */}
            <BlurFade delay={0.12} className="lg:col-span-4">
              {strataCard}
            </BlurFade>
          </div>

          {/* INTERACTIVE SAVINGS CALCULATOR (SLIDER 1-5 OUTLETS × 1-3 YEARS) */}
          <BlurFade delay={0.1}>
            <SavingsCalculator />
          </BlurFade>

          {/* 4 Modular Format Sistem (Horizontal Swipe on Mobile, Grid on sm+) */}
          <div id="layanan" className="scroll-mt-20 mt-10 sm:mt-12">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64646E]">
                  {t.sections.formatsHeading}
                </p>
                <p className="mt-0.5 text-xs text-[#64646E]">
                  {t.sections.formatsNote}
                </p>
              </div>
              <span className="font-mono text-[10px] text-[#8A8A96] sm:hidden">
                Swipe 1–4 →
              </span>
            </div>

            <div className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {SERVICE_FORMATS.map((fmt, idx) => {
                const locFmt = c.formats[idx];
                return (
                  <BlurFade
                    key={fmt.id}
                    delay={idx * 0.04}
                    className="w-[80vw] max-w-[290px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                  >
                    <a
                      href={`?format=${encodeURIComponent(fmt.title)}#brief`}
                      className="group flex h-full flex-col justify-between rounded-[20px] border border-[#E8E8EC] bg-white p-5 transition-all hover:border-[#141416] hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-semibold text-indigo-600">
                            {fmt.number}
                          </span>
                          <span className="rounded-full bg-[#F4F5F8] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#64646E]">
                            {locFmt.duration}
                          </span>
                        </div>
                        <h3 className="mt-3.5 text-[15px] font-bold tracking-[-0.02em] text-[#141416]">
                          {locFmt.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#64646E]">
                          {locFmt.description}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#141416] group-hover:underline">
                        {t.sections.chooseFormat}
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </a>
                  </BlurFade>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEKSI 5 — ALUR KERJA (IN-PLACE MOBILE STEPPER + DESKTOP 4-COL GRID) */}
        <section
          id="alur"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-20"
        >
          <BlurFade>
            <ProcessStepsInteractive />
          </BlurFade>
        </section>

        {/* SEKSI 6 — SPLIT FAQ ACCORDION + AI CONSULTANT TRIGGER */}
        <section
          id="faq"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8 lg:py-20"
        >
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <BlurFade className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {t.sections.faqEyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.04em] text-[#141416] sm:text-4xl">
                {t.sections.faqTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#64646E] sm:mt-3">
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
        <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <BlurFade>
            <EnterpriseTrustStrip />
          </BlurFade>
        </section>

        {/* SEKSI 7 — PROJECT BRIEF FORM → WHATSAPP */}
        <section
          id="brief"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8 lg:pb-28"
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
