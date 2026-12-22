# Privacy & Consent Implementation Notes — onlybimal.com

## 1. Architecture Overview

The privacy and consent system separates core state, validation, and policy enforcement from React presentation components:

| Module / Component | Path | Responsibility |
|---|---|---|
| **Types & Config** | `src/privacy/types.ts`, `src/privacy/config.ts` | Strongly typed consent categories (`necessary`, `preferences`, `analytics`, `externalContent`), storage keys, schema version (`1`), policy version (`2026-11-30`), and 180-day renewal interval. |
| **Consent Storage** | `src/privacy/ConsentStorage.ts` | Reads, validates, saves, and clears `onlybimal-consent` in `localStorage`. Safely handles unavailable storage, corrupted JSON, schema/policy mismatches, and expired records. |
| **Storage Policy** | `src/privacy/StoragePolicy.ts` | Enforces category permissions for first-party `localStorage` keys (`onlybimal-consent` -> `necessary`, `portfolio-theme` -> `preferences`) and removes `portfolio-theme` when `preferences` permission is absent or withdrawn. |
| **Consent Service** | `src/privacy/ConsentService.ts` | Stateful service exposing `initialize`, `getState`, `hasValidConsent`, `hasConsent`, `acceptAll`, `rejectAll`, `savePreferences`, `openPreferences`, `closePreferences`, `withdrawConsent`, and subscriber/integration hooks. |
| **Integration Registry & Loader** | `src/privacy/IntegrationRegistry.ts`, `src/privacy/IntegrationLoader.ts` | Configuration-driven registry and permission-validating loader. All initial integrations (`analytics-provider`, `linkedin-embeds`, `youtube-embeds`, `other-external-embeds`) are `enabled: false`. |
| **React Integration** | `src/privacy/ConsentContext.ts`, `src/privacy/ConsentProvider.tsx`, `src/privacy/useConsent.ts` | Initializes `ConsentService` on mount before `ThemeProvider`, syncs `IntegrationLoader`, and exposes `useConsent()`. |
| **Consent UI** | `src/components/privacy/ConsentBanner.tsx`, `ConsentPreferences.tsx`, `ConsentCategory.tsx`, `PrivacySettingsButton.tsx` | Accessible first-layer banner (equal visual prominence for Accept All / Reject All), Radix Dialog-backed granular preferences modal, and footer/policy triggers. |
| **Policy Pages & Footer** | `src/pages/PrivacyPolicy.tsx`, `src/pages/CookiePolicy.tsx`, `src/components/Footer.tsx` | Dedicated `/privacy-policy` and `/cookie-policy` routes, plus footer links and persistent Privacy Settings trigger. |

---

## 2. Preventing Theme Flash Without Unauthorized Storage Access

In `index.html`, the pre-mount inline script:
1. Reads `onlybimal-consent` first and checks `schemaVersion`, `policyVersion`, `categories.necessary === true`, `categories.preferences === true`, and `expiresAt > Date.now()`.
2. **Only if valid `preferences` consent is present** does it read `portfolio-theme` from `localStorage`.
3. Otherwise, it falls back directly to `window.matchMedia('(prefers-color-scheme: dark)').matches`.

> **Important:** Whenever `CONSENT_SCHEMA_VERSION` or `CONSENT_POLICY_VERSION` changes in `src/privacy/config.ts`, update the matching constants in `index.html`.

---

## 3. GitHub Pages SPA Routing

`src/App.tsx` uses `BrowserRouter` with `/`, `/privacy-policy`, `/cookie-policy`, and `*` (`NotFound`).
To ensure direct loads and page refreshes work on GitHub Pages:
- `vite.config.ts` (`staticRouteCopiesPlugin`) copies `dist/index.html` to `dist/privacy-policy/index.html` and `dist/cookie-policy/index.html` at build time so both policy routes return HTTP 200 directly.
- `public/404.html` and the restore script in `index.html` handle unknown routes cleanly so React Router renders `NotFound`.

---

## 4. How to Add a Future Analytics or External Integration

1. **Do not** add `<script>` tags directly to `index.html` or components.
2. Register the integration in `src/privacy/IntegrationRegistry.ts`:
   - Assign a unique `id`, descriptive `name`, and `category` (`"analytics"` or `"externalContent"`).
   - Implement a deterministic `load()` function (using `document.createElement("script")` with fixed, trusted URLs—never user-controlled strings) and guard against duplicate DOM insertion.
   - Implement a `cleanup()` function that removes injected elements, disconnects listeners/globals, and stops future tracking calls (or reloads the page if the third-party SDK cannot be unloaded cleanly in-memory).
   - Set `enabled: true` only when ready to activate in production.
3. Update `CONSENT_CATEGORIES` in `src/privacy/config.ts` (`associatedServices`) and document the service in `src/pages/PrivacyPolicy.tsx`, `src/pages/CookiePolicy.tsx`, and `docs/privacy/storage-inventory.md`.
4. Increment `CONSENT_POLICY_VERSION` in both `src/privacy/config.ts` and `index.html` if adding a new processing purpose or third-party processor requires fresh visitor consent.
