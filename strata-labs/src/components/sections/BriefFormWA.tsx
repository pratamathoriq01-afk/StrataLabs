"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Copy,
  Check,
  Calculator,
  X,
} from "lucide-react";
import { BRIEF_FORMAT_OPTIONS, BUDGET_OPTIONS } from "@/data/config";
import { buildBriefWhatsAppUrl } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface CalculatorPrefillDetail {
  outlets: number;
  years: number;
  tierLabel: string;
  netSavings: number;
  breakEvenMonths: number;
}

interface ChatPrefillDetail {
  notes?: string;
  recommendedFormat?: string;
  badge?: string;
}

export function BriefFormWA() {
  const { t, c, v8 } = useLanguage();
  const b = c.brief;
  const bx = v8.briefExtra;
  const searchParams = useSearchParams();
  const initialFormatParam = searchParams.get("format");

  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [format, setFormat] = useState<string>(BRIEF_FORMAT_OPTIONS[0]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [notes, setNotes] = useState("");
  const [attachedSim, setAttachedSim] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!initialFormatParam) return;
    const matched = BRIEF_FORMAT_OPTIONS.find(
      (opt) => opt.toLowerCase() === initialFormatParam.toLowerCase()
    );
    if (matched) {
      setFormat(matched);
    }
  }, [initialFormatParam]);

  // Listen for smooth no-reload format selection from #layanan cards
  useEffect(() => {
    const onSelectFormat = (event: Event) => {
      const customEvent = event as CustomEvent<{ format?: string }>;
      const requested = customEvent.detail?.format;
      if (!requested) return;
      const matched = BRIEF_FORMAT_OPTIONS.find(
        (opt) => opt.toLowerCase() === requested.toLowerCase()
      );
      if (matched) {
        setFormat(matched);
      }
    };
    window.addEventListener("strata-select-format", onSelectFormat);
    return () =>
      window.removeEventListener("strata-select-format", onSelectFormat);
  }, []);

  // Feature F1: Listen for Smart Savings Calculator Auto-Fill
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const customEvent = event as CustomEvent<CalculatorPrefillDetail>;
      const detail = customEvent.detail;
      if (!detail) return;

      const formattedSavings = `Rp ${detail.netSavings.toLocaleString("id-ID")}`;
      const summaryLine = bx.buildSimSummary(
        detail.outlets,
        detail.years,
        detail.tierLabel,
        formattedSavings,
        detail.breakEvenMonths
      );

      setFormat(BRIEF_FORMAT_OPTIONS[1]);
      setBudget(
        detail.outlets >= 3 ? BUDGET_OPTIONS[2] : BUDGET_OPTIONS[1]
      );
      setAttachedSim(
        bx.buildSimBadge(detail.outlets, detail.years, formattedSavings)
      );
      setNotes(summaryLine);
    };

    window.addEventListener("strata-prefill-calculator", onPrefill);
    return () =>
      window.removeEventListener("strata-prefill-calculator", onPrefill);
  }, [bx]);

  // Strata AI Closer v2.0: Listen for 1-Click Chat-to-Brief Auto-Fill (same page + cross-page sessionStorage)
  useEffect(() => {
    const applyChatPrefill = (detail: ChatPrefillDetail | null) => {
      if (!detail) return;
      if (detail.recommendedFormat) {
        const matched = BRIEF_FORMAT_OPTIONS.find(
          (opt) => opt.toLowerCase() === detail.recommendedFormat?.toLowerCase()
        );
        if (matched) setFormat(matched);
      }
      if (detail.notes) {
        setNotes(detail.notes);
      }
      setAttachedSim(detail.badge || c.ai.chatAttachedBadge);
    };

    try {
      const stored = sessionStorage.getItem("strata-chat-brief");
      if (stored) {
        sessionStorage.removeItem("strata-chat-brief");
        applyChatPrefill(JSON.parse(stored) as ChatPrefillDetail);
      }
    } catch {
      // ignore storage errors
    }

    const onChatPrefill = (event: Event) => {
      const customEvent = event as CustomEvent<ChatPrefillDetail>;
      applyChatPrefill(customEvent.detail);
    };

    window.addEventListener("strata-prefill-chat", onChatPrefill);
    return () =>
      window.removeEventListener("strata-prefill-chat", onChatPrefill);
  }, [c.ai.chatAttachedBadge]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = buildBriefWhatsAppUrl({
      name,
      businessName,
      format,
      budget,
      notes,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Feature F4: 1-Click Copy Structured Brief Summary (100% Localized in Active Language)
  const handleCopyBrief = async () => {
    const formatIdx = BRIEF_FORMAT_OPTIONS.indexOf(
      format as (typeof BRIEF_FORMAT_OPTIONS)[number]
    );
    const localizedFormat =
      formatIdx >= 0 ? (b.formatOptions[formatIdx] ?? format) : format;
    const budgetIdx = BUDGET_OPTIONS.indexOf(
      budget as (typeof BUDGET_OPTIONS)[number]
    );
    const localizedBudget =
      budgetIdx >= 0 ? (bx.budgetOptions[budgetIdx] ?? budget) : budget;

    const summaryText = [
      `Strata Labs`,
      `${b.nameLabel}: ${name || "-"}`,
      `${b.bizLabel}: ${businessName || "-"}`,
      `${b.formatLabel}: ${localizedFormat}`,
      `${b.budgetLabel}: ${localizedBudget}`,
      `${b.notesLabel}: ${notes || "-"}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#DCE0F4] bg-gradient-to-br from-[#F4F5FF] via-[#F9FAFE] to-[#F4FBF8] p-6 shadow-[0_18px_48px_rgba(79,70,229,0.05)] sm:p-10 lg:p-12">
      {/* Soft Light-Enterprise Mist Glow (Zero Dark Pothole) */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-emerald-200/25 blur-3xl" />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs font-semibold text-indigo-600 sm:text-sm">
            {t.sections.briefBadge}
          </p>
          <h2 className="mt-2.5 text-balance text-[clamp(1.55rem,2.8vw,2.35rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
            {t.sections.briefTitle}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-[1.68] text-[#52525C] sm:text-[15px]">
            {t.sections.briefSub}
          </p>

          <div className="mt-5 inline-flex items-start gap-2 rounded-xl border border-emerald-200/80 bg-white/85 px-3.5 py-2.5 text-xs text-[#3F3F46] shadow-2xs backdrop-blur-sm">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              <strong className="font-semibold text-emerald-800">
                {b.riskBadgeStrong}
              </strong>{" "}
              {b.riskBadgeRest}
            </span>
          </div>

          <ul className="mt-5 space-y-3 text-sm text-[#3F3F46]">
            {b.checkmarks.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span className="font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#E2E5F2] bg-white p-5 shadow-[0_14px_38px_rgba(24,24,27,0.05)] sm:p-7"
          >
            {attachedSim && (
              <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                <span className="flex min-w-0 items-center gap-1.5 font-semibold">
                  <Calculator className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                  <span className="truncate">{attachedSim}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setAttachedSim(null)}
                  aria-label="Hapus lampiran simulasi"
                  className="shrink-0 rounded-md p-0.5 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="brief-name"
                  className="mb-1.5 block text-xs font-semibold text-[#18181B]"
                >
                  {b.nameLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={b.namePlaceholder}
                  className="w-full rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#18181B] outline-none transition-all placeholder:text-[#9A9AA6] focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-business"
                  className="mb-1.5 block text-xs font-semibold text-[#18181B]"
                >
                  {b.bizLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="brief-business"
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={b.bizPlaceholder}
                  className="w-full rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#18181B] outline-none transition-all placeholder:text-[#9A9AA6] focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
                />
              </div>
            </div>

            {/* Full-Width Format Sistem Select */}
            <div className="mt-4">
              <label
                htmlFor="brief-format"
                className="mb-1.5 block text-xs font-semibold text-[#18181B]"
              >
                {b.formatLabel}
              </label>
              <select
                id="brief-format"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3 py-2.5 text-xs text-[#18181B] outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 sm:px-3.5 sm:text-sm"
              >
                {BRIEF_FORMAT_OPTIONS.map((opt, idx) => (
                  <option key={opt} value={opt}>
                    {b.formatOptions[idx] ?? opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label
                htmlFor="brief-budget"
                className="mb-1.5 block text-xs font-semibold text-[#18181B]"
              >
                {b.budgetLabel}
              </label>
              <select
                id="brief-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3 py-2.5 text-xs text-[#18181B] outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 sm:px-3.5 sm:text-sm"
              >
                {BUDGET_OPTIONS.map((opt, idx) => (
                  <option key={opt} value={opt}>
                    {bx.budgetOptions[idx] ?? opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label
                htmlFor="brief-notes"
                className="mb-1.5 block text-xs font-semibold text-[#18181B]"
              >
                {b.notesLabel}
              </label>
              <textarea
                id="brief-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={b.notesPlaceholder}
                className="w-full resize-none rounded-xl border border-[#E2E4EC] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#18181B] outline-none transition-all placeholder:text-[#9A9AA6] focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
              />
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="submit"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(79,70,229,0.25)] transition-all hover:bg-indigo-700 active:scale-[0.99] cursor-pointer"
              >
                {t.sections.briefSubmit}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#DCE0EC] bg-white px-4 py-3 text-xs font-semibold text-[#3F3F46] transition-colors hover:border-indigo-300 hover:bg-[#F5F6FF] hover:text-indigo-700 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>{bx.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{bx.copyBtn}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Clean Single-Accent Subtle Bottom Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-indigo-400/45 to-transparent"
      />
    </div>
  );
}
