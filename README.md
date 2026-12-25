# OnlyBimal.com

Personal portfolio website for **Bimal**, a Solutions Architect & Appian Technical Architect with 15+ years of experience in low-code/BPM (Appian), RPA (UiPath, Blue Prism), full-stack .NET/web engineering, and cloud infrastructure.

Live site: [https://onlybimal.com](https://onlybimal.com)

---

## Features

- **Dual Theme System (`Blueprint` ↔ `Classic`) + `Dark` ↔ `Light` Mode**
  - **`Blueprint` (default):** Architectural hairline grid, orbital spiral hero with 8 interactive official technology logos (Appian, AWS, UiPath, Blue Prism, `.NET`, Docker, Kubernetes, React) that link to their official sites and reveal labels on hover, traveling right-edge scroll ruler with odometer `%` indicator, scroll-linked reveals, and `Lenis` smooth scrolling.
  - **`Classic`:** Preserves the original single-page portfolio layout, `/hero.avif` visual, rounded blue/navy palette, and chronological timeline.
  - Both themes support `Dark` (default) and `Light` polarity independently via navbar toggles.
- **Self-Hosted Assets (Zero External Font/CDN Requests)**
  - Local SIL OFL-1.1 webfonts in `public/fonts/` (`Archivo`, `Instrument Serif`, `Geist Mono`, `Inter`, `Poppins`).
  - Local official brand SVG logos in `public/logos/`.
- **Data-Driven Content:** All portfolio copy, navigation, experience, skills, education, certifications, and spiral technology badges live in `src/data/portfolioData.json`.
- **Privacy & Consent System:** First-party `localStorage` consent gating (`onlybimal-consent` strictly necessary; `portfolio-theme` and `skin` stored only with optional **Preferences** consent), with `/privacy-policy`, `/cookie-policy`, and a keyboard- and wheel-scrollable **Privacy Preferences** dialog.
- **Accessible Local Contact Form:** Client-side validation that prepares a `mailto:` draft in your default email application without sending data to a server.

---

## Tech Stack

- **Core:** React 18, TypeScript, Vite 5 (`@vitejs/plugin-react-swc`)
- **Styling & UI:** Tailwind CSS 3, Radix UI primitives, Lucide React
- **Routing & State:** React Router DOM v7, React Helmet Async, TanStack Query
- **Smooth Scroll:** Lenis
- **Forms:** React Hook Form, Zod
- **Hosting & CI/CD:** GitHub Actions → GitHub Pages (`CNAME` → `onlybimal.com`)

---

## Project Structure

```text
OnlyBimal.com/
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment on push to main
├── docs/                          # Implementation plans, walkthroughs, and privacy notes
├── public/
│   ├── fonts/                     # Self-hosted SIL OFL-1.1 webfonts + OFL.txt notices
│   ├── logos/                     # Self-hosted official SVG logos for the Blueprint hero
│   ├── hero.avif                  # Classic theme hero illustration
│   ├── resume.pdf                 # Downloadable resume
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/                # Shared navbar, footer, Blueprint sections, privacy & UI primitives
│   ├── data/portfolioData.json    # Structured portfolio content
│   ├── hooks/                     # useTheme, useSkin, useLenis, use-mobile, use-toast
│   ├── pages/                     # Index (skin dispatcher), PrivacyPolicy, CookiePolicy, NotFound
│   ├── privacy/                   # Consent config, storage policy, provider & services
│   ├── styles/fonts.css           # Self-hosted @font-face declarations
│   └── themes/
│       ├── blueprint/             # Blueprint layout: spiral hero, traveling scroll ruler, reveal hook
│       └── classic/               # Restored original Classic portfolio components
├── CNAME
├── index.html
├── tailwind.config.ts
└── vite.config.ts
```

---

## Local Development

```sh
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Lint source files
npm run lint

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Deployment

Pushing to the `main` branch triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs `npm ci`, builds `dist/` with Vite, and deploys automatically to **GitHub Pages** for `onlybimal.com`.
