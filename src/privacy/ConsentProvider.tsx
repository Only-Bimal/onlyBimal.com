import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ConsentContext, type ConsentContextValue } from "./ConsentContext";
import { consentService } from "./ConsentService";
import { integrationLoader } from "./IntegrationLoader";
import type {
  ConsentCategoryId,
  ConsentState,
  OptionalConsentPreferences,
} from "./types";

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<ConsentState>(() => {
    const current = consentService.getState();
    return current.initialized ? current : consentService.initialize();
  });

  useEffect(() => {
    const unsubscribeState = consentService.subscribe(setState);
    const unsubscribeIntegrations = consentService.onConsentApplied(() => {
      integrationLoader.sync();
    });

    // Re-sync in case storage or state changed before effect mounted.
    setState(consentService.getState());
    integrationLoader.sync();

    return () => {
      unsubscribeIntegrations();
      unsubscribeState();
    };
  }, []);

  const hasConsent = useCallback(
    (category: ConsentCategoryId) => {
      if (!state.initialized) {
        return false;
      }
      if (category === "necessary") {
        return true;
      }
      return state.categories[category] === true;
    },
    [state.categories, state.initialized],
  );

  const acceptAll = useCallback((source: "banner" | "preferences" = "banner") => {
    consentService.acceptAll(source);
  }, []);

  const rejectAll = useCallback((source: "banner" | "preferences" = "banner") => {
    consentService.rejectAll(source);
  }, []);

  const savePreferences = useCallback(
    (preferences: OptionalConsentPreferences) => {
      consentService.savePreferences(preferences);
    },
    [],
  );

  const openPreferences = useCallback(() => {
    consentService.openPreferences();
  }, []);

  const closePreferences = useCallback(() => {
    consentService.closePreferences();
  }, []);

  const withdrawConsent = useCallback(() => {
    consentService.withdrawConsent();
  }, []);

  const value = useMemo<ConsentContextValue>(
    () => ({
      ...state,
      hasConsent,
      acceptAll,
      rejectAll,
      savePreferences,
      openPreferences,
      closePreferences,
      withdrawConsent,
    }),
    [
      state,
      hasConsent,
      acceptAll,
      rejectAll,
      savePreferences,
      openPreferences,
      closePreferences,
      withdrawConsent,
    ],
  );

  return (
    <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
  );
};
