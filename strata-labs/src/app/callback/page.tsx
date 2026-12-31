import type { Metadata } from "next";
import { Suspense } from "react";
import { CallbackClient } from "./CallbackClient";

export const metadata: Metadata = {
  title: "OAuth Callback | Strata Labs",
  description: "Official OAuth callback relay for Strata Labs automation.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#FAFAFC] p-6">
          <div className="w-full max-w-md rounded-2xl border border-[#E4E6F0] bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-semibold text-[#52525C]">
              Memproses otorisasi...
            </p>
          </div>
        </main>
      }
    >
      <CallbackClient />
    </Suspense>
  );
}
