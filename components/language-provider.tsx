"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getLanguage, languages, type Locale, type TranslationKey, translate } from "@/lib/i18n";

type LanguageContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: (key: TranslationKey) => string; speechLocale: string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectLocale(): Locale {
  const saved = window.localStorage.getItem("careerTutorLocale");
  if (saved && languages.some((item) => item.code === saved)) return saved as Locale;
  const browserLocale = navigator.language.toLowerCase().split("-")[0];
  return languages.some((item) => item.code === browserLocale) ? browserLocale as Locale : "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  useEffect(() => {
    const timer = window.setTimeout(() => setLocaleState(detectLocale()), 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const language = getLanguage(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = language.dir;
    window.localStorage.setItem("careerTutorLocale", locale);
  }, [locale]);
  const value = useMemo(() => ({ locale, setLocale: setLocaleState, t: (key: TranslationKey) => translate(locale, key), speechLocale: getLanguage(locale).speech }), [locale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
