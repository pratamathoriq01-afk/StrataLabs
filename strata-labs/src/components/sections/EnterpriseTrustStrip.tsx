"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Database,
  Code2,
  KeyRound,
  CheckCircle2,
  ArrowRight,
  X,
  Clock,
  SlidersHorizontal,
  MessageSquare,
} from "lucide-react";
import {
  IsometricSecurityVault,
  IsometricCodeVault,
} from "@/components/visuals/IsometricArtwork";
import { useLanguage } from "@/components/providers/LanguageProvider";

const IMPACT_ICONS = [Clock, SlidersHorizontal, MessageSquare] as const;

export function EnterpriseTrustStrip() {
  const { c, v8 } = useLanguage();
  const trust = c.enterpriseTrust;
  const sec = v8.security;
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const item0 = trust.items[0];
  const item1 = trust.items[1];
  const item2 = trust.items[2];
  const item3 = trust.items[3];

  return (
    <div className="w-full min-w-0">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-indigo-600 sm:text-sm">
          {trust.eyebrow}
        </p>
        <h2 className="mt-2 text-balance text-[clamp(1.5rem,2.8vw,2.25rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
          {trust.title}
        </h2>
      </div>

      {/* ASYMMETRIC ENTERPRISE BENTO GRID (100% 8-Language Localized) */}
      <div className="mt-8 grid gap-4 lg:grid-cols-3 lg:gap-5">
        {/* Card 1 (Tall Left — lg:row-span-2) */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E4F2] bg-gradient-to-b from-white via-white to-[#F5F6FF] p-6 shadow-[0_10px_30px_rgba(24,24,27,0.03)] lg:row-span-2">
          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-[#18181B]">
              {item0?.title}
            </h3>
            <p className="mt-2 text-pretty text-xs leading-[1.68] text-[#52525C] sm:text-sm">
              {item0?.desc}
            </p>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[#DCE0F2] bg-white px-3.5 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:border-indigo-400 hover:bg-[#F5F6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            >
              {sec.inspectBtn}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mx-auto mt-6 w-full max-w-[270px]">
            <IsometricSecurityVault />
            <p className="mt-1 text-center text-[11px] font-semibold text-indigo-700/90">
              {sec.vaultCaption}
            </p>
          </div>
        </div>

        {/* Card 2 (Wide Top-Right — lg:col-span-2) */}
        <div className="grid items-center gap-5 overflow-hidden rounded-3xl border border-[#E2E4F2] bg-white p-6 shadow-[0_10px_30px_rgba(24,24,27,0.03)] sm:grid-cols-12 lg:col-span-2">
          <div className="min-w-0 sm:col-span-7">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Code2 className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-[#18181B]">
              {item2?.title}
            </h3>
            <p className="mt-2 text-pretty text-xs leading-[1.68] text-[#52525C] sm:text-sm">
              {item2?.desc}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {sec.ownershipTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F5F6FA] px-2.5 py-1 text-[11px] font-semibold text-[#3F3F46]"
                >
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-[250px] sm:col-span-5">
            <IsometricCodeVault />
            <p className="mt-1 text-center text-[11px] font-semibold text-indigo-700/90">
              {sec.analyticsCaption}
            </p>
          </div>
        </div>

        {/* Card 3 (Mid-Left) */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#E2E4F2] bg-white p-6 shadow-[0_10px_30px_rgba(24,24,27,0.03)]">
          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Database className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-bold tracking-[-0.015em] text-[#18181B]">
              {item1?.title}
            </h3>
            <p className="mt-2 text-pretty text-xs leading-[1.68] text-[#52525C]">
              {item1?.desc}
            </p>
          </div>
        </div>

        {/* Card 4 (Mid-Right) */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#E2E4F2] bg-white p-6 shadow-[0_10px_30px_rgba(24,24,27,0.03)]">
          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <KeyRound className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-bold tracking-[-0.015em] text-[#18181B]">
              {item3?.title}
            </h3>
            <p className="mt-2 text-pretty text-xs leading-[1.68] text-[#52525C]">
              {item3?.desc}
            </p>
          </div>
        </div>

        {/* Card 5 (Full-Width Bottom Impact Strip) */}
        <div className="rounded-3xl border border-[#E2E4F2] bg-white p-6 shadow-[0_10px_30px_rgba(24,24,27,0.03)] sm:p-7 lg:col-span-3">
          <div className="grid gap-6 divide-y divide-[#F0F1F6] sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-y-0">
            {sec.impactMetrics.map((m, idx) => {
              const Icon = IMPACT_ICONS[idx] ?? Clock;
              return (
                <div
                  key={m.value}
                  className={
                    idx === 0
                      ? "flex items-start gap-3.5 sm:pr-6"
                      : idx === 1
                        ? "flex items-start gap-3.5 pt-5 sm:px-6 sm:pt-0"
                        : "flex items-start gap-3.5 pt-5 sm:pl-6 sm:pt-0"
                  }
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F3FF] text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-2xl font-extrabold tracking-tight tabular-nums text-[#18181B]">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs leading-[1.55] text-[#52525C]">
                      {m.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* PORTALED VERIFIABLE SECURITY SPECIFICATIONS MODAL */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <div
                className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
                aria-labelledby="security-modal-title"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setModalOpen(false)}
                  className="fixed inset-0 bg-[#18181B]/50 backdrop-blur-xs"
                />

                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 max-h-[85dvh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#E2E4F0] bg-white p-6 shadow-[0_28px_70px_rgba(24,24,27,0.22)] sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-[#F0F1F6] pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                        <ShieldCheck className="h-5 w-5" />
                      </span>
                      <div>
                        <h3
                          id="security-modal-title"
                          className="text-base font-bold text-[#18181B] sm:text-lg"
                        >
                          {sec.modalTitle}
                        </h3>
                        <p className="text-xs text-[#64646E]">{sec.modalSub}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      aria-label={sec.closeBtn}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E4E6F0] text-[#52525C] hover:border-indigo-300 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 divide-y divide-[#F0F1F6]">
                    {sec.specs.map((spec) => (
                      <div key={spec.label} className="py-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#18181B]">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            {spec.label}
                          </span>
                          <span className="rounded-md bg-[#F4F3FF] px-2 py-0.5 font-sans text-[11px] font-semibold text-indigo-700">
                            {spec.value}
                          </span>
                        </div>
                        <p className="mt-1 pl-5 text-xs leading-relaxed text-[#52525C]">
                          {spec.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex justify-end border-t border-[#F0F1F6] pt-4">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="inline-flex min-h-[40px] items-center rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                    >
                      {sec.closeBtn}
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
