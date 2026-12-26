"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { TranslateVars } from "@/lib/i18n/types";

interface TProps {
  /** English source string used as the dictionary key. */
  k: string;
  /** Optional interpolation values for `{name}` placeholders. */
  vars?: TranslateVars;
}

/**
 * Renders a translated string. Lets server components show Bangla/English
 * text without becoming client components themselves.
 */
const T = ({ k, vars }: TProps) => {
  const { t } = useLanguage();
  return <>{t(k, vars)}</>;
};

export default T;
