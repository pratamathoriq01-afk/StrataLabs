import { V8_PART_1 } from "./v8-part1";
import { V8_PART_2 } from "./v8-part2";
import type { V8LocaleMap } from "./v8-types";
import type { LocaleCode } from "../i18n";
import type { ProjectSlug } from "@/data/projects";

export const V8_LOCALES: V8LocaleMap = {
  ...V8_PART_1,
  ...V8_PART_2,
};

export interface LocaleMeta {
  location: string;
  categories: Record<ProjectSlug, string>;
  shortTags: Record<ProjectSlug, string>;
}

export const LOCALE_META: Record<LocaleCode, LocaleMeta> = {
  id: {
    location: "Malang & Jawa Timur",
    categories: {
      marginlab: "Logika Finansial",
      equilens: "Analitik & Data",
      "menu-digital": "Sistem Operasional",
      "kasir-pos": "Sistem Operasional",
    },
    shortTags: {
      marginlab: "SAK EMKM",
      equilens: "841+ BEI",
      "menu-digital": "QRIS + AI",
      "kasir-pos": "POS + AI",
    },
  },
  en: {
    location: "Malang & East Java",
    categories: {
      marginlab: "Finance Logic",
      equilens: "Analytics & Data",
      "menu-digital": "Operational Systems",
      "kasir-pos": "Operational Systems",
    },
    shortTags: {
      marginlab: "SAK EMKM",
      equilens: "841+ IDX",
      "menu-digital": "QRIS + AI",
      "kasir-pos": "POS + AI",
    },
  },
  ms: {
    location: "Malang & Jawa Timur",
    categories: {
      marginlab: "Logik Kewangan",
      equilens: "Analitik & Data",
      "menu-digital": "Sistem Operasi",
      "kasir-pos": "Sistem Operasi",
    },
    shortTags: {
      marginlab: "SAK EMKM",
      equilens: "841+ IDX",
      "menu-digital": "QRIS + AI",
      "kasir-pos": "POS + AI",
    },
  },
  es: {
    location: "Malang y Java Oriental",
    categories: {
      marginlab: "Lógica Financiera",
      equilens: "Analítica y Datos",
      "menu-digital": "Sistemas Operativos",
      "kasir-pos": "Sistemas Operativos",
    },
    shortTags: {
      marginlab: "SAK EMKM",
      equilens: "841+ IDX",
      "menu-digital": "QRIS + IA",
      "kasir-pos": "POS + IA",
    },
  },
  zh: {
    location: "玛琅 & 东爪哇",
    categories: {
      marginlab: "财务逻辑",
      equilens: "数据分析",
      "menu-digital": "运营系统",
      "kasir-pos": "运营系统",
    },
    shortTags: {
      marginlab: "SAK EMKM",
      equilens: "841+ IDX",
      "menu-digital": "QRIS + AI",
      "kasir-pos": "POS + AI",
    },
  },
  ja: {
    location: "マラン・東ジャワ",
    categories: {
      marginlab: "財務ロジック",
      equilens: "分析・データ",
      "menu-digital": "業務システム",
      "kasir-pos": "業務システム",
    },
    shortTags: {
      marginlab: "SAK EMKM",
      equilens: "841+ IDX",
      "menu-digital": "QRIS + AI",
      "kasir-pos": "POS + AI",
    },
  },
  ko: {
    location: "말랑 & 동자바",
    categories: {
      marginlab: "재무 로직",
      equilens: "분석 & 데이터",
      "menu-digital": "운영 시스템",
      "kasir-pos": "운영 시스템",
    },
    shortTags: {
      marginlab: "SAK EMKM",
      equilens: "841+ IDX",
      "menu-digital": "QRIS + AI",
      "kasir-pos": "POS + AI",
    },
  },
  ar: {
    location: "مالانغ وجاوة الشرقية",
    categories: {
      marginlab: "المنطق المالي",
      equilens: "التحليل والبيانات",
      "menu-digital": "أنظمة التشغيل",
      "kasir-pos": "أنظمة التشغيل",
    },
    shortTags: {
      marginlab: "SAK EMKM",
      equilens: "+841 IDX",
      "menu-digital": "QRIS + AI",
      "kasir-pos": "POS + AI",
    },
  },
};
