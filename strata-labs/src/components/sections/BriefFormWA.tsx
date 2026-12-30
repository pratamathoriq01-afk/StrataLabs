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

export function BriefFormWA() {
  const { locale, t, c } = useLanguage();
  const b = c.brief;
  const isIdOrMs = locale === "id" || locale === "ms";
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
      const summaryLine = isIdOrMs
        ? `Simulasi kalkulator: ${detail.outlets} outlet, durasi ${detail.years} tahun (${detail.tierLabel}), estimasi hemat ${formattedSavings} (balik modal ~${detail.breakEvenMonths} bln).`
        : `Calculator simulation: ${detail.outlets} outlet(s), ${detail.years} yr horizon (${detail.tierLabel}), est. savings ${formattedSavings} (break-even ~${detail.breakEvenMonths} mo).`;

      setFormat(BRIEF_FORMAT_OPTIONS[1]);
      setBudget(
        detail.outlets >= 3 ? BUDGET_OPTIONS[2] : BUDGET_OPTIONS[1]
      );
      setAttachedSim(
        isIdOrMs
          ? `${detail.outlets} Outlet · ${detail.years} Thn · Hemat ${formattedSavings}`
          : `${detail.outlets} Outlets · ${detail.years} Yrs · Save ${formattedSavings}`
      );
      setNotes((prev) =>
        prev.trim().length > 0 && !prev.startsWith("Simulasi kalkulator:") && !prev.startsWith("Calculator simulation:")
          ? `${summaryLine}\n\n${prev}`
          : summaryLine
      );
    };

    window.addEventListener("strata-prefill-calculator", onPrefill);
    return () =>
      window.removeEventListener("strata-prefill-calculator", onPrefill);
  }, [isIdOrMs]);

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

  // Feature F4: 1-Click Copy Structured Brief Summary
  const handleCopyBrief = async () => {
    const summaryText = [
      `Brief Proyek Strata Labs`,
      `Nama: ${name || "-"}`,
      `Bisnis: ${businessName || "-"}`,
      `Format Sistem: ${format}`,
      `Estimasi Budget: ${budget}`,
      `Catatan: ${notes || "-"}`,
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
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4338CA] p-6 shadow-[0_24px_64px_rgba(30,27,75,0.22)] sm:p-10 lg:p-12">
      {/* Subtle Atmospheric Glow Inside Deep-Indigo Banner */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 text-white lg:col-span-5">
          <p className="text-xs font-semibold text-indigo-200 sm:text-sm">
            {t.sections.briefBadge}
          </p>
          <h2 className="mt-2.5 text-balance text-[clamp(1.55rem,2.8vw,2.35rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-white">
            {t.sections.briefTitle}
          </h2>
          <p className="mt-3 text-pretty text-sm leading-[1.68] text-indigo-100/85 sm:text-[15px]">
            {t.sections.briefSub}
          </p>

          <div className="mt-5 inline-flex items-start gap-2 rounded-xl border border-emerald-300/25 bg-white/10 px-3.5 py-2.5 text-xs text-white backdrop-blur-sm">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
            <span>
              <strong className="font-semibold text-emerald-200">
                {b.riskBadgeStrong}
              </strong>{" "}
              {b.riskBadgeRest}
            </span>
          </div>

          <ul className="mt-5 space-y-3 text-sm text-indigo-50">
            {b.checkmarks.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                <span className="font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/15 bg-white p-5 shadow-[0_20px_50px_rgba(15,12,41,0.28)] sm:p-7"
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
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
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
                    <span>{isIdOrMs ? "Tersalin" : "Copied"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{isIdOrMs ? "Salin Brief" : "Copy Brief"}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Mekari Signature Crisp Accent Bar Along Bottom Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-emerald-400 via-indigo-400 to-amber-300"
      />
    </div>
  );
}
