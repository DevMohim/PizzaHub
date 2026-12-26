export type Language = "en" | "bn";

/** Maps an English source string to its Bangla translation. */
export type Dictionary = Record<string, string>;

export type TranslateVars = Record<string, string | number | null | undefined>;
