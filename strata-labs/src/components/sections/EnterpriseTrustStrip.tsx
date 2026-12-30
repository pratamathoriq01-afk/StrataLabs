"use client";

import {
  ShieldCheck,
  Database,
  Code2,
  KeyRound,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const TRUST_ICONS = [ShieldCheck, Database, Code2, KeyRound] as const;

const TECHNICAL_SPECS = [
  "HTTPS / TLS 1.3 + HSTS",
  "Private Cloud DB Isolation",
  "100% Source Code IP",
  "Role-Based Access (RBAC)",
] as const;

/**
 * Mekari-style Open Enterprise Security & Data Governance section:
 * Zero heavy nested card boxes — clean typographic cadence, hairline rules,
 * indigo icon markers, and 100% technically verifiable security proofs.
 */
export function EnterpriseTrustStrip() {
  const { c } = useLanguage();
  const trust = c.enterpriseTrust;

  return (
    <div className="w-full min-w-0">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-indigo-600 sm:text-sm">
            {trust.eyebrow}
          </p>
          <h2 className="mt-2 text-balance text-[clamp(1.5rem,2.8vw,2.25rem)] font-extrabold leading-[1.16] tracking-[-0.02em] text-[#18181B]">
            {trust.title}
          </h2>
        </div>

        {/* Calm Verified Technical Markers (Zero Fake Certifications) */}
        <div className="flex flex-wrap items-center gap-2">
          {TECHNICAL_SPECS.map((spec) => (
            <span
              key={spec}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E4F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#3F3F46]"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              {spec}
            </span>
          ))}
        </div>
      </div>

      {/* Open 4-Column Hairline Grid (Mekari Governance Layout — Zero Over-Boxing!) */}
      <div className="mt-8 grid gap-x-8 gap-y-7 border-t border-[#E4E6F0] pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {trust.items.map((item, idx) => {
          const Icon = TRUST_ICONS[idx] ?? ShieldCheck;
          return (
            <div key={item.title} className="min-w-0">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-[15px] font-bold tracking-[-0.015em] text-[#18181B]">
                {item.title}
              </h3>
              <p className="mt-2 text-pretty text-xs leading-[1.68] text-[#52525C] sm:text-[13px]">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
