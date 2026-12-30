"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  LineChart,
  UtensilsCrossed,
  ReceiptText,
  MessageCircle,
  Layers,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { PROJECTS, type ProjectSlug } from "@/data/projects";
import { SocialLinksRow } from "@/components/ui/SocialIcons";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { BlurFade } from "@/components/magicui/BlurFade";
import { StrataAiAgentWidget } from "@/components/sections/StrataAiAgent";
import { useLanguage } from "@/components/providers/LanguageProvider";

function ProjectIcon({ slug }: { slug: ProjectSlug }) {
  switch (slug) {
    case "marginlab":
      return <Calculator className="h-4 w-4 text-emerald-700" />;
    case "equilens":
      return <LineChart className="h-4 w-4 text-indigo-700" />;
    case "menu-digital":
      return <UtensilsCrossed className="h-4 w-4 text-amber-700" />;
    case "kasir-pos":
      return <ReceiptText className="h-4 w-4 text-sky-700" />;
  }
}

function projectSurfaceStyle(slug: ProjectSlug) {
  switch (slug) {
    case "marginlab":
      return {
        iconBg: "bg-emerald-50/80 border-emerald-200/70",
        tag: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
        dot: "bg-emerald-500",
        metric: "text-emerald-700",
      };
    case "equilens":
      return {
        iconBg: "bg-indigo-50/80 border-indigo-200/70",
        tag: "bg-indigo-50 text-indigo-700 border-indigo-200/60",
        dot: "bg-indigo-500",
        metric: "text-indigo-700",
      };
    case "menu-digital":
      return {
        iconBg: "bg-amber-50/80 border-amber-200/70",
        tag: "bg-amber-50 text-amber-800 border-amber-200/60",
        dot: "bg-amber-500",
        metric: "text-amber-800",
      };
    case "kasir-pos":
      return {
        iconBg: "bg-sky-50/80 border-sky-200/70",
        tag: "bg-sky-50 text-sky-700 border-sky-200/60",
        dot: "bg-sky-500",
        metric: "text-sky-700",
      };
  }
}

export function LinkHubClient({ waUrl }: { waUrl: string }) {
  const { t, c, v8, localeMeta } = useLanguage();
  const hub = c.hub;

  const openAiAssistant = () => {
    window.dispatchEvent(new CustomEvent("strata-open-ai-agent"));
  };

  return (
    <div className="min-h-[100dvh] overflow-x-clip bg-[#F8F9FC] text-[#18181B]">
      {/* ENTERPRISE STICKY HEADER BAR — Unified Visual DNA with /site */}
      <header className="sticky top-0 z-40 border-b border-[#E6E8F2]/90 bg-white/88 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/site" className="group flex shrink-0 items-center">
              <Image
                src="/images/stratalab-logo.png"
                alt={SITE_CONFIG.STUDIO_NAME}
                width={132}
                height={32}
                priority
                className="h-6 w-auto object-contain transition-opacity group-hover:opacity-85 sm:h-7"
              />
            </Link>
            <span className="hidden h-4 w-px bg-[#E2E4F0] sm:inline-block" />
            <span className="hidden truncate text-xs font-medium text-[#64646E] sm:inline-block">
              {SITE_CONFIG.HANDLE}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E6F0] bg-[#FAFAFC] px-2.5 py-1.5 text-[11px] font-semibold text-[#18181B] sm:gap-2 sm:px-3">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="sm:hidden">{v8.mobileSlotBadge}</span>
              <span className="hidden sm:inline">{t.bio.availability}</span>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* SUBTLE ENTERPRISE ATMOSPHERIC WASH + PORTAL GRID */}
      <main className="relative px-4 pt-6 pb-24 sm:px-6 sm:pt-9 sm:pb-16 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_75%_65%_at_50%_-15%,rgba(79,70,229,0.08),transparent_72%)]"
        />

        <div className="relative mx-auto w-full max-w-6xl">
          {/* ASYMMETRIC ENTERPRISE PORTAL GRID — Zero Awkward Stretched Void */}
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-7">
            {/* LEFT COLUMN — STICKY EXECUTIVE FOUNDER PROFILE */}
            <BlurFade delay={0.04} className="min-w-0 lg:sticky lg:top-24 lg:col-span-4">
              <section className="overflow-hidden rounded-[24px] border border-[#E2E5F2] bg-white shadow-[0_14px_38px_rgba(24,24,27,0.04)]">
                {/* Editorial Portrait with Seamless Dark-Glass Executive Nameplate */}
                <div className="p-3 pb-0">
                  <div className="relative aspect-[4/3.85] w-full overflow-hidden rounded-[18px] bg-[#181822]">
                    <Image
                      src={SITE_CONFIG.FOUNDER_IMAGE}
                      alt={`${SITE_CONFIG.FOUNDER_NAME}, ${SITE_CONFIG.STUDIO_NAME}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="object-cover object-[50%_12%]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F1020]/90 via-[#0F1020]/40 to-transparent" />
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#121324]/70 px-3.5 py-2.5 backdrop-blur-md">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">
                          {SITE_CONFIG.FOUNDER_ROLE}
                        </p>
                        <p className="truncate text-[11px] font-medium text-indigo-100/80">
                          {localeMeta.location}
                        </p>
                      </div>
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
                    </div>
                  </div>
                </div>

                {/* Executive Bio & Hierarchy */}
                <div className="p-5 sm:p-6">
                  <div>
                    <h1 className="text-balance text-xl font-extrabold leading-[1.2] tracking-[-0.02em] text-[#18181B]">
                      {SITE_CONFIG.FOUNDER_NAME} · {SITE_CONFIG.STUDIO_NAME}
                    </h1>
                    <p className="mt-2 text-pretty text-[13px] leading-[1.68] text-[#52525C] sm:text-sm">
                      {t.bio.tagline}
                    </p>
                  </div>

                  {/* Compact Hairline Institutional Proof Pair */}
                  <div className="mt-4 grid grid-cols-2 divide-x divide-[#ECEDF4] rounded-xl border border-[#ECEDF4] bg-[#FAFAFD] py-2.5">
                    <div className="px-3">
                      <p className="font-sans text-sm font-bold tabular-nums text-[#18181B]">
                        {v8.heroProofs[0]?.value ?? "4 Sistem"}
                      </p>
                      <p className="mt-0.5 truncate text-[10.5px] font-medium text-[#64646E]">
                        {v8.heroProofs[0]?.label}
                      </p>
                    </div>
                    <div className="px-3">
                      <p className="font-sans text-sm font-bold tabular-nums text-indigo-700">
                        {v8.heroProofs[3]?.value ?? "100%"}
                      </p>
                      <p className="mt-0.5 truncate text-[10.5px] font-medium text-[#64646E]">
                        {v8.heroProofs[3]?.label}
                      </p>
                    </div>
                  </div>

                  {/* Primary Conversion CTA + Calm Secondary Link */}
                  <div className="mt-5 space-y-2.5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(79,70,229,0.22)] transition-all hover:bg-indigo-700 active:scale-[0.99]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.bio.ctaWa}
                      <ArrowRight className="h-4 w-4" />
                    </a>

                    <Link
                      href="/site#brief"
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[#DCE0EC] bg-white px-4 py-2.5 text-xs font-semibold text-[#3F3F46] transition-all hover:border-indigo-300 hover:bg-[#F6F7FF] hover:text-indigo-700"
                    >
                      <FileText className="h-3.5 w-3.5 text-indigo-600" />
                      {hub.sendBriefBtn}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {/* Grounded Security & Social Footer (Zero Dead Space!) */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0F1F6] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#64646E]">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      {hub.trustCaption}
                    </span>
                    <SocialLinksRow />
                  </div>
                </div>
              </section>
            </BlurFade>

            {/* RIGHT COLUMN — DEEP-INDIGO SIGNATURE BANNER + 2×2 ENTERPRISE PRODUCT CATALOG + AI CONCIERGE */}
            <div className="flex min-w-0 flex-col gap-6 lg:col-span-8">
              {/* 1. Light-First Soft-Indigo Enterprise Studio Portal Card (100% Cohesive with /site) */}
              <BlurFade delay={0.08}>
                <Link
                  href="/site"
                  className="group relative block overflow-hidden rounded-[24px] border border-[#D4D9F8] bg-gradient-to-br from-[#F4F5FF] via-white to-[#F4FBF8] p-6 text-[#18181B] shadow-[0_14px_38px_rgba(79,70,229,0.06)] transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-[0_18px_46px_rgba(79,70,229,0.1)] sm:p-7"
                >
                  {/* Subtle Light Mist Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-200/30 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-emerald-200/20 blur-3xl"
                  />

                  <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                    <div className="min-w-0 max-w-xl">
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/70 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 shadow-2xs">
                        <Layers className="h-3 w-3 text-indigo-600" />
                        {t.bio.studioLabel}
                      </div>
                      <h2 className="mt-3 text-xl font-extrabold tracking-[-0.025em] text-[#18181B] sm:text-2xl">
                        {SITE_CONFIG.STUDIO_NAME} Studio
                      </h2>
                      <p className="mt-1.5 text-pretty text-xs leading-[1.68] text-[#52525C] sm:text-sm">
                        {t.bio.studioDesc}
                      </p>
                    </div>

                    <span className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(79,70,229,0.2)] transition-all group-hover:bg-indigo-700">
                      {hub.enterStudioBtn}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  {/* Clean 3-Column Hairline KPI Bar */}
                  <div className="relative z-10 mt-6 grid grid-cols-1 gap-2.5 border-t border-[#E4E7F5] pt-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#E4E7F5]">
                    {[hub.kpiSystems, hub.kpiZeroRent, hub.kpiStandard].map(
                      (kpi, i) => (
                        <div
                          key={kpi}
                          className={
                            i === 0
                              ? "flex items-center gap-2 sm:pr-4"
                              : "flex items-center gap-2 sm:px-4"
                          }
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span className="text-xs font-semibold text-[#18181B]">
                            {kpi}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </Link>
              </BlurFade>

              {/* 2. 4 Enterprise Live System Cards (Calm Hairline Buttons, Zero Competing Indigo Clutter) */}
              <BlurFade delay={0.12}>
                <div className="mb-3.5 flex items-center justify-between gap-2 px-0.5">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                    <span className="text-xs font-bold tracking-[-0.01em] text-[#18181B] sm:text-[13px]">
                      {t.bio.demosHeading}
                    </span>
                  </div>
                  <Link
                    href="/site#ekosistem"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 transition-colors hover:text-indigo-900 hover:underline"
                  >
                    {t.bio.caseStudies}
                  </Link>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {PROJECTS.map((project) => {
                    const style = projectSurfaceStyle(project.slug);
                    const locProj = c.projects[project.slug];
                    const locStat = c.showcase.stats[project.slug];

                    return (
                      <article
                        key={project.slug}
                        className="group flex flex-col justify-between rounded-[20px] border border-[#E2E5F2] bg-white p-5 shadow-[0_6px_22px_rgba(24,24,27,0.025)] transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-[0_14px_34px_rgba(79,70,229,0.07)]"
                      >
                        <div>
                          {/* Top Row: Numbered Category + Refined Short Tag */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${style.iconBg}`}
                              >
                                <ProjectIcon slug={project.slug} />
                              </span>
                              <span className="truncate text-[11px] font-semibold text-[#64646E]">
                                {project.number} · {localeMeta.categories[project.slug]}
                              </span>
                            </div>
                            <span
                              className={`shrink-0 rounded-lg border px-2 py-0.5 text-[10px] font-bold ${style.tag}`}
                            >
                              {localeMeta.shortTags[project.slug]}
                            </span>
                          </div>

                          {/* Product Name & Value Proposition */}
                          <h3 className="mt-3.5 text-base font-extrabold tracking-[-0.015em] text-[#18181B]">
                            {project.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-[1.6] text-[#52525C]">
                            {locProj.shortBenefit}
                          </p>

                          {/* Clean Hairline Proof Metric (De-Boxed Enterprise Typography) */}
                          <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-[#F1F2F7] pt-3">
                            <span className="truncate text-[11px] font-medium text-[#71717A]">
                              {locStat.stat2Label}
                            </span>
                            <span
                              className={`shrink-0 font-sans text-xs font-bold tabular-nums ${style.metric}`}
                            >
                              {locStat.stat2Text}
                            </span>
                          </div>
                        </div>

                        {/* Calm Enterprise Action Bar — Outlined Secondary Demo CTA */}
                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F1F2F7] pt-3.5">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="text-xs font-semibold text-[#52525C] transition-colors hover:text-indigo-700"
                          >
                            {hub.caseStudyShort}
                          </Link>
                          {project.isInternalDemo ? (
                            <Link
                              href={project.liveUrl}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE0EC] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#18181B] transition-all group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"
                            >
                              {hub.openDemoShort}
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          ) : (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE0EC] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#18181B] transition-all group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"
                            >
                              {hub.openDemoShort}
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </BlurFade>

              {/* 3. Refined Enterprise AI Concierge Bar */}
              <BlurFade delay={0.16}>
                <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#DCE0F7] bg-gradient-to-r from-[#F4F5FF] via-white to-[#F2FBF7] p-5 shadow-[0_6px_22px_rgba(79,70,229,0.03)] sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold tracking-[-0.01em] text-[#18181B]">
                        {hub.aiStripTitle}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#52525C]">
                        {hub.aiStripSub}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={openAiAssistant}
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-4 py-2 text-xs font-semibold text-indigo-700 shadow-2xs transition-all hover:border-indigo-600 hover:bg-indigo-600 hover:text-white cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {hub.aiStripBtn}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </BlurFade>
            </div>
          </div>

          {/* GROUNDED ENTERPRISE FOOTER (With Right Clearance for 52px AI Launcher) */}
          <BlurFade
            delay={0.2}
            className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E6F0] pt-6 text-center sm:pr-16 sm:text-left"
          >
            <p className="text-xs text-[#64646E]">{t.bio.footer}</p>
            <p className="text-xs font-medium text-[#64646E]">
              {localeMeta.location} · {SITE_CONFIG.HANDLE}
            </p>
          </BlurFade>
        </div>
      </main>

      <StrataAiAgentWidget />
    </div>
  );
}
