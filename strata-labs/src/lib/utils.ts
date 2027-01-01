import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { SITE_CONFIG } from "@/data/config";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildGeneralWhatsAppUrl(source?: string) {
  const cleanNumber = SITE_CONFIG.WHATSAPP_NUMBER.replace(/\D/g, "");
  const sourceNote = source ? `\n_(Datang dari: ${source})_` : "";
  const message = `Halo Mas ${SITE_CONFIG.FOUNDER_NAME}, saya tertarik konsultasi mengenai pembuatan sistem bisnis / AI custom di *${SITE_CONFIG.STUDIO_NAME}*.${sourceNote}\n\nBoleh diskusi singkat mengenai kebutuhan usaha saya?`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export interface BriefPayload {
  name: string;
  businessName: string;
  format: string;
  budget: string;
  notes: string;
}

export function buildBriefWhatsAppUrl(payload: BriefPayload) {
  const cleanNumber = SITE_CONFIG.WHATSAPP_NUMBER.replace(/\D/g, "");
  const message = [
    `Halo Mas ${SITE_CONFIG.FOUNDER_NAME} (*${SITE_CONFIG.STUDIO_NAME}*), saya ingin mengirimkan brief proyek:`,
    "",
    `• *Nama:* ${payload.name.trim()}`,
    `• *Bisnis / Bidang Usaha:* ${payload.businessName.trim()}`,
    `• *Format Sistem:* ${payload.format}`,
    `• *Estimasi Budget:* ${payload.budget}`,
    `• *Kebutuhan / Masalah Utama:*`,
    payload.notes.trim() || "(Ingin diskusi santai terlebih dahulu)",
    "",
    "Kapan kita bisa menjadwalkan sesi diskusi terkait kebutuhan bisnis ini?",
  ].join("\n");

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
