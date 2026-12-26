"use client";

import { Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * English / বাংলা switch for the navbar, placed beside the theme toggle.
 * The choice is persisted in localStorage and restored after hydration.
 */
const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();
  const isBangla = language === "bn";

  const ariaLabel = isBangla
    ? "Switch language to English"
    : "Switch language to Bangla";

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="border-border/70 bg-background/60 h-8 gap-1 rounded-full border px-2.5 font-heading text-xs font-bold tracking-wide"
    >
      <Languages className="size-4" aria-hidden="true" />
      <span
        className={cn(
          "transition-colors",
          isBangla ? "text-muted-foreground" : "text-primary",
        )}
      >
        EN
      </span>
      <span className="text-muted-foreground/50" aria-hidden="true">
        /
      </span>
      <span
        className={cn(
          "bangla-text transition-colors",
          isBangla ? "text-primary" : "text-muted-foreground",
        )}
        lang="bn"
      >
        বাং
      </span>
    </Button>
  );
};

export default LanguageToggle;
