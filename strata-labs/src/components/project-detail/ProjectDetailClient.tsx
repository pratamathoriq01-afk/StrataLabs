"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Info,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { StrataAiAgentWidget } from "@/components/sections/StrataAiAgent";
import { MediaShowcase } from "@/components/project-detail/MediaShowcase";
import { BlurFade } from "@/components/magicui/BlurFade";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function ProjectDetailClient({ project }: { project: ProjectItem }) {
  const { c } = useLanguage();
  const cs = c.caseStudy;
  const locProj = c.projects[project.slug];
  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <div className="min-h-[100dvh] bg-[#F9F9FB] text-[#141416]">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 pt-10 pb-20 sm:px-6 lg:px-8 lg:pt-14">
        {/* Breadcrumb */}
        <BlurFade>
          <Link
            href="/site#ekosistem"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E6F0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#52525C] transition-colors hover:border-indigo-300 hover:text-indigo-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {cs.backToWork}
          </Link>
        </BlurFade>

        {/* Header */}
        <BlurFade delay={0.05} className="mt-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold text-indigo-600">
              {project.number} · {project.category}
            </span>
            <span className="rounded-lg bg-emerald-50 px-3 py-0.5 text-[11px] font-semibold text-emerald-700">
              {locProj.highlightMetric}
            </span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B] sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#52525C] sm:text-lg">
                {locProj.tagline}
              </p>
            </div>

            {project.isInternalDemo ? (
              <Link
                href={project.liveUrl}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(79,70,229,0.22)] transition-all hover:bg-indigo-700"
              >
                {cs.openDemo}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(79,70,229,0.22)] transition-all hover:bg-indigo-700"
              >
                {cs.openDemo}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          {/* 3 Key Metrics Strip */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[#E6E7EE] bg-white px-5 py-4"
              >
                <p className="text-xs font-medium text-[#64646E]">
                  {m.label}
                </p>
                <p className="mt-1 font-sans text-lg font-bold tabular-nums text-[#18181B]">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          {project.demoNote && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#E6E8F7] bg-[#F4F5FC] px-4 py-3 text-xs leading-relaxed text-[#464860]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
              <span>{project.demoNote}</span>
            </div>
          )}
        </BlurFade>

        {/* Hybrid Media Showcase */}
        <BlurFade delay={0.1} className="mt-8">
          <MediaShowcase slug={project.slug} videoPath={project.videoPath} />
        </BlurFade>

        {/* Problem vs Solution */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <BlurFade delay={0.12}>
            <div className="h-full rounded-[24px] border border-[#E8E8EC] bg-white p-6 sm:p-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#64646E]">
                {cs.problemEyebrow}
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-[-0.02em] text-[#141416]">
                {cs.problemTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64646E]">
                {project.problem}
              </p>
            </div>
          </BlurFade>

          <BlurFade delay={0.16}>
            <div className="h-full rounded-[24px] border border-[#E8E8EC] bg-white p-6 sm:p-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                {cs.solutionEyebrow}
              </p>
              <h2 className="mt-2 text-xl font-bold tracking-[-0.02em] text-[#141416]">
                {cs.solutionTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64646E]">
                {project.solution}
              </p>
            </div>
          </BlurFade>
        </div>

        {/* Fitur Utama */}
        <BlurFade delay={0.18} className="mt-8">
          <div className="rounded-[24px] border border-[#E8E8EC] bg-white p-6 sm:p-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
              {cs.featuresEyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.03em] text-[#141416]">
              {cs.featuresTitle}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-start gap-3 rounded-2xl border border-[#F0F0F4] bg-[#FAFAFC] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <p className="text-sm leading-relaxed text-[#141416]">
                    {feat}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </BlurFade>

        {/* Highlighted Production Specs Box */}
        <BlurFade delay={0.2} className="mt-8">
          <div className="rounded-[24px] border border-[#D8DCF5] bg-gradient-to-br from-[#F4F5FF] via-white to-[#F2FBF7] p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                  {cs.prodEyebrow}
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-[-0.02em] text-[#141416]">
                  {cs.prodTitle}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64646E]">
                  {cs.prodSub}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.productionSpecs.map((spec) => (
                <div
                  key={spec}
                  className="flex items-start gap-2.5 rounded-xl border border-white/90 bg-white/85 px-4 py-3 text-sm font-medium text-[#141416] shadow-2xs"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>
        </BlurFade>

        {/* Bottom CTA */}
        <BlurFade delay={0.22} className="mt-10">
          <div className="mist-cta rounded-[28px] border border-[#E8E8EC] p-7 text-center sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-[#141416] sm:text-3xl">
              {cs.ctaTitle}
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#64646E]">
              {cs.ctaSub}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/site?format=${encodeURIComponent(project.recommendedFormat)}#brief`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(79,70,229,0.22)] transition-all hover:bg-indigo-700"
              >
                {cs.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </Link>
              {project.isInternalDemo ? (
                <Link
                  href={project.liveUrl}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-[#DCE0EC] bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition-colors hover:border-indigo-300 hover:bg-[#F5F6FF]"
                >
                  {cs.ctaSecondary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-[#DCE0EC] bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition-colors hover:border-indigo-300 hover:bg-[#F5F6FF]"
                >
                  {cs.ctaSecondary}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </BlurFade>

        {/* Explore Other Case Studies */}
        <BlurFade delay={0.24} className="mt-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#64646E]">
            {cs.exploreMore}
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="group rounded-2xl border border-[#E8E8EC] bg-white p-4 transition-all hover:border-[#141416]"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-[#64646E]">
                  <span>
                    {other.number} · {other.shortTag}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:text-[#141416]" />
                </div>
                <p className="mt-2 text-sm font-bold text-[#141416]">
                  {other.title}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[#64646E]">
                  {c.projects[other.slug].shortBenefit}
                </p>
              </Link>
            ))}
          </div>
        </BlurFade>
      </main>

      <Footer />
      <StrataAiAgentWidget />
    </div>
  );
}
