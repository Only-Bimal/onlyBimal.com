import {
  CONSENT_POLICY_VERSION,
  CONSENT_SCHEMA_VERSION,
  CONSENT_STORAGE_KEY,
} from "./config";
import type {
  ConsentCategories,
  ConsentDecisionType,
  ConsentMethod,
  ConsentRecord,
} from "./types";

const VALID_DECISION_TYPES: readonly ConsentDecisionType[] = [
  "accept_all",
  "reject_all",
  "custom",
];

const VALID_METHODS: readonly ConsentMethod[] = [
  "banner_accept_all",
  "banner_reject_all",
  "preferences_save",
  "preferences_accept_all",
  "preferences_reject_optional",
  "withdrawal",
];

export type ConsentLoadStatus = "valid" | "missing" | "invalid" | "expired" | "unavailable";

export interface ConsentLoadResult {
  status: ConsentLoadStatus;
  record: ConsentRecord | null;
  storageAvailable: boolean;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidIsoTimestamp(value: unknown): value is string {
  if (typeof value !== "string" || value.trim().length === 0) {
    return false;
  }
  const parsed = Date.parse(value);
  return Number.isFinite(parsed);
}

function isValidCategories(value: unknown): value is ConsentCategories {
  if (!isPlainObject(value)) {
    return false;
  }
  return (
    value.necessary === true &&
    typeof value.preferences === "boolean" &&
    typeof value.analytics === "boolean" &&
    typeof value.externalContent === "boolean"
  );
}

export function isLocalStorageAvailable(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const probeKey = "__onlybimal_storage_probe__";
    window.localStorage.setItem(probeKey, "1");
    window.localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

export function validateConsentRecord(
  candidate: unknown,
  nowMs: number = Date.now(),
): { valid: true; record: ConsentRecord } | { valid: false; reason: "invalid" | "expired" } {
  if (!isPlainObject(candidate)) {
    return { valid: false, reason: "invalid" };
  }

  if (candidate.schemaVersion !== CONSENT_SCHEMA_VERSION) {
    return { valid: false, reason: "invalid" };
  }

  if (candidate.policyVersion !== CONSENT_POLICY_VERSION) {
    return { valid: false, reason: "invalid" };
  }

  if (!isValidCategories(candidate.categories)) {
    return { valid: false, reason: "invalid" };
  }

  if (
    typeof candidate.decisionType !== "string" ||
    !VALID_DECISION_TYPES.includes(candidate.decisionType as ConsentDecisionType)
  ) {
    return { valid: false, reason: "invalid" };
  }

  if (
    typeof candidate.method !== "string" ||
    !VALID_METHODS.includes(candidate.method as ConsentMethod)
  ) {
    return { valid: false, reason: "invalid" };
  }

  if (
    !isValidIsoTimestamp(candidate.createdAt) ||
    !isValidIsoTimestamp(candidate.updatedAt) ||
    !isValidIsoTimestamp(candidate.expiresAt)
  ) {
    return { valid: false, reason: "invalid" };
  }

  if (Date.parse(candidate.expiresAt) <= nowMs) {
    return { valid: false, reason: "expired" };
  }

  return {
    valid: true,
    record: {
      schemaVersion: candidate.schemaVersion,
      policyVersion: candidate.policyVersion,
      categories: {
        necessary: true,
        preferences: candidate.categories.preferences,
        analytics: candidate.categories.analytics,
        externalContent: candidate.categories.externalContent,
      },
      decisionType: candidate.decisionType as ConsentDecisionType,
      createdAt: candidate.createdAt,
      updatedAt: candidate.updatedAt,
      expiresAt: candidate.expiresAt,
      method: candidate.method as ConsentMethod,
    },
  };
}

export class ConsentStorage {
  private readonly storageKey: string;

  constructor(storageKey: string = CONSENT_STORAGE_KEY) {
    this.storageKey = storageKey;
  }

  load(nowMs: number = Date.now()): ConsentLoadResult {
    const storageAvailable = isLocalStorageAvailable();
    if (!storageAvailable) {
      return {
        status: "unavailable",
        record: null,
        storageAvailable: false,
      };
    }

    try {
      const raw = window.localStorage.getItem(this.storageKey);
      if (raw === null) {
        return {
          status: "missing",
          record: null,
          storageAvailable: true,
        };
      }

      const parsed: unknown = JSON.parse(raw);
      const validation = validateConsentRecord(parsed, nowMs);
      if (!validation.valid) {
        return {
          status: validation.reason,
          record: null,
          storageAvailable: true,
        };
      }

      return {
        status: "valid",
        record: validation.record,
        storageAvailable: true,
      };
    } catch {
      return {
        status: "invalid",
        record: null,
        storageAvailable,
      };
    }
  }

  save(record: ConsentRecord): boolean {
    if (!isLocalStorageAvailable()) {
      return false;
    }
    try {
      window.localStorage.setItem(this.storageKey, JSON.stringify(record));
      return true;
    } catch {
      return false;
    }
  }

  clear(): boolean {
    if (!isLocalStorageAvailable()) {
      return false;
    }
    try {
      window.localStorage.removeItem(this.storageKey);
      return true;
    } catch {
      return false;
    }
  }
}
