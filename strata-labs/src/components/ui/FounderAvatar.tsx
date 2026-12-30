"use client";

import { useState } from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/config";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

interface FounderAvatarProps {
  variant?: "circle" | "portrait";
  className?: string;
  priority?: boolean;
}

export function FounderAvatar({
  variant = "circle",
  className,
  priority = false,
}: FounderAvatarProps) {
  const { v8, localeMeta } = useLanguage();
  const [imgError, setImgError] = useState(false);

  if (variant === "portrait") {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-[24px] border border-[#E8E8EC] bg-white shadow-[0_12px_40px_rgba(20,20,22,0.05)]",
          className
        )}
      >
        {!imgError ? (
          <div className="relative aspect-[4/5] w-full bg-[#F3F4F8]">
            <Image
              src={SITE_CONFIG.FOUNDER_IMAGE}
              alt={`${SITE_CONFIG.FOUNDER_NAME}, ${SITE_CONFIG.FOUNDER_ROLE}`}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover object-top"
              onError={() => setImgError(true)}
            />
          </div>
        ) : (
          <div className="mist-hero relative flex aspect-[4/5] w-full flex-col items-center justify-center p-8 text-center">
            <div className="dot-grid-subtle absolute inset-0 opacity-60" />
            <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/80 bg-white/90 shadow-sm backdrop-blur-md">
              <span className="text-3xl font-extrabold tracking-[-0.04em] text-[#141416]">
                SL
              </span>
            </div>
            <p className="relative z-10 mt-5 text-sm font-semibold text-[#141416]">
              {SITE_CONFIG.FOUNDER_NAME} · {SITE_CONFIG.STUDIO_NAME}
            </p>
            <p className="relative z-10 mt-1 max-w-[220px] font-mono text-[11px] text-[#64646E]">
              Taruh foto editorial di public/images/founder.jpg untuk tampil otomatis
            </p>
          </div>
        )}

        <div className="absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-white/75 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold tracking-[-0.01em] text-[#141416]">
                {SITE_CONFIG.FOUNDER_NAME} · {SITE_CONFIG.FOUNDER_ROLE}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[#64646E]">
                {localeMeta.location} · {v8.heroProofs[0]?.value ?? "4 Sistem"}
              </p>
            </div>
            <span className="flex h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E8E8EC] bg-white shadow-sm",
        className
      )}
    >
      {!imgError ? (
        <Image
          src={SITE_CONFIG.FOUNDER_IMAGE}
          alt={SITE_CONFIG.FOUNDER_NAME}
          fill
          priority={priority}
          sizes="80px"
          className="object-cover object-top"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="text-lg font-extrabold tracking-[-0.04em] text-[#141416]">
          SL
        </span>
      )}
    </div>
  );
}
