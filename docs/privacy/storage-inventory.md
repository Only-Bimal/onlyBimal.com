# Storage & Network Inventory — onlybimal.com

> **Audit Date:** 2026-11-30 (Updated post-implementation)
> **Repository:** `https://github.com/Only-Bimal/onlyBimal.com`
> **Hosting:** GitHub Pages (`onlybimal.com` via `CNAME` and `.github/workflows/deploy.yml`)

---

## 1. Executive Summary

A full repository inspection and post-implementation verification of `onlybimal.com` confirms that the site is a static client-side React + Vite single-page application with **no backend**, **no database**, **no cookies**, **no analytics**, and **no embedded third-party widgets**.

### Baseline Findings (Phase 0) — Resolved
1. **Unconditional `localStorage` access (`portfolio-theme`):** Previously read in `index.html` and read/written unconditionally in `src/hooks/useTheme.tsx` without consent. **Resolved:** Now strictly gated behind `preferences` consent via `StoragePolicy` and consent-validated inline boot script.
2. **External Google Fonts requests:** Previously loaded `Inter` and `Poppins` from `https://fonts.googleapis.com` and `https://fonts.gstatic.com`. **Resolved:** Removed external `<link>` tags and self-hosted `Inter` and `Poppins` `.woff2` files plus `OFL.txt` licenses under `public/fonts/`.
3. **Misleading contact-form success confirmation:** Previously waited `800ms` and showed `"Thank you! Your message has been sent successfully."` before invoking `mailto:`. **Resolved:** Updated `src/components/ContactSection.tsx` to inform visitors that their default email application will open and provide a direct `mailto:` fallback link without claiming delivery.

---

## 2. Current Client-Side Storage Inventory

| Storage Mechanism | Key / Identifier | Party | Category | Source Location | Purpose | Duration / Removal |
|---|---|---|---|---|---|---|
| **Cookies** | None | N/A | N/A | N/A | Verified unused (`document.cookie` is never read or written). | N/A |
| **`localStorage`** | `onlybimal-consent` | First-party | Strictly Necessary | `src/privacy/ConsentStorage.ts`, `src/privacy/ConsentService.ts`, `index.html` | Stores visitor consent state (`schemaVersion`, `policyVersion`, `categories`, `decisionType`, UTC ISO 8601 `createdAt`/`updatedAt`/`expiresAt`, `method`). No IP, personal details, or fingerprint stored. | 180 days (configurable initial proposal); re-prompted on expiry, invalid data, or policy version change. |
| **`localStorage`** | `portfolio-theme` | First-party | Preferences (Optional) | `src/hooks/useTheme.tsx`, `src/privacy/StoragePolicy.ts`, `index.html` | Stores `"light"` or `"dark"` theme choice only when `preferences` consent is granted. | Persistent while `preferences` consent is active; immediately deleted when withdrawn or rejected. |
| **`sessionStorage`** | None | N/A | N/A | N/A | Verified unused. | N/A |
| **IndexedDB / Cache API** | None | N/A | N/A | N/A | Verified unused. | N/A |

---

## 3. External Network & Integration Inventory

| Item | Target / Origin | Source Location | Status in This Release | Consent Category | Notes |
|---|---|---|---|---|---|
| **Self-hosted Fonts (`Inter`, `Poppins`)** | `/fonts/inter/*.woff2`, `/fonts/poppins/*.woff2` | `src/styles/fonts.css`, `public/fonts/` | Active (First-party) | Strictly Necessary (static asset) | Zero requests to `fonts.googleapis.com` or `fonts.gstatic.com`. |
| **Static Assets & Resume** | `/hero.avif`, `/og-image.jpg`, `/resume.pdf` | `public/`, `src/components/HeroSection.tsx` | Active (First-party) | Strictly Necessary (static asset) | Served from `onlybimal.com` on GitHub Pages. |
| **Outbound Hyperlinks** | `https://www.linkedin.com/in/onlybimal/`, `https://github.com/only-bimal`, `mailto:contact@onlybimal.com` | `src/components/ContactSection.tsx`, `src/data/portfolioData.json` | Active (User click only) | N/A (Direct link) | No scripts or embeds loaded on page visit. |
| **Analytics Integration (`analytics-provider`)** | None | `src/privacy/IntegrationRegistry.ts` | **Inactive** (`enabled: false`) | Analytics (Optional) | Placeholder only; no analytics SDK or requests exist. |
| **External Embeds (`linkedin-embeds`, `youtube-embeds`, `other-external-embeds`)** | None | `src/privacy/IntegrationRegistry.ts` | **Inactive** (`enabled: false`) | External Content (Optional) | Placeholders only; no iframes or external embeds load. |
| **Commented Legacy Tag** | `https://cdn.gpteng.co/gptengineer.js` | `index.html` (commented out) | Inactive (HTML comment) | N/A | Not executed by browsers. |
