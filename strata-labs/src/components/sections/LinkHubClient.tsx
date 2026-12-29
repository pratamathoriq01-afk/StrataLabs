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
} from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { PROJECTS, type ProjectSlug } from "@/data/projects";
import { SocialLinksRow } from "@/components/ui/SocialIcons";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { BorderBeam } from "@/components/magicui/BorderBeam";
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
        iconBg: "bg-emerald-50 border-emerald-100",
        tag: "bg-emerald-50 text-emerald-700",
        metric: "text-emerald-700",
      };
    case "equilens":
      return {
        iconBg: "bg-indigo-50 border-indigo-100",
        tag: "bg-indigo-50 text-indigo-700",
        metric: "text-indigo-700",
      };
    case "menu-digital":
      return {
        iconBg: "bg-amber-50 border-amber-100",
        tag: "bg-amber-50 text-amber-800",
        metric: "text-amber-800",
      };
    case "kasir-pos":
      return {
        iconBg: "bg-sky-50 border-sky-100",
        tag: "bg-sky-50 text-sky-700",
        metric: "text-sky-700",
      };
  }
}

export function LinkHubClient({ waUrl }: { waUrl: string }) {
  const { t, c } = useLanguage();
  const hub = c.hub;

  const openAiAssistant = () => {
    window.dispatchEvent(new CustomEvent("strata-open-ai-agent"));
  };

  return (
    <main className="mist-bio-top min-h-[100dvh] overflow-x-clip px-4 pt-5 pb-24 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col">
        {/* TOP UTILITY BAR */}
        <BlurFade
          delay={0.02}
          className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3"
        >
          <div className="flex items-center gap-2.5">
            <Link href="/site" className="group flex items-center">
              <Image
                src="/images/stratalab-logo.png"
                alt={SITE_CONFIG.STUDIO_NAME}
                width={132}
                height={32}
                priority
                className="h-6 w-auto object-contain transition-opacity group-hover:opacity-85 sm:h-7"
              />
            </Link>
            <span className="hidden rounded-full border border-[#E6E7EE] bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#64646E] sm:inline-flex">
              {SITE_CONFIG.HANDLE}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8EC] bg-white/90 px-2.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#141416] shadow-2xs backdrop-blur-sm sm:gap-2 sm:px-3 sm:text-[10px]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="max-w-[138px] truncate sm:max-w-none">
                {t.bio.availability}
              </span>
            </div>
            <LanguageSwitcher />
          </div>
        </BlurFade>

        {/* MAIN EDITORIAL BENTO GRID */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT COLUMN — FOUNDER IDENTITY EDITORIAL CARD */}
          <BlurFade delay={0.06} className="min-w-0 lg:col-span-5">
            <section className="flex h-full flex-col justify-between rounded-[28px] border border-[#E8E8EC] bg-white p-5 shadow-[0_14px_40px_rgba(20,20,22,0.04)] sm:p-6">
              <div>
                {/* Framed Editorial Studio Portrait */}
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[20px] border border-[#ECECF2] bg-[#F3F4F8] lg:aspect-[4/4.3]">
                  <Image
                    src={SITE_CONFIG.FOUNDER_IMAGE}
                    alt={`${SITE_CONFIG.FOUNDER_NAME}, ${SITE_CONFIG.STUDIO_NAME}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-[50%_18%]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-white/75 bg-white/92 px-3.5 py-2.5 shadow-sm backdrop-blur-md">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#141416]">
                        {SITE_CONFIG.FOUNDER_ROLE}
                      </p>
                      <p className="truncate font-mono text-[10px] text-[#64646E]">
                        {SITE_CONFIG.LOCATION}
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
                  </div>
                </div>

                {/* Pitch Copy (Zero Double-Name Duplication) */}
                <div className="mt-5">
                  <h1 className="text-balance text-xl font-extrabold tracking-[-0.03em] text-[#141416] sm:text-2xl">
                    {SITE_CONFIG.FOUNDER_NAME} · {SITE_CONFIG.STUDIO_NAME}
                  </h1>
                  <p className="mt-2 text-pretty text-sm leading-[1.6] text-[#52525C]">
                    {t.bio.tagline}
                  </p>
                </div>

                {/* Primary CTA Pair */}
                <div className="mt-5 space-y-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141416] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(20,20,22,0.16)] transition-all hover:bg-[#2A2A30] active:scale-[0.99]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t.bio.ctaWa}
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <Link
                    href="/site"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E2E3EC] bg-[#FAFAFC] px-5 py-3 text-xs font-semibold text-[#141416] transition-all hover:border-[#141416] hover:bg-white"
                  >
                    <Layers className="h-3.5 w-3.5 text-indigo-600" />
                    {hub.enterStudioBtn}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Bottom Trust + Social Strip */}
              <div className="mt-6 border-t border-[#F1F1F5] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[#64646E]">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    {hub.trustCaption}
                  </span>
                  <SocialLinksRow />
                </div>
              </div>
            </section>
          </BlurFade>

          {/* RIGHT COLUMN — STUDIO PORTAL + 2×2 RICH DEMO BENTO + AI STRIP */}
          <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-7">
            {/* 1. Featured Studio Portal Card (Fixed BorderBeam) */}
            <BlurFade delay={0.1}>
              <Link
                href="/site"
                className="group relative block overflow-hidden rounded-[26px] border border-[#DCE0F7] bg-gradient-to-br from-[#F7F8FF] via-white to-[#F4FBF8] p-5 shadow-[0_12px_34px_rgba(79,70,229,0.06)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(79,70,229,0.1)] sm:p-6"
              >
                <BorderBeam
                  duration={10}
                  colorFrom="#6366F1"
                  colorTo="#10B981"
                />
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
                      <Layers className="h-3 w-3" />
                      {t.bio.studioLabel}
                    </div>
                    <h2 className="mt-2.5 text-lg font-extrabold tracking-[-0.03em] text-[#141416] sm:text-xl">
                      {SITE_CONFIG.STUDIO_NAME} Studio
                    </h2>
                    <p className="mt-1 max-w-lg text-xs leading-relaxed text-[#64646E] sm:text-sm">
                      {t.bio.studioDesc}
                    </p>
                  </div>

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E2E4F0] bg-white text-[#141416] shadow-2xs transition-all group-hover:border-[#141416] group-hover:bg-[#141416] group-hover:text-white">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>

                {/* 3 Micro-KPI Pills */}
                <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2 border-t border-[#EAECF8] pt-3.5">
                  {[hub.kpiSystems, hub.kpiZeroRent, hub.kpiStandard].map(
                    (kpi) => (
                      <span
                        key={kpi}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E8EAF5] bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold text-[#141416]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {kpi}
                      </span>
                    )
                  )}
                </div>
              </Link>
            </BlurFade>

            {/* 2. 4 Rich Product Bento Cards (2×2 Grid) */}
            <BlurFade delay={0.14}>
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64646E]">
                  {t.bio.demosHeading}
                </span>
                <Link
                  href="/site#ekosistem"
                  className="text-xs font-semibold text-[#141416] hover:underline"
                >
                  {t.bio.caseStudies}
                </Link>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {PROJECTS.map((project) => {
                  const style = projectSurfaceStyle(project.slug);
                  const locProj = c.projects[project.slug];
                  const locStat = c.showcase.stats[project.slug];

                  return (
                    <article
                      key={project.slug}
                      className="group flex flex-col justify-between rounded-[22px] border border-[#E8E8EC] bg-white p-4 shadow-[0_6px_22px_rgba(20,20,22,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#C9CBD8] hover:shadow-[0_12px_30px_rgba(20,20,22,0.06)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${style.iconBg}`}
                          >
                            <ProjectIcon slug={project.slug} />
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${style.tag}`}
                          >
                            {project.shortTag}
                          </span>
                        </div>

                        <h3 className="mt-3 text-[15px] font-bold tracking-[-0.02em] text-[#141416]">
                          {project.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#64646E]">
                          {locProj.shortBenefit}
                        </p>

                        {/* Compact Proof Metric Box */}
                        <div className="mt-3 rounded-xl border border-[#F0F0F5] bg-[#FAFAFC] px-3 py-2">
                          <p className="font-mono text-[9px] uppercase tracking-wider text-[#8A8A96]">
                            {locStat.stat2Label}
                          </p>
                          <p
                            className={`mt-0.5 truncate font-mono text-xs font-bold ${style.metric}`}
                          >
                            {locStat.stat2Text}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#F3F3F7] pt-3">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-[11px] font-semibold text-[#64646E] transition-colors hover:text-[#141416]"
                        >
                          {hub.caseStudyShort}
                        </Link>
                        {project.isInternalDemo ? (
                          <Link
                            href={project.liveUrl}
                            className="inline-flex items-center gap-1 rounded-full bg-[#141416] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#2A2A30]"
                          >
                            {hub.openDemoShort}
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        ) : (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[#141416] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#2A2A30]"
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

            {/* 3. Interactive AI Consultant Quick-Trigger Strip */}
            <BlurFade delay={0.18}>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-[#DCE0F7] bg-gradient-to-r from-[#F5F6FF] via-white to-[#F2FBF7] p-4 shadow-2xs">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#141416] text-white">
                    <Sparkles className="h-4 w-4 text-indigo-300" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#141416] sm:text-sm">
                      {hub.aiStripTitle}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#64646E]">
                      {hub.aiStripSub}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openAiAssistant}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#141416] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A30] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
                  {hub.aiStripBtn}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </BlurFade>
          </div>
        </div>

        {/* MINIMAL FOOTER */}
        <BlurFade
          delay={0.22}
          className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAEBF0] pt-5 text-center sm:text-left"
        >
          <p className="font-mono text-[11px] text-[#64646E]">
            {t.bio.footer}
          </p>
          <p className="font-mono text-[11px] text-[#8E8E98]">
            {SITE_CONFIG.LOCATION} · {SITE_CONFIG.HANDLE}
          </p>
        </BlurFade>
      </div>

      <StrataAiAgentWidget />
    </main>
  );
}
