# Data Processing Inventory — onlybimal.com

> **Date:** 2026-11-30
> **Website:** `https://onlybimal.com`
> **Operator:** Bimal (`contact@onlybimal.com`)
> **Note:** This technical inventory describes verified application behavior and does not constitute legal certification.

---

## 1. Processing Activities

| Activity | Data Involved | Source / Origin | Storage / Recipient | Purpose | Basis / Control | Retention |
|---|---|---|---|---|---|---|
| **Static Website Delivery (Hosting)** | HTTP request metadata (IP address, timestamp, URL, User-Agent) | Browser HTTP request | GitHub, Inc. (GitHub Pages CDN/servers) | Deliver static files over HTTPS and protect hosting infrastructure security | Infrastructure necessity / GitHub hosting | Governed by GitHub General Privacy Statement |
| **Consent Preference Management** | Consent categories (`necessary`, `preferences`, `analytics`, `externalContent`), decision type, consent method, schema/policy versions, UTC timestamps | Visitor selection in banner or preferences dialog | Visitor browser `localStorage` (`onlybimal-consent`); never sent to a server | Remember consent choice and enforce storage/integration permissions | Strictly necessary to honor consent preference | 180 days locally (initial proposal, pending legal review) |
| **UI Theme Persistence** | Theme string (`"light"` or `"dark"`) | Visitor click on theme toggle | Visitor browser `localStorage` (`portfolio-theme`); never sent to a server | Persist light/dark mode across visits | Explicit opt-in consent (`preferences` category) | Until `preferences` consent is withdrawn or browser storage cleared |
| **Contact Form Preparation** | Name, email address, message | Visitor input in `#contact` form | Held transiently in React memory; passed to visitor's OS email handler via `mailto:` | Pre-fill an email draft to `contact@onlybimal.com` | Explicit user action (`Compose in Email App` button) | Not stored on website; once sent, governed by email providers (`[Placeholder: email retention schedule pending review]`) |
| **Outbound Profile Navigation** | Standard browser navigation headers on click | Visitor click on LinkedIn or GitHub links | LinkedIn / GitHub | Allow visitor to view external professional profiles | User-initiated link navigation | Governed by destination site privacy policies |

---

## 2. Data Explicitly Not Collected or Stored by Application Code

- No visitor IP addresses are logged or stored by application JavaScript.
- No device fingerprints or cross-site identifiers are generated.
- No browsing histories or behavioral analytics events are recorded.
- No cookies (`document.cookie`), `sessionStorage`, or `IndexedDB` databases are created.
- No backend database, server-side consent log, or third-party CRM/form endpoint exists.

---

## 3. International & Third-Party Flow Summary

1. **GitHub Pages:** Hosts static assets (`dist/`) globally over HTTPS. Requests go directly from the visitor's browser to GitHub Pages edges.
2. **Fonts:** Previously fetched from `fonts.googleapis.com` / `fonts.gstatic.com`; now 100% self-hosted at `/fonts/` on `onlybimal.com`.
3. **Email (`mailto:`):** Only initiated when the visitor submits the contact form or clicks `contact@onlybimal.com`. Handled locally by the visitor's email client and mail servers.
