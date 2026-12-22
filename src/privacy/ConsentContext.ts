import { createContext } from "react";
import type {
  ConsentCategoryId,
  ConsentState,
  OptionalConsentPreferences,
} from "./types";

export interface ConsentContextValue extends ConsentState {
  hasConsent: (category: ConsentCategoryId) => boolean;
  acceptAll: (source?: "banner" | "preferences") => void;
  rejectAll: (source?: "banner" | "preferences") => void;
  savePreferences: (preferences: OptionalConsentPreferences) => void;
  openPreferences: () => void;
  closePreferences: () => void;
  withdrawConsent: () => void;
}

export const ConsentContext = createContext<ConsentContextValue | undefined>(
  undefined,
);
