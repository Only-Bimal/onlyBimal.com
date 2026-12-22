import {
  CONSENT_POLICY_VERSION,
  CONSENT_RENEWAL_DAYS,
  CONSENT_SCHEMA_VERSION,
  DEFAULT_CONSENT_CATEGORIES,
} from "./config";
import { ConsentStorage } from "./ConsentStorage";
import { StoragePolicy } from "./StoragePolicy";
import type {
  ConsentCategories,
  ConsentCategoryId,
  ConsentDecisionType,
  ConsentMethod,
  ConsentRecord,
  ConsentState,
  OptionalConsentPreferences,
} from "./types";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

type ConsentStateListener = (state: ConsentState) => void;
type ConsentChangeCallback = (state: ConsentState) => void;

function buildExpiryTimestamp(nowMs: number, renewalDays: number): string {
  return new Date(nowMs + renewalDays * MS_PER_DAY).toISOString();
}

function resolveDecisionType(categories: ConsentCategories): ConsentDecisionType {
  if (
    categories.preferences &&
    categories.analytics &&
    categories.externalContent
  ) {
    return "accept_all";
  }
  if (
    !categories.preferences &&
    !categories.analytics &&
    !categories.externalContent
  ) {
    return "reject_all";
  }
  return "custom";
}

export class ConsentService {
  private readonly storage: ConsentStorage;
  private readonly renewalDays: number;
  private readonly listeners = new Set<ConsentStateListener>();
  private readonly integrationCallbacks = new Set<ConsentChangeCallback>();

  private state: ConsentState = {
    initialized: false,
    hasValidConsent: false,
    record: null,
    categories: { ...DEFAULT_CONSENT_CATEGORIES },
    isBannerVisible: false,
    isPreferencesOpen: false,
    storageAvailable: false,
  };

  constructor(
    storage: ConsentStorage = new ConsentStorage(),
    renewalDays: number = CONSENT_RENEWAL_DAYS,
  ) {
    this.storage = storage;
    this.renewalDays = renewalDays;
  }

  initialize(): ConsentState {
    const loadResult = this.storage.load();
    const categories: ConsentCategories = loadResult.record
      ? { ...loadResult.record.categories }
      : { ...DEFAULT_CONSENT_CATEGORIES };

    if (loadResult.storageAvailable) {
      if (loadResult.status === "invalid" || loadResult.status === "expired") {
        this.storage.clear();
      }
      StoragePolicy.enforce(categories);
    }

    const hasValidConsent = loadResult.status === "valid" && loadResult.record !== null;

    this.state = {
      initialized: true,
      hasValidConsent,
      record: loadResult.record,
      categories,
      isBannerVisible: !hasValidConsent,
      isPreferencesOpen: false,
      storageAvailable: loadResult.storageAvailable,
    };

    this.notify();
    return this.state;
  }

  getState(): ConsentState {
    return this.state;
  }

  hasValidConsent(): boolean {
    return this.state.initialized && this.state.hasValidConsent;
  }

  hasConsent(category: ConsentCategoryId): boolean {
    if (!this.state.initialized) {
      return false;
    }
    if (category === "necessary") {
      return true;
    }
    return this.state.categories[category] === true;
  }

  acceptAll(source: "banner" | "preferences" = "banner"): ConsentState {
    const method: ConsentMethod =
      source === "preferences" ? "preferences_accept_all" : "banner_accept_all";
    return this.commitDecision(
      {
        necessary: true,
        preferences: true,
        analytics: true,
        externalContent: true,
      },
      "accept_all",
      method,
    );
  }

  rejectAll(source: "banner" | "preferences" = "banner"): ConsentState {
    const method: ConsentMethod =
      source === "preferences"
        ? "preferences_reject_optional"
        : "banner_reject_all";
    return this.commitDecision(
      { ...DEFAULT_CONSENT_CATEGORIES },
      "reject_all",
      method,
    );
  }

  savePreferences(preferences: OptionalConsentPreferences): ConsentState {
    const categories: ConsentCategories = {
      necessary: true,
      preferences: Boolean(preferences.preferences),
      analytics: Boolean(preferences.analytics),
      externalContent: Boolean(preferences.externalContent),
    };
    const decisionType = resolveDecisionType(categories);
    return this.commitDecision(categories, decisionType, "preferences_save");
  }

  withdrawConsent(): ConsentState {
    return this.commitDecision(
      { ...DEFAULT_CONSENT_CATEGORIES },
      "reject_all",
      "withdrawal",
    );
  }

  openPreferences(): void {
    if (!this.state.initialized) {
      this.initialize();
    }
    if (this.state.isPreferencesOpen) {
      return;
    }
    this.state = {
      ...this.state,
      isPreferencesOpen: true,
    };
    this.notifyListenersOnly();
  }

  closePreferences(): void {
    if (!this.state.isPreferencesOpen) {
      return;
    }
    this.state = {
      ...this.state,
      isPreferencesOpen: false,
    };
    this.notifyListenersOnly();
  }

  subscribe(listener: ConsentStateListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  onConsentApplied(callback: ConsentChangeCallback): () => void {
    this.integrationCallbacks.add(callback);
    if (this.state.initialized) {
      callback(this.state);
    }
    return () => {
      this.integrationCallbacks.delete(callback);
    };
  }

  private commitDecision(
    categories: ConsentCategories,
    decisionType: ConsentDecisionType,
    method: ConsentMethod,
  ): ConsentState {
    if (!this.state.initialized) {
      this.initialize();
    }

    const nowMs = Date.now();
    const nowIso = new Date(nowMs).toISOString();
    const createdAt = this.state.record?.createdAt ?? nowIso;

    const record: ConsentRecord = {
      schemaVersion: CONSENT_SCHEMA_VERSION,
      policyVersion: CONSENT_POLICY_VERSION,
      categories: { ...categories },
      decisionType,
      createdAt,
      updatedAt: nowIso,
      expiresAt: buildExpiryTimestamp(nowMs, this.renewalDays),
      method,
    };

    const persisted = this.storage.save(record);
    StoragePolicy.enforce(categories);

    this.state = {
      initialized: true,
      hasValidConsent: true,
      record,
      categories: { ...categories },
      isBannerVisible: false,
      isPreferencesOpen: false,
      storageAvailable: persisted || this.state.storageAvailable,
    };

    this.notify();
    return this.state;
  }

  private notify(): void {
    const snapshot = this.state;
    this.integrationCallbacks.forEach((callback) => {
      callback(snapshot);
    });
    this.notifyListenersOnly();
  }

  private notifyListenersOnly(): void {
    const snapshot = this.state;
    this.listeners.forEach((listener) => {
      listener(snapshot);
    });
  }
}

export const consentService = new ConsentService();
