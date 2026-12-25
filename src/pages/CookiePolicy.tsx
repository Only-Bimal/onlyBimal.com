import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Database } from "lucide-react";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import SkinToggle from "@/components/SkinToggle";
import { PrivacySettingsButton } from "@/components/privacy/PrivacySettingsButton";
import {
  CONSENT_POLICY_VERSION,
  CONSENT_RENEWAL_DAYS,
  CONSENT_STORAGE_KEY,
  SKIN_STORAGE_KEY,
  THEME_STORAGE_KEY,
} from "@/privacy/config";

const CookiePolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      <Helmet>
        <title>Cookie &amp; Storage Policy | Bimal (onlybimal.com)</title>
        <meta
          name="description"
          content="Cookie and Local Storage Policy for onlybimal.com detailing exact browser storage keys, purposes, durations, and consent withdrawal controls."
        />
        <link rel="canonical" href="https://onlybimal.com/cookie-policy" />
      </Helmet>

      <header
        className="sticky top-0 z-30 h-[49px] hairline-b backdrop-blur-md"
        style={{ backgroundColor: "var(--nav-bg)" }}
      >
        <div className="flex h-full items-stretch justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 sm:px-5 hairline-r hud-label text-foreground invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <div className="flex items-stretch">
            <Link
              to="/privacy-policy"
              className="hidden sm:inline-flex items-center px-4 hairline-l hud-label text-ink-muted hover:text-ink-strong transition-colors"
            >
              Privacy Policy
            </Link>
            <SkinToggle className="w-12 h-full hairline-l" />
            <ThemeToggle className="w-12 h-full hairline-l" />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 max-w-4xl">
        <div className="mb-10 pb-6 hairline-b">
          <div className="inline-flex items-center gap-2 hud-label text-primary-ink mb-3">
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>Client-Side Storage Transparency</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink-strong mb-4">
            Cookie &amp; Local Storage Policy
          </h1>
          <p className="font-mono text-xs text-ink-muted">
            Policy Version: <span className="text-foreground">{CONSENT_POLICY_VERSION}</span>{" "}
            &middot; Applies to:{" "}
            <a
              href="https://onlybimal.com"
              className="text-primary-ink underline hover:no-underline"
            >
              https://onlybimal.com
            </a>
          </p>
        </div>

        <div className="space-y-10 text-ink-muted leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              1. Overview of Storage Technologies Audited
            </h2>
            <p>
              Based on a direct audit of the{" "}
              <strong className="text-foreground">onlybimal.com</strong> codebase, this
              website minimizes client-side storage and sets{" "}
              <strong className="text-foreground">zero HTTP cookies</strong>. Below is the
              verified status of each browser storage technology:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong className="text-foreground">Cookies:</strong> Not used. The site
                does not read or write <code>document.cookie</code> and sets no
                first-party or third-party cookies.
              </li>
              <li>
                <strong className="text-foreground">localStorage:</strong> Used
                exclusively for three first-party keys:{" "}
                <code>{CONSENT_STORAGE_KEY}</code> (Strictly Necessary),{" "}
                <code>{THEME_STORAGE_KEY}</code> (optional Preferences), and{" "}
                <code>{SKIN_STORAGE_KEY}</code> (optional Preferences).
              </li>
              <li>
                <strong className="text-foreground">sessionStorage:</strong> Not used.
              </li>
              <li>
                <strong className="text-foreground">IndexedDB:</strong> Not used.
              </li>
              <li>
                <strong className="text-foreground">Tracking Pixels:</strong> Not used.
              </li>
              <li>
                <strong className="text-foreground">
                  Third-Party Scripts, Fonts &amp; Tags:
                </strong>{" "}
                No analytics tags, advertising scripts, or embedded third-party widgets
                are active in this release. All webfonts (<code>Archivo</code>,{" "}
                <code>Instrument Serif</code>, <code>Geist Mono</code>,{" "}
                <code>Inter</code>, and <code>Poppins</code>) are self-hosted locally from{" "}
                <code>/fonts/</code>, so no external font requests are made.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              2. Actual Storage Inventory
            </h2>
            <div className="overflow-x-auto hairline-box bg-card">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-surface-sunken text-ink-strong">
                  <tr>
                    <th className="p-3.5 hud-label font-semibold hairline-b">Key</th>
                    <th className="p-3.5 hud-label font-semibold hairline-b">
                      Type &amp; Party
                    </th>
                    <th className="p-3.5 hud-label font-semibold hairline-b">
                      Category
                    </th>
                    <th className="p-3.5 hud-label font-semibold hairline-b">Purpose</th>
                    <th className="p-3.5 hud-label font-semibold hairline-b">
                      Duration
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line-color)]">
                  <tr>
                    <td className="p-3.5 font-mono text-xs text-foreground align-top">
                      {CONSENT_STORAGE_KEY}
                    </td>
                    <td className="p-3.5 align-top">First-party localStorage</td>
                    <td className="p-3.5 align-top font-medium text-foreground">
                      Strictly Necessary
                    </td>
                    <td className="p-3.5 align-top">
                      Stores your consent choices, schema version, policy version, and
                      decision timestamps (no personal details or IP address).
                    </td>
                    <td className="p-3.5 align-top">
                      {CONSENT_RENEWAL_DAYS} days (initial proposal; refreshed if you
                      update preferences)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-mono text-xs text-foreground align-top">
                      {THEME_STORAGE_KEY}
                    </td>
                    <td className="p-3.5 align-top">First-party localStorage</td>
                    <td className="p-3.5 align-top font-medium text-foreground">
                      Preferences (Optional)
                    </td>
                    <td className="p-3.5 align-top">
                      Remembers whether you selected <code>light</code> or{" "}
                      <code>dark</code> color mode across page reloads. Only read or
                      written when Preferences consent is granted.
                    </td>
                    <td className="p-3.5 align-top">
                      Persistent until Preferences consent is withdrawn or storage is
                      cleared
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-mono text-xs text-foreground align-top">
                      {SKIN_STORAGE_KEY}
                    </td>
                    <td className="p-3.5 align-top">First-party localStorage</td>
                    <td className="p-3.5 align-top font-medium text-foreground">
                      Preferences (Optional)
                    </td>
                    <td className="p-3.5 align-top">
                      Remembers whether you selected the <code>blueprint</code> or{" "}
                      <code>classic</code> visual skin across page reloads. Only read or
                      written when Preferences consent is granted.
                    </td>
                    <td className="p-3.5 align-top">
                      Persistent until Preferences consent is withdrawn or storage is
                      cleared
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              3. First-Party vs. Third-Party Technologies
            </h2>
            <p>
              All active client-side storage on{" "}
              <strong className="text-foreground">onlybimal.com</strong> is strictly{" "}
              <strong className="text-foreground">first-party</strong>. The optional{" "}
              <strong className="text-foreground">Analytics</strong> and{" "}
              <strong className="text-foreground">External Content</strong> categories
              exist in the consent architecture as inactive placeholders so that if any
              future analytics tool or embedded widget is ever added, it remains disabled
              by default unless you explicitly opt in.
            </p>
            <p>
              Standard outbound hyperlinks (such as LinkedIn, GitHub, and{" "}
              <code>mailto:</code> links) do not set storage on this site; clicking them
              navigates directly to those external destinations under their own policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              4. Managing &amp; Withdrawing Consent
            </h2>
            <p>
              On your first visit (or when consent expires or the policy version updates),
              the consent banner lets you{" "}
              <strong className="text-foreground">Accept All</strong>,{" "}
              <strong className="text-foreground">Reject All</strong>, or{" "}
              <strong className="text-foreground">Manage Preferences</strong>{" "}
              individually. Optional categories are never pre-selected.
            </p>
            <p>
              You can change or withdraw your consent at any time using the button below
              or via <strong className="text-foreground">Privacy Settings</strong> in the
              site footer:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                Selecting <strong className="text-foreground">Reject Optional</strong>{" "}
                withdraws optional permissions immediately.
              </li>
              <li>
                If <strong className="text-foreground">Preferences</strong> consent is
                withdrawn, <code>{THEME_STORAGE_KEY}</code> and{" "}
                <code>{SKIN_STORAGE_KEY}</code> are deleted from{" "}
                <code>localStorage</code> immediately, while both toggles continue to work
                in memory for the active session.
              </li>
              <li>
                Any registered optional integrations are immediately stopped and cleaned
                up upon withdrawal.
              </li>
            </ul>
            <div className="pt-2">
              <PrivacySettingsButton
                className="hud-btn-primary no-underline hover:no-underline px-4 py-2"
                label="Manage Privacy Settings"
              />
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              5. Browser Storage Controls
            </h2>
            <p>
              You can also view, delete, or block <code>localStorage</code> and cookies
              directly through your browser&apos;s privacy and site-data settings (for
              example, under Chrome, Firefox, Edge, or Safari developer/site-data tools).
              If browser storage is blocked or cleared, the site continues to function
              safely with optional integrations disabled.
            </p>
            <p>
              For broader information on how data is handled on this site, please read our{" "}
              <Link
                to="/privacy-policy"
                className="text-primary-ink underline hover:no-underline"
              >
                Privacy Policy
              </Link>
              , or contact{" "}
              <a
                href="mailto:contact@onlybimal.com"
                className="text-primary-ink underline hover:no-underline"
              >
                contact@onlybimal.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CookiePolicy;
