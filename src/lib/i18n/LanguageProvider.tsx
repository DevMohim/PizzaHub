"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { dictionary } from "@/lib/i18n/dictionary";
import type { Language, TranslateVars } from "@/lib/i18n/types";

const STORAGE_KEY = "pizzahub-language";

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  /** Translates an English source string (optionally with `{name}` vars). */
  t: (key: string, vars?: TranslateVars) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const interpolate = (template: string, vars?: TranslateVars) => {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars && vars[name] != null
      ? String(vars[name])
      : name in vars
        ? ""
        : match,
  );
};

export function translate(
  language: Language,
  key: string,
  vars?: TranslateVars,
): string {
  const template = language === "bn" ? (dictionary[key] ?? key) : key;
  return interpolate(template, vars);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Server and first client render both use English so hydration stays in sync;
  // the saved preference is applied right after mount.
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "bn" || saved === "en") {
        setLanguageState(saved);
      }
    } catch {
      /* Storage unavailable — stay on English. */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* Storage unavailable — the choice still applies for this session. */
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => {
      const next: Language = current === "en" ? "bn" : "en";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const t = useCallback(
    (key: string, vars?: TranslateVars) => translate(language, key, vars),
    [language],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, toggleLanguage, t }),
    [language, setLanguage, toggleLanguage, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
