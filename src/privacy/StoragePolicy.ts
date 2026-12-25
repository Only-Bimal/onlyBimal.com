import {
  CONSENT_STORAGE_KEY,
  SKIN_STORAGE_KEY,
  THEME_STORAGE_KEY,
} from "./config";
import type { ConsentCategories, ConsentCategoryId } from "./types";

const STORAGE_KEY_CATEGORIES: Readonly<Record<string, ConsentCategoryId>> = {
  [CONSENT_STORAGE_KEY]: "necessary",
  [THEME_STORAGE_KEY]: "preferences",
  [SKIN_STORAGE_KEY]: "preferences",
};

export class StoragePolicy {
  static getRequiredCategory(key: string): ConsentCategoryId | null {
    return STORAGE_KEY_CATEGORIES[key] ?? null;
  }

  static isAllowed(key: string, categories: ConsentCategories): boolean {
    const requiredCategory = StoragePolicy.getRequiredCategory(key);
    if (!requiredCategory) {
      return false;
    }
    if (requiredCategory === "necessary") {
      return true;
    }
    return categories[requiredCategory] === true;
  }

  static readItem(key: string, categories: ConsentCategories): string | null {
    if (!StoragePolicy.isAllowed(key, categories) || typeof window === "undefined") {
      return null;
    }
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  static writeItem(
    key: string,
    value: string,
    categories: ConsentCategories,
  ): boolean {
    if (!StoragePolicy.isAllowed(key, categories) || typeof window === "undefined") {
      return false;
    }
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  static removeItem(key: string): void {
    if (typeof window === "undefined") {
      return;
    }
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage removal errors in restricted environments
    }
  }

  static enforce(categories: ConsentCategories): void {
    if (!categories.preferences) {
      StoragePolicy.removeItem(THEME_STORAGE_KEY);
      StoragePolicy.removeItem(SKIN_STORAGE_KEY);
    }
  }
}
