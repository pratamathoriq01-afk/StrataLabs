import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#F9F9FB] px-4 text-center">
      <Image
        src="/images/stratalab-mark.png"
        alt="Strata Labs"
        width={48}
        height={48}
        className="h-12 w-12 rounded-2xl object-contain"
      />
      <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.04em] text-[#141416]">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#64646E]">
        Tautan yang Anda buka mungkin sudah berpindah atau tidak tersedia.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Link
          href="/site"
          className="inline-flex items-center gap-2 rounded-full bg-[#141416] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2A2A30]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Ke Website Strata Labs
        </Link>
        <Link
          href="/"
          className="rounded-full border border-[#E2E2E8] bg-white px-5 py-2.5 text-xs font-semibold text-[#141416] hover:border-[#141416]"
        >
          Link Bio
        </Link>
      </div>
    </main>
  );
}
