"use client";

import { useEffect, useState } from "react";
import { translate } from "@/lib/i18n/LanguageProvider";
import type { Language } from "@/lib/i18n/types";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const readSavedLanguage = (): Language => {
  try {
    return window.localStorage.getItem("pizzahub-language") === "bn"
      ? "bn"
      : "en";
  } catch {
    return "en";
  }
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    console.error("[global error]", error);
  }, [error]);

  useEffect(() => {
    setLanguage(readSavedLanguage());
  }, []);

  const t = (key: string, vars?: Record<string, string | number>) =>
    translate(language, key, vars);

  return (
    <html lang={language}>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFF8EF",
          fontFamily:
            language === "bn"
              ? '"Hind Siliguri", system-ui, sans-serif'
              : "system-ui, sans-serif",
          padding: "16px",
        }}
      >
        <div style={{ maxWidth: 480, textAlign: "center" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, color: "#1f1a17" }}>
            {t("Something went wrong")}
          </h1>
          <p style={{ color: "#6b5f57", marginTop: 12 }}>
            {t("The page could not be loaded. Please try again.")}
          </p>
          {error.digest && (
            <p style={{ color: "#6b5f57", marginTop: 8, fontSize: 12 }}>
              {t("Error ID: {id}", { id: error.digest })}
            </p>
          )}
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: 24,
              padding: "12px 24px",
              borderRadius: 12,
              border: "none",
              background: "#C8102E",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {t("Try again")}
          </button>
        </div>
      </body>
    </html>
  );
}
