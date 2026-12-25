import type {
  ConsentCategories,
  ConsentCategoryConfig,
  ConsentCategoryId,
} from "./types";

export const CONSENT_STORAGE_KEY = "onlybimal-consent";
export const THEME_STORAGE_KEY = "portfolio-theme";
export const SKIN_STORAGE_KEY = "skin";

/**
 * Schema version governs the structure of the persisted ConsentRecord.
 * Increment only when the JSON shape changes.
 */
export const CONSENT_SCHEMA_VERSION = 1;

/**
 * Policy version governs material privacy/consent policy updates.
 * Incrementing this invalidates prior decisions and prompts for fresh consent.
 */
export const CONSENT_POLICY_VERSION = "2026-12-25";

/**
 * Configurable renewal interval in days (initial proposal subject to legal review).
 */
export const CONSENT_RENEWAL_DAYS = 180;

export const DEFAULT_CONSENT_CATEGORIES: ConsentCategories = {
  necessary: true,
  preferences: false,
  analytics: false,
  externalContent: false,
};

export const CONSENT_CATEGORIES: readonly ConsentCategoryConfig[] = [
  {
    id: "necessary",
    name: "Strictly Necessary",
    description:
      "Essential storage required for core website functionality and to remember your privacy consent choices.",
    purpose:
      "Stores your consent preferences and ensures reliable navigation across site pages.",
    required: true,
    defaultEnabled: true,
    associatedServices: [
      "First-party consent storage (onlybimal-consent in localStorage)",
    ],
  },
  {
    id: "preferences",
    name: "Preferences",
    description:
      "Remembers your visual and interface preferences across visits, such as light/dark mode and visual skin selection (Blueprint or Classic).",
    purpose:
      "Persists your chosen color polarity (portfolio-theme in localStorage) and visual skin (skin in localStorage). Without permission, both toggles still work in memory for the current session.",
    required: false,
    defaultEnabled: false,
    associatedServices: [
      "First-party color mode preference (portfolio-theme in localStorage)",
      "First-party visual skin preference (skin in localStorage)",
    ],
  },
  {
    id: "analytics",
    name: "Analytics",
    description:
      "Used to measure page visits and site interactions to understand how the portfolio is used.",
    purpose:
      "Reserved for future privacy-conscious analytics. No analytics provider is active in this release.",
    required: false,
    defaultEnabled: false,
    associatedServices: ["None configured in this release"],
  },
  {
    id: "externalContent",
    name: "External Content",
    description:
      "Allows embedded third-party media or external interactive widgets to load on the site.",
    purpose:
      "Reserved for future embedded third-party integrations (such as LinkedIn or YouTube embeds). Standard outbound links do not require this permission.",
    required: false,
    defaultEnabled: false,
    associatedServices: ["None active in this release"],
  },
] as const;

export const CONSENT_CATEGORY_IDS: readonly ConsentCategoryId[] = [
  "necessary",
  "preferences",
  "analytics",
  "externalContent",
] as const;
