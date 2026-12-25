# Blueprint Layout & Dual-Skin Implementation Plan

> **Status:** Implemented — final verification in progress.
> **Target Repository:** `OnlyBimal.com` (React 18 + TypeScript + Vite 5 + Tailwind CSS 3 + Radix UI + GitHub Pages)
> **Confirmed Skin Name:** **`Blueprint`** (`data-skin="blueprint"`, default) paired with **`Classic`** (`data-skin="classic"`), independent of Dark/Light polarity (`dark` default).
> **Confirmed Font Strategy:** Self-hosted SIL OFL-1.1 `.woff2` files in `public/fonts/` (`Archivo`, `Instrument Serif`, `Geist Mono`, `Inter`, `Poppins`) — zero external requests.
> **Confirmed Storage Key:** `localStorage["skin"]` (`SKIN_STORAGE_KEY = "skin"`), gated by `Preferences` consent alongside `portfolio-theme`; `CONSENT_POLICY_VERSION` bumped to `2026-12-25`.
> **Legacy Assets:** `public/fonts/poppins/` and `public/hero.avif` retained for the `Classic` skin and backup.

---

## 1. Goals & Confirmed Decisions

| Decision | Choice |
| :--- | :--- |
| Visual identity | Copy `getartcraft.com`'s fonts, color palette, sharp hairline grid aesthetic, and flow; keep only OnlyBimal's `BrandLogo` (already uses `fill="currentColor"`). |
| Tech stack & hosting | Keep React 18 + Vite 5 + Tailwind CSS 3 + Radix UI + React Router v7 + static GitHub Pages. No framework or hosting migration. |
| Default theme | **Dark mode** (`#121316`) when no consented saved preference exists, with toggle to warm paper light mode (`#f2f1ee`). |
| Smooth scrolling | Install **`lenis`** (same library used on `getartcraft.com`). |
| Reduced motion | Keep `prefers-reduced-motion` safeguard active in `src/index.css` (and pause Lenis / hero canvas animation when enabled). |
| Scroll ruler | Include fixed right-edge vertical tick ruler with live `%`, active vertical section label, and stacked section jump links on desktop (hidden on narrow viewports). |
| Hero visual | Full-bleed 2D `<canvas>` orbital rings/arcs orbiting OnlyBimal's core tech/domain badges around centered `BrandLogo` + name. |
| Ambient gutter particles | **Excluded** (no `site-snow` gutter effect). |
| Multi-hue accents | Adopt ArtCraft's per-item accent hues across cards/categories alongside `#2d81ff` primary accent. |
| Content source | Keep all copy decoupled in `src/data/portfolioData.json` (backward-compatible schema extensions only). |
| Legal/consent/404 pages | Refactor onto semantic theme tokens so every route and modal follows light & dark themes automatically. |
| Fonts (current choice) | Load via **Google Fonts URL** for now (see Section 3 for cache-partitioning and privacy policy disclosures). |

---

## 2. Design System & Theme Tokens

Exact palette and geometry extracted from live `https://getartcraft.com/`:

### Core Geometry
- **Border radius:** `0px` (`rounded-none`) on nav items, buttons, cards, badges, inputs, and dialogs.
- **Hairlines:** `1px` crisp grid borders (`--line` / `--line-strong`) framing nav bar, sections, cards, and footer columns.
- **Inverted blocks:** Active nav pill, primary CTA, and hover icon cells swap foreground/background (`--invert-bg` / `--invert-fg`).

### Color Tokens (`src/index.css` & `tailwind.config.ts`)

| Token | Light (`:root` / `data-theme="light"`) | Dark (`:root.dark` / `data-theme="dark"`) | Role |
| :--- | :--- | :--- | :--- |
| `--bg` / `--background` | `#f2f1ee` | `#121316` | Page background |
| `--bg-raised` / `--card` | `#faf9f7` | `#101014` | Raised card/surface |
| `--bg-sunken` | `#e9e8e4` | `#060607` | Recessed areas / strips |
| `--ink` / `--foreground` | `#101014` | `#f2f1ee` | Primary text |
| `--ink-strong` | `#000000` | `#ffffff` | Headings & high emphasis |
| `--muted` / `--muted-foreground` | `#1010149e` | `#f2f1ee99` | Secondary copy |
| `--faint` | `#1010146b` | `#f2f1ee61` | Subtle meta / indices |
| `--line` / `--border` | `#10101429` | `#f2f1ee26` | Hairline dividers |
| `--line-strong` | `#10101466` | `#f2f1ee66` | Active borders / CTAs |
| `--accent` / `--primary` | `#2d81ff` | `#2d81ff` | Signature cobalt accent |
| `--accent-ink` | `#1659c4` | `#74aaff` | Contrast-safe accent text |
| `--invert-bg` | `#101014` | `#ffffff` | Primary CTA / active block bg |
| `--invert-fg` | `#f2f1ee` | `#0b0b0c` | Primary CTA / active block text |
| `--danger` / `--destructive` | `#b3261e` | `#ff6259` | Validation / error state |

### Multi-Hue Per-Item Accent Tokens
Define dark-mode and contrast-tuned light-mode hues for Experience cards, Highlights, and Skill categories (derived from ArtCraft's lineup tokens: blue `#7fb0ff`, coral `#ff8a70`, violet `#b69cff`, amber `#ffc14d`, mint `#3fe6ae`, cyan `#52d1ea`, orange `#ff9657`, lime `#a6e04a`, emerald `#5ee089` — darkened appropriately in light mode for AA contrast).

### Theme Sync (`src/hooks/useTheme.tsx` & `index.html`)
- Default to **`"dark"`** when no consented `portfolio-theme` value is stored in `localStorage` (instead of falling back to OS `prefers-color-scheme`).
- Apply **both** `class="dark"` (for Tailwind `dark:` variants) and `data-theme="dark" | "light"` on `<html>`.
- Update the inline pre-render script in `index.html` to match the dark default and prevent flash of wrong theme.

---

## 3. Typography (Google Fonts URL & Privacy Disclosures)

All four fonts from `https://getartcraft.com/` are licensed under **SIL Open Font License 1.1 (OFL-1.1)** — free for personal and commercial use:

| Role | Font | Weights / Style | Typical Usage |
| :--- | :--- | :--- | :--- |
| Display headings | `Archivo` | Variable `100–900`, normal (use `620` on `h1`/`h2`) | Tight negative tracking (`-0.03em` to `-0.035em`) |
| Editorial accent (optional) | `Instrument Serif` | `400`, normal & italic | Subtle serif contrast accents |
| Body copy | `Inter` | Variable `100–900`, normal | Paragraphs, cards, descriptions |
| HUD / Mono UI | `Geist Mono` | Variable `100–900`, normal | Nav links, `01 /` indices, tags, CTAs (`11px`, uppercase, `0.12em–0.15em` tracking) |

### Planned Changes
1. Add Google Fonts `<link rel="preconnect">` and stylesheet `<link>` in `index.html` requesting `Archivo`, `Instrument Serif`, `Inter`, and `Geist Mono`.
2. Update `tailwind.config.ts` `fontFamily`:
   - `display`: `['Archivo', 'system-ui', 'sans-serif']`
   - `serif`: `['Instrument Serif', 'Georgia', 'serif']`
   - `sans`: `['Inter', 'system-ui', 'sans-serif']`
   - `mono`: `['Geist Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']`
3. Remove/update old `src/styles/fonts.css` `@font-face` declarations for `Poppins` (and `Inter` if switched wholly to Google Fonts URL).

> **Important Technical & Privacy Notes:**
> - **Cache partitioning:** Modern browsers partition HTTP caches by top-level site, so Google Fonts loaded on other websites are **not** reused on `onlybimal.com`. Loading from Google Fonts adds DNS/TLS round-trips compared to self-hosting `.woff2`.
> - **Privacy policy accuracy:** `src/pages/PrivacyPolicy.tsx` and `src/pages/CookiePolicy.tsx` currently state that fonts are self-hosted with zero Google Fonts requests. Switching to Google Fonts URLs requires updating both pages to disclose requests to Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`, exposing visitor IP/request metadata to Google) and bumping `CONSENT_POLICY_VERSION` in `src/privacy/config.ts` (and `POLICY_VERSION` in `index.html`). Switching back to self-hosted `.woff2` later restores zero third-party requests.

---

## 4. Dependencies

- **Add:** `lenis` (lightweight smooth scrolling, ~4–5 KB gzipped).
- **No other runtime libraries required:** Radix UI primitives, Lucide icons, Tailwind CSS 3, and native 2D `<canvas>` cover all remaining components.

---

## 5. Page Flow & Component Map

### Homepage Cadence (`src/pages/Index.tsx`)

| Band | Component | ArtCraft Pattern | Portfolio Content |
| :--- | :--- | :--- | :--- |
| Top Bar | `Navbar.tsx` | `49px` sticky hairline HUD bar | `BrandLogo` + name left; mono uppercase links (`ABOUT`, `HIGHLIGHTS`, `EXPERIENCE`, `SKILLS`, `CONTACT`) with inverted active state; vertical-ruled GitHub/LinkedIn icons + `ThemeToggle`; inverted `RESUME` CTA right; mobile menu drawer. |
| Scroll Ruler | `ScrollRuler.tsx` *(new)* | Fixed right-edge vertical ruler | Tick marks, live `%` scroll readout, vertical active section label, stacked bottom-right section jump links (`hidden xl:flex` or `hidden lg:flex` to avoid overlapping content on small screens). |
| Hero | `HeroSection.tsx` | Full-bleed orbital `<canvas>` hero | Concentric dashed rings, tick marks, colored orbital arcs, orbiting tech/domain badges (`Appian`, `AWS`, `UiPath`, `Blue Prism`, `.NET`, `Docker`, `Kubernetes`, `React`) around centered `BrandLogo` + `Bimal`, `Archivo` display title, muted subtitle, sharp paired CTAs (`Get in Touch`, `Download Resume`), bottom mono meta strip (`15+ YEARS · DELHI-NCR · SOLUTIONS ARCHITECTURE`). Pauses under `prefers-reduced-motion` and when off-screen. |
| `01 / About` | `AboutSection.tsx` | Numbered intro band | Left index `01 / ABOUT`, right mono meta tags; `Archivo` headline + intro & additional paragraphs; `Key Areas` hairline pill tags; quick copy-email/share/resume strip. |
| `02 / Highlights` | `HighlightsSection.tsx` *(new)* | 3-column principles grid (`Built the hard way.`) | Extracts `about.highlights` (6 items) into hairline cells with small bordered accent icon box + right-aligned `01–06` mono index + colored title keyword. |
| `03 / Experience` | `ExperienceSection.tsx` | Numbered lineup card grid | `experience.items` (4 roles) rendered as sharp hairline cards (responsive 1 / 2 cols so rich descriptions stay readable), colored `01–04` badge, mono period & location header, accent-highlighted role/company heading, structured description bullets. |
| `04 / Skills, Education & Certifications` | `SkillsSection.tsx` + `EducationSection.tsx` | Categorized hairline grids | Skill categories in a hairline multi-column grid with per-category accent headers & mono badges; Education & Certifications in sharp hairline rows/columns with mono periods and issuer tags. |
| `05 / Contact` | `ContactSection.tsx` | Closing CTA band + form | High-contrast closing intro + social links + existing validated `mailto:` contact form restyled with sharp `0px` hairline inputs, `--danger` error states, and inverted submit button. |
| Footer | `Footer.tsx` | Vertical-ruled multi-column footer | `BrandLogo` + tagline + `contact@onlybimal.com` left; vertical-hairline columns (`Sections`, `Legal & Privacy` including `PrivacySettingsButton`, `Connect`); bottom mono copyright strip. |

### Shared Smooth-Scroll Hook (`src/hooks/useLenis.ts` *(new)*)
- Initializes `Lenis` on mount unless `window.matchMedia('(prefers-reduced-motion: reduce)').matches`.
- Intercepts in-page anchor clicks (`#about`, `#experience`, etc.) for smooth scrolling offset by the `49px` sticky navbar.
- Destroys cleanly on unmount.

### Data Schema Extensions (`src/data/portfolioData.json`)
- Keep all existing keys untouched/backward-compatible.
- Add optional fields:
  - `hero.orbitalBadges`: array of `{ label, shortCode, accentKey }`
  - `hero.metaStrip`: array of short mono strings
  - Section eyebrows/indices (`indexLabel`, `metaTag`) where appropriate
  - Optional `accentKey` per highlight, experience item, and skill category

---

## 6. Legal, Consent & 404 Semantic Token Refactor

Refactor hardcoded `brand-navy`, `brand-blue`, `slate-*`, `gray-*`, and `bg-white` classes onto semantic CSS-variable tokens across:
- `src/pages/PrivacyPolicy.tsx` (also update font disclosure for Google Fonts URL)
- `src/pages/CookiePolicy.tsx` (also update font disclosure & storage inventory if a skin key is added)
- `src/pages/NotFound.tsx`
- `src/components/privacy/ConsentBanner.tsx`
- `src/components/privacy/ConsentPreferences.tsx`
- `src/components/privacy/ConsentCategory.tsx`
- `src/components/privacy/PrivacySettingsButton.tsx`
- `src/privacy/config.ts` (bump `CONSENT_POLICY_VERSION`, and update `POLICY_VERSION` in `index.html`)

Consent logic itself remains unchanged.

---

## 7. Optional Add-On: Dual Theme Switcher (`artcraft` ↔ `classic`)

A switcher between the **ArtCraft** theme and your **Classic** theme (independent of Dark / Light mode) is feasible in two ways:

1. **Tier 1 — Visual Skin Switcher (Recommended if you want a switcher):**
   - Adds `data-skin="artcraft" | "classic"` on `<html>` alongside `dark` / `light`.
   - Swaps CSS variables (colors, typography, border radius, hairline vs rounded/shadow styles) instantaneously with zero component duplication.
   - Low maintenance, tiny bundle impact.
2. **Tier 2 — Full Layout + Skin Switcher:**
   - Conditionally renders either the original layout sections or the new ArtCraft HUD layout (orbital `<canvas>`, scroll ruler, numbered hairline grids).
   - Roughly doubles section component maintenance and adds bundle weight (mitigated via `React.lazy`).
   - Persisting the skin choice in `localStorage` fits under the existing `Preferences` consent category (requires adding the key to `CookiePolicy.tsx` and `src/privacy/config.ts`).

---

## 8. File Change Inventory

| Area | Action | Files |
| :--- | :--- | :--- |
| Docs | Move (done) | 8 root `*Plan.md` / `*Walkthrough.md` files → `docs/` |
| Dependencies | Modify | `package.json`, `package-lock.json` (add `lenis`) |
| HTML & Fonts | Modify | `index.html`, `src/styles/fonts.css`, `tailwind.config.ts`, `src/index.css` |
| Theme & Scroll | Modify / Create | `src/hooks/useTheme.tsx`, `src/hooks/useLenis.ts` *(new)*, `src/components/ThemeToggle.tsx` |
| Data | Modify | `src/data/portfolioData.json` |
| Layout & Sections | Modify / Create | `src/pages/Index.tsx`, `src/components/Navbar.tsx`, `src/components/ScrollRuler.tsx` *(new)*, `src/components/HeroSection.tsx`, `src/components/AboutSection.tsx`, `src/components/HighlightsSection.tsx` *(new)*, `src/components/ExperienceSection.tsx`, `src/components/SkillsSection.tsx`, `src/components/EducationSection.tsx`, `src/components/ContactSection.tsx`, `src/components/Footer.tsx` |
| Legal / Consent / 404 | Modify | `src/pages/PrivacyPolicy.tsx`, `src/pages/CookiePolicy.tsx`, `src/pages/NotFound.tsx`, `src/components/privacy/*.tsx`, `src/privacy/config.ts` |

*(If Tier 1 or Tier 2 theme-skin switching is selected, add `src/hooks/useSkin.tsx` / `SkinToggle.tsx` and adjust `ThemeToggle` + `CookiePolicy.tsx`.)*

---

## 9. Verification Plan

1. **Static checks:** `npm run lint` and `npm run build` pass cleanly with zero TypeScript or bundler errors.
2. **Route smoke test:** Check `/`, `/privacy-policy`, `/cookie-policy`, and an unknown route (`/404`) via `vite preview` and Edge + `chrome-devtools-mcp`.
3. **Visual & theme matrix:** Capture and review desktop (`1440×900`) and mobile (`390×844`) screenshots in both **dark** (default) and **light** modes across every section and modal (`ConsentBanner`, `ConsentPreferences`).
4. **Behavior checks:**
   - Fresh visit (no `localStorage`) opens in dark mode.
   - Theme toggle switches both `.dark` and `data-theme`, and persists only when `Preferences` consent is granted.
   - `ScrollRuler` updates live `%` and active section label while scrolling, jumps accurately on click, and stays hidden on narrow mobile viewports.
   - `HeroSection` orbital `<canvas>` animates smoothly and stops cleanly under `prefers-reduced-motion: reduce`.
   - `ContactSection` form validation, error states, and `mailto:` link construction work identically.
5. **Performance & hygiene:** Verify build chunk sizes stay within `vite.config.ts` limits and no unused assets or console errors appear.

---

## 10. Open Decisions Before Editing Code

1. **Google Fonts URL vs. self-hosted `.woff2`:** Confirm keeping the Google Fonts URL (with policy disclosure + `CONSENT_POLICY_VERSION` bump) vs. self-hosting `.woff2` in `public/fonts/`.
2. **Theme-skin switcher:** None (ArtCraft look only), Tier 1 (CSS skin switcher: `artcraft` ↔ `classic`), or Tier 2 (full layout + skin switcher).
3. **Unused `public/fonts/poppins/` & `public/hero.avif`:** Keep in repo as backups (or for the `classic` skin) vs. remove when implementing.
