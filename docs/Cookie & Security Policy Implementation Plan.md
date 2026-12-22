# Project: Implement Privacy and Consent Management for onlybimal.com

## 1. Objective

Implement a comprehensive, configurable, privacy-first consent management solution for the existing personal portfolio website:

https://onlybimal.com

GitHub repository:

https://github.com/Only-Bimal/onlyBimal.com

The application is hosted on GitHub Pages and uses a custom domain.

The implementation must provide:
- Cookie and storage consent management.
- Granular consent preferences.
- Consent persistence and withdrawal.
- Privacy Policy.
- Cookie and Local Storage Policy.
- Third-party integration controls.
- Future analytics integration support.
- International privacy compliance-oriented architecture.

This is an implementation within an existing application, not a new website.

## 2. Technology constraints

Continue using the existing technology stack:

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- lucide-react
- React Router
- GitHub Actions
- GitHub Pages

Do not:
- Introduce a backend.
- Introduce a database.
- Introduce a commercial CMP.
- Add analytics.
- Add unnecessary npm dependencies.
- Replace existing application architecture.
- Modify unrelated portfolio sections.
- Change the custom domain or deployment configuration unnecessarily.

## 3. Mandatory first step: Repository audit

Before modifying files:

1. Inspect the complete repository.
2. Inspect all storage usage.
3. Identify cookies, localStorage, sessionStorage and IndexedDB usage.
4. Identify third-party scripts, external stylesheets, fonts, embeds and network requests.
5. Inspect all contact-form functionality.
6. Inspect the existing theme implementation.
7. Inspect routing and footer components.
8. Inspect the GitHub Actions deployment workflow.
9. Run the existing build and lint commands.
10. Document existing behaviour and any issues.

Create:
`docs/privacy/storage-inventory.md`

Do not assume that a technology is in use just because it was mentioned in the requirements. Verify actual source-code and runtime usage.

Preserve unrelated existing changes in the working tree.

## 4. Consent categories

Implement these four categories:

1. Strictly Necessary
   - Always enabled.
   - Cannot be disabled.
   - Used only for genuinely necessary website functionality.

2. Preferences
   - Optional.
   - Used to remember website preferences, including the selected theme where applicable.
   - Do not persist theme selections without the appropriate permission.

3. Analytics
   - Optional.
   - Used for page visits and interaction analytics.
   - No analytics provider is currently configured.
   - Do not add or activate analytics in this release.

4. External Content
   - Optional.
   - Used for embedded third-party content and external integrations.
   - Direct links to LinkedIn and GitHub do not require an embed integration.
   - Do not add third-party embeds in this release.

Default state: Necessary only.

Do not enable optional categories by default.

## 5. Architecture

Implement the privacy module using the following logical components:

- ConsentProvider
- ConsentBanner
- ConsentPreferences
- ConsentCategory
- PrivacySettingsButton
- ConsentService
- ConsentStorage
- StoragePolicy
- IntegrationRegistry
- IntegrationLoader
- useConsent hook

Keep consent logic separate from presentation.

Use TypeScript interfaces and strongly typed consent categories.

The consent service must expose:

- Current consent state.
- Whether a valid consent decision exists.
- Category-level permission checks.
- Accept All.
- Reject All.
- Save Preferences.
- Open Preferences.
- Close Preferences.
- Withdraw Consent.

Ensure optional integrations cannot execute before consent initialization completes.

The integration loader must independently validate permissions rather than trusting UI visibility.

## 6. Consent persistence

Use first-party localStorage for the minimum consent record needed to remember visitor choices.

Suggested storage key:

`onlybimal-consent`

Store:

- Schema version.
- Policy version.
- Consent categories.
- Decision type.
- Creation timestamp.
- Update timestamp.
- Expiry timestamp.
- Consent method.

Use UTC ISO 8601 timestamps.

Use a configurable 180-day renewal interval as the initial proposal, subject to legal review.

Do not store:
- IP addresses.
- Personal details.
- Device fingerprints.
- Individual browsing histories.

Handle storage failures safely.

If consent cannot be retrieved or validated, optional integrations must remain disabled.

The consent record must not be confused with a server-side audit record. No server-side consent database is required.

## 7. Consent banner

Implement a responsive banner consistent with the existing portfolio design.

First layer must contain:

- Privacy Preferences heading.
- Concise explanation.
- Privacy Policy link.
- Cookie & Storage Policy link.
- Accept All.
- Reject All.
- Manage Preferences.

Accept and Reject must be equally accessible.

Do not use:
- Preselected optional categories.
- Forced acceptance.
- Cookie walls.
- Consent by scrolling.
- Consent by continued browsing.
- Misleading button styling.

Implement keyboard accessibility, focus management and screen reader support.

Do not display the banner when valid consent exists.

Display it on first visit, expired consent or invalid consent.

## 8. Granular preferences

Implement a detailed preferences panel with individual optional category toggles.

Necessary must always remain enabled.

Include:

- Category name.
- Description.
- Purpose.
- Associated services, where applicable.
- Save Preferences.
- Accept All.
- Reject Optional.

The panel must work on desktop and mobile and follow existing light/dark themes.

## 9. Integration registry

Implement a configuration-driven integration registry.

Each integration must specify:

- Unique ID.
- Name.
- Consent category.
- Enabled status.
- Description.
- Loading function.
- Cleanup function.

Only registered integrations may load.

Check consent before loading.

Prevent duplicate script insertion.

Support cleanup when consent is withdrawn.

Do not execute arbitrary scripts from user-controlled strings.

For integrations that cannot be fully unloaded, stop further processing and reload the page when necessary.

Initial configuration:

- Analytics: inactive.
- LinkedIn embeds: inactive.
- YouTube embeds: inactive.
- Other external embeds: inactive.

No analytics service should be introduced during this project.

## 10. Theme storage

Review and modify:

- `src/hooks/useTheme.tsx`
- `index.html`

The existing implementation uses:

`portfolio-theme`

Requirements:

- Theme toggle must always work in memory.
- Persist theme only when the relevant preference permission is available.
- Remove persisted theme data when permission is withdrawn.
- Use system theme when no saved preference can lawfully be read.
- Do not access theme localStorage in the initial inline script before the consent state has been established.

Preserve the existing visual theme behaviour.

## 11. Google Fonts

Remove external Google Fonts requests from index.html.

Self-host the existing fonts:

- Inter
- Poppins

Use local WOFF2 files under public/fonts.

Preserve the required font weights.

Retain appropriate font licence files.

Use font-display: swap.

Verify typography and rendering after the migration.

## 12. Contact form

Inspect:

`src/components/ContactSection.tsx`

The current form collects name, email and message, simulates processing, then opens the user's default email client using mailto.

Correct the misleading success handling.

Requirements:

- Preserve form validation.
- Explain that the email application will open.
- Provide an explicit action to initiate the email.
- Do not claim that an email was delivered.
- Do not introduce a backend or third-party form service.
- Do not transmit contact data to a new provider.

## 13. Privacy Policy

Create:

`src/pages/PrivacyPolicy.tsx`

Route:

`/privacy-policy`

Include:

- Website operator identity.
- Scope.
- Information collected.
- Contact form and email handling.
- GitHub Pages hosting.
- Storage technologies.
- Processing purposes.
- Legal bases where applicable.
- Data recipients.
- International transfers.
- Retention.
- Security.
- Visitor rights.
- GDPR and UK GDPR considerations.
- ePrivacy and PECR considerations.
- India's DPDP framework.
- Applicable US state privacy rights.
- Children's privacy.
- Updates.
- Contact details.

Use verified information only.

Website operator contact:

`contact@onlybimal.com`

Do not invent postal addresses, legal entities, DPO appointments, processors or retention periods.

Identify any legal information that requires confirmation as an explicit placeholder.

Disclose GitHub Pages hosting-related processing accurately. Distinguish GitHub's IP logging for security from data directly collected by the website operator.

## 14. Cookie and storage policy

Create:

`src/pages/CookiePolicy.tsx`

Route:

`/cookie-policy`

Cover:

- Cookies.
- localStorage.
- sessionStorage.
- IndexedDB.
- Tracking pixels.
- Scripts and tags.
- Actual technologies used.
- Purposes.
- Durations.
- First-party and third-party technologies.
- Consent management.
- Withdrawal.
- Browser storage controls.

Document only technologies confirmed by the audit.

Do not claim that hypothetical analytics cookies exist.

## 15. Footer

Modify:

`src/components/Footer.tsx`

Add:

- Privacy Policy.
- Cookie & Storage Policy.
- Privacy Settings.

Privacy Settings must reopen the preferences panel even after consent has been saved.

Preserve the existing footer design.

## 16. Consent lifecycle

Implement:

1. Initialize essential application functionality.
2. Read and validate consent.
3. Show banner if no valid decision exists.
4. Accept All enables optional categories.
5. Reject All enables necessary only.
6. Manage Preferences saves individual selections.
7. Load permitted integrations only.
8. Allow subsequent preference changes.
9. Withdraw consent immediately.
10. Clean up optional integrations.
11. Re-prompt after expiry or material changes requiring fresh consent.

Maintain separate schema and policy versions.

## 17. Documentation

Create:

- `docs/privacy/storage-inventory.md`
- `docs/privacy/data-processing-inventory.md`
- `docs/privacy/implementation-notes.md`

Document all storage technologies, purposes, categories, durations, data flows and third-party dependencies.

Include future integration instructions.

## 18. Testing

Test all of the following:

- First visit.
- Accept All.
- Reject All.
- Custom preferences.
- Reload.
- Expired consent.
- Invalid consent.
- Cleared site storage.
- Browser storage unavailable.
- Consent withdrawal.
- Theme toggle with and without preference permission.
- Contact form.
- Resume download.
- LinkedIn link.
- GitHub link.
- Footer links.
- Privacy settings reopening.

Use browser DevTools to inspect Network, Application and Storage.

Confirm that:

- Google Fonts are no longer requested externally.
- No analytics requests occur.
- No optional third-party requests occur before consent.
- No unnecessary cookies are created.
- No optional integrations load without permission.

Verify accessibility, keyboard navigation, focus management, responsive layouts and light/dark themes.

## 19. Build and deployment

Run:

`npm run lint`

`npm run build`

Verify the GitHub Pages deployment workflow.

Verify the website at:

https://onlybimal.com

Preserve CNAME and all existing domain configuration.

Do not modify GitHub Actions deployment configuration unless necessary.

## 20. Execution approach

Implement in logical phases:

Phase 0: Audit and baseline.

Phase 1: Consent types and configuration.

Phase 2: Consent storage and service.

Phase 3: React provider and hooks.

Phase 4: Banner and preferences UI.

Phase 5: Integration registry and loader.

Phase 6: Theme storage changes.

Phase 7: Google Fonts migration.

Phase 8: Contact form correction.

Phase 9: Privacy Policy and Cookie & Storage Policy.

Phase 10: Footer integration.

Phase 11: Testing and deployment verification.

Do not implement all changes blindly in one operation.

After each phase:

1. Review changed files.
2. Run relevant checks.
3. Verify existing functionality.
4. Document issues.
5. Continue only when the phase is stable.

Do not commit or push changes automatically.

## 21. Final report

At completion, provide:

1. Summary of implementation.
2. Files created.
3. Files modified.
4. Dependencies added or removed.
5. Consent architecture.
6. Storage inventory.
7. Privacy document URLs.
8. Testing results.
9. Build and lint results.
10. GitHub Pages deployment status.
11. Outstanding legal or operational placeholders.
12. Known limitations.

Do not claim legal certification or guaranteed compliance.

The final implementation must be production-oriented, maintainable, responsive, accessible and compatible with the existing onlybimal.com application.