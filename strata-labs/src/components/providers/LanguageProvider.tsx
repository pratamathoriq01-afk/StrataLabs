"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  DICTIONARY,
  LOCALES_LIST,
  type LocaleCode,
  type UiCopy,
} from "@/lib/i18n";
import {
  CONTENT_DICTIONARY,
  type FullContentCopy,
} from "@/lib/i18n/content";
import {
  V8_LOCALES,
  LOCALE_META,
  type LocaleMeta,
} from "@/lib/i18n/v8-locales";
import type { V8LocalePack } from "@/lib/i18n/v8-types";
import { CASE_STUDY_LOCALES } from "@/lib/i18n/case-studies";
import type { LocalizedCaseStudyBody } from "@/lib/i18n/case-studies-types";
import type { ProjectSlug } from "@/data/projects";

const STORAGE_KEY = "stratalabs_locale_v1";

interface LanguageContextValue {
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  t: UiCopy;
  c: FullContentCopy;
  v8: V8LocalePack;
  csBody: Record<ProjectSlug, LocalizedCaseStudyBody>;
  localeMeta: LocaleMeta;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  setLocale: () => {},
  t: DICTIONARY.id,
  c: CONTENT_DICTIONARY.id,
  v8: V8_LOCALES.id,
  csBody: CASE_STUDY_LOCALES.id,
  localeMeta: LOCALE_META.id,
  dir: "ltr",
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>("id");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as LocaleCode | null;
      if (saved && saved in DICTIONARY) {
        setLocaleState(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const meta =
    LOCALES_LIST.find((l) => l.code === locale) ?? LOCALES_LIST[0];

  useEffect(() => {
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
  }, [meta.code, meta.dir]);

  const setLocale = (code: LocaleCode) => {
    setLocaleState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // ignore
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: DICTIONARY[locale],
        c: CONTENT_DICTIONARY[locale],
        v8: V8_LOCALES[locale],
        csBody: CASE_STUDY_LOCALES[locale],
        localeMeta: LOCALE_META[locale],
        dir: meta.dir,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
