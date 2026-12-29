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

const STORAGE_KEY = "stratalabs_locale_v1";

interface LanguageContextValue {
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  t: UiCopy;
  c: FullContentCopy;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  setLocale: () => {},
  t: DICTIONARY.id,
  c: CONTENT_DICTIONARY.id,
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
