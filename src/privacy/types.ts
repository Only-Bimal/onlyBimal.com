export type ConsentCategoryId =
  | "necessary"
  | "preferences"
  | "analytics"
  | "externalContent";

export type OptionalConsentCategoryId = Exclude<ConsentCategoryId, "necessary">;

export interface ConsentCategories {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  externalContent: boolean;
}

export type OptionalConsentPreferences = Omit<ConsentCategories, "necessary">;

export type ConsentDecisionType = "accept_all" | "reject_all" | "custom";

export type ConsentMethod =
  | "banner_accept_all"
  | "banner_reject_all"
  | "preferences_save"
  | "preferences_accept_all"
  | "preferences_reject_optional"
  | "withdrawal";

export interface ConsentRecord {
  schemaVersion: number;
  policyVersion: string;
  categories: ConsentCategories;
  decisionType: ConsentDecisionType;
  createdAt: string;
  updatedAt: string;
  expiresAt: string;
  method: ConsentMethod;
}

export interface ConsentCategoryConfig {
  id: ConsentCategoryId;
  name: string;
  description: string;
  purpose: string;
  required: boolean;
  defaultEnabled: boolean;
  associatedServices: string[];
}

export interface ConsentState {
  initialized: boolean;
  hasValidConsent: boolean;
  record: ConsentRecord | null;
  categories: ConsentCategories;
  isBannerVisible: boolean;
  isPreferencesOpen: boolean;
  storageAvailable: boolean;
}

export interface IntegrationDefinition {
  id: string;
  name: string;
  category: OptionalConsentCategoryId;
  enabled: boolean;
  description: string;
  load: () => void | Promise<void>;
  cleanup: () => void;
}
