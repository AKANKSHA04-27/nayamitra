"use client";

import * as React from "react";
import type { Language } from "@/types";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (te: string, en: string) => string;
}

const LanguageContext = React.createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = React.useState<Language>("te");

  React.useEffect(() => {
    const stored = window.localStorage.getItem("nyayamitra-lang") as Language | null;
    if (stored) setLanguageState(stored);
  }, []);

  const setLanguage = React.useCallback((lang: Language) => {
    setLanguageState(lang);
    window.localStorage.setItem("nyayamitra-lang", lang);
  }, []);

  const t = React.useCallback(
    (te: string, en: string) => (language === "te" ? te : en),
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = React.useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
