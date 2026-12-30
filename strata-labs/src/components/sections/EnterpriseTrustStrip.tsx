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
  Layers,
  LineChart,
  Wallet,
} from "lucide-react";
import {
  IsometricSecurityVault,
  IsometricAnalyticsDashboard,
} from "@/components/visuals/IsometricArtwork";
import { useLanguage } from "@/components/providers/LanguageProvider";

/**
 * Mekari-Inspired Asymmetric Enterprise Bento Grid + Verifiable Security Specs Modal (Feature F3).
 */
export function EnterpriseTrustStrip() {
  const { locale, c } = useLanguage();
  const trust = c.enterpriseTrust;
  const isIdOrMs = locale === "id" || locale === "ms";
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

  const securitySpecs = isIdOrMs
    ? [
        {
          label: "Enkripsi Transport",
          value: "HTTPS / TLS 1.3 + HSTS Preload (2 Tahun)",
          detail: "Seluruh lalu lintas data & API terenkripsi penuh tanpa akses HTTP tak aman.",
        },
        {
          label: "HTTP Security Headers (Grade A+)",
          value: "CSP, X-Frame-Options: DENY, nosniff, Permissions-Policy",
          detail: "Mencegah serangan clickjacking, injeksi skrip lintas situs, & kebocoran referrer.",
        },
        {
          label: "Isolasi Database Privat",
          value: "Akun Cloud & Database 100% Terpisah per Klien",
          detail: "Data transaksi & resep usaha tidak pernah dicampur dengan bisnis atau tenant lain.",
        },
        {
          label: "Proteksi AI & API Rate Limiter",
          value: "Sliding-Window 20 Req / 10 Menit + Header Auth",
          detail: "API key disimpan server-side di header (bukan URL) dengan batas payload ketat 12 KB.",
        },
        {
          label: "Kontrol Akses Peran (RBAC)",
          value: "Owner, Admin, & Kasir + Gerbang PIN Staf",
          detail: "Laporan profit & pengaturan sensitif terkunci hanya untuk pemilik usaha.",
        },
        {
          label: "Isolasi Sandbox Publik",
          value: "Mode ?demo=true 100% Data Simulasi Lokal",
          detail: "Demo publik berjalan terpisah total dan tidak pernah menyentuh database bisnis nyata.",
        },
      ]
    : [
        {
          label: "Transport Encryption",
          value: "HTTPS / TLS 1.3 + HSTS Preload (2-Year)",
          detail: "All browser, form, and API traffic runs strictly encrypted in transit.",
        },
        {
          label: "HTTP Security Headers (Grade A+)",
          value: "CSP, X-Frame-Options: DENY, nosniff, Permissions-Policy",
          detail: "Protects against clickjacking, MIME sniffing, and unauthorized script injection.",
        },
        {
          label: "Private Database Isolation",
          value: "100% Dedicated Cloud Account per Client",
          detail: "Your transactions and recipes are never pooled with other businesses.",
        },
        {
          label: "AI API Protection & Rate Limiter",
          value: "20 Req / 10 Min Window + Server Header Auth",
          detail: "Credentials stay server-side in headers with strict 12 KB request limits.",
        },
        {
          label: "Role-Based Access Control (RBAC)",
          value: "Owner, Admin & Cashier + Staff PIN Gate",
          detail: "Sensitive profit metrics and configuration remain locked to authorized owners.",
        },
        {
          label: "Public Sandbox Isolation",
          value: "Isolated ?demo=true Local Simulation Mode",
          detail: "Public demos run completely separated from real production client databases.",
        },
      ];

  const impactMetrics = [
    {
      icon: Layers,
      value: "4 Sistem",
      label: isIdOrMs
        ? "Aplikasi produksi aktif siap Anda uji langsung hari ini"
        : "Live production systems ready to test interactively today",
    },
    {
      icon: LineChart,
      value: "841+ Emiten",
      label: isIdOrMs
        ? "Skala data pasar live yang diproses oleh EquiLens IDX"
        : "Live stock market coverage processed by EquiLens IDX",
    },
    {
      icon: Wallet,
      value: "Rp 0 / bln",
      label: isIdOrMs
        ? "Biaya lisensi atau sewa software ke Strata Labs selamanya"
        : "Recurring monthly software license fee to Strata Labs forever",
    },
  ];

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

      {/* MEKARI-STYLE ASYMMETRIC ENTERPRISE BENTO GRID */}
      <div className="mt-8 grid gap-4 lg:grid-cols-3 lg:gap-5">
        {/* Card 1 (Tall Left — lg:row-span-2): Security & Encryption + 3D Isometric Vault + Modal Trigger */}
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
              {isIdOrMs
                ? "Lihat spesifikasi keamanan"
                : "Inspect security specifications"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mx-auto mt-6 w-full max-w-[270px]">
            <IsometricSecurityVault />
            <p className="mt-1 text-center text-[11px] font-semibold text-indigo-700/90">
              {isIdOrMs
                ? "TLS 1.3 Terenkripsi · Database Cloud Privat"
                : "TLS 1.3 Encrypted · Private Cloud Database"}
            </p>
          </div>
        </div>

        {/* Card 2 (Wide Top-Right — lg:col-span-2): Full Ownership & Profit Analytics + 3D Chart Visual */}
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
              {["100% Source Code IP", "Zero Vendor Lock-In"].map((tag) => (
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
            <IsometricAnalyticsDashboard />
            <p className="mt-1 text-center text-[11px] font-semibold text-emerald-700">
              {isIdOrMs
                ? "Laba Bersih & AI Copilot Realtime"
                : "Realtime Net Margin & AI Copilot"}
            </p>
          </div>
        </div>

        {/* Card 3 (Mid-Left): 100% Private Database Isolation */}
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

        {/* Card 4 (Mid-Right): Role-Based Access & Isolated Sandbox */}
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

        {/* Card 5 (Full-Width Bottom Impact Strip — Mekari Big Metrics Card) */}
        <div className="rounded-3xl border border-[#E2E4F2] bg-white p-6 shadow-[0_10px_30px_rgba(24,24,27,0.03)] sm:p-7 lg:col-span-3">
          <div className="grid gap-6 divide-y divide-[#F0F1F6] sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-y-0">
            {impactMetrics.map((m, idx) => {
              const Icon = m.icon;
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

      {/* FEATURE F3: VERIFIABLE SECURITY SPECIFICATIONS MODAL (Portaled to document.body for Full-Viewport Backdrop!) */}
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
                          {isIdOrMs
                            ? "Spesifikasi Keamanan Terverifikasi"
                            : "Verifiable Security Specifications"}
                        </h3>
                        <p className="text-xs text-[#64646E]">
                          {isIdOrMs
                            ? "Arsitektur proteksi nyata yang aktif di seluruh sistem Strata Labs"
                            : "Real technical protections active across Strata Labs deployments"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      aria-label="Tutup"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E4E6F0] text-[#52525C] hover:border-indigo-300 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 divide-y divide-[#F0F1F6]">
                    {securitySpecs.map((spec) => (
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
                      {isIdOrMs ? "Mengerti & Tutup" : "Got it"}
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
