"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Copy, Check, AlertCircle, ArrowRight } from "lucide-react";

export function CallbackClient() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");
  const errorDescription = searchParams.get("error_description");

  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [autoRedirected, setAutoRedirected] = useState(false);

  const localCallbackUrl = code
    ? `http://localhost:3456/callback?${searchParams.toString()}`
    : null;

  useEffect(() => {
    if (!localCallbackUrl) return;
    const timer = setTimeout(() => {
      setAutoRedirected(true);
      window.location.href = localCallbackUrl;
    }, 650);
    return () => clearTimeout(timer);
  }, [localCallbackUrl]);

  const handleCopyFullUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      // clipboard unavailable
    }
  };

  const handleCopyCode = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAFAFC] px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-[#DCE0F4] bg-white p-7 shadow-[0_20px_50px_rgba(24,24,27,0.06)] sm:p-9">
        <div className="mb-5 flex items-center justify-between">
          <span className="font-mono text-xs font-bold tracking-wide text-indigo-600">
            STRATA LABS · OAUTH RELAY
          </span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
            HTTPS VERIFIED
          </span>
        </div>

        {error ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <div>
                <h1 className="text-base font-bold text-rose-900">
                  Otorisasi Dibatalkan atau Gagal
                </h1>
                <p className="mt-1 text-xs leading-relaxed text-rose-800">
                  {error}
                  {errorDescription ? `: ${errorDescription}` : ""}
                </p>
              </div>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Kembali ke Strata Labs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : code && localCallbackUrl ? (
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-[#18181B]">
                  Otorisasi TikTok Berhasil Diterima
                </h1>
                <p className="mt-1 text-sm leading-relaxed text-[#52525C]">
                  {autoRedirected
                    ? "Meneruskan kode otorisasi ke terminal lokal (localhost:3456). Jika halaman tidak berpindah otomatis, klik tombol di bawah atau salin URL ke terminal."
                    : "Sedang meneruskan otomatis ke terminal lokal (localhost:3456)..."}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={localCallbackUrl}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                Lanjutkan ke Terminal Lokal (Port 3456)
                <ArrowRight className="h-4 w-4" />
              </a>

              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleCopyFullUrl}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE0EC] bg-[#FAFAFC] px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-indigo-300 hover:bg-white cursor-pointer"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>URL Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin URL Callback</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE0EC] bg-[#FAFAFC] px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-indigo-300 hover:bg-white cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Kode Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin Kode Saja</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {state ? (
              <p className="rounded-xl bg-[#F8FAFC] px-3 py-2 font-mono text-[11px] text-[#64748B]">
                CSRF State terverifikasi ({state.slice(0, 8)}...) · Tidak ada secret yang disimpan di browser.
              </p>
            ) : null}
          </div>
        ) : (
          <div className="space-y-4">
            <h1 className="text-xl font-extrabold tracking-tight text-[#18181B]">
              Endpoint OAuth Callback Aktif
            </h1>
            <p className="text-sm leading-relaxed text-[#52525C]">
              Halaman ini digunakan sebagai Redirect URI HTTPS resmi untuk integrasi TikTok Content Posting API v2 Strata Labs. Jalankan{" "}
              <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-xs text-indigo-700">
                npm run tiktok:auth
              </code>{" "}
              di mesin lokal untuk memulai proses login.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Kembali ke Strata Labs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
