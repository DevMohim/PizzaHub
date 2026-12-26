import type { Dictionary } from "@/lib/i18n/types";
import { core } from "@/lib/i18n/parts/core";
import { home } from "@/lib/i18n/parts/home";
import { auth } from "@/lib/i18n/parts/auth";
import { browse } from "@/lib/i18n/parts/browse";
import { customer } from "@/lib/i18n/parts/customer";
import { vendor } from "@/lib/i18n/parts/vendor";
import { admin } from "@/lib/i18n/parts/admin";
import { assistant } from "@/lib/i18n/parts/assistant";
import { server } from "@/lib/i18n/parts/server";

/**
 * Bangla dictionary keyed by the exact English source string used in the UI.
 * Split into per-area part files so translations stay easy to find.
 */
export const dictionary: Dictionary = {
  ...core,
  ...home,
  ...auth,
  ...browse,
  ...customer,
  ...vendor,
  ...admin,
  ...assistant,
  ...server,
};
