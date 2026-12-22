import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Database } from "lucide-react";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { PrivacySettingsButton } from "@/components/privacy/PrivacySettingsButton";
import {
  CONSENT_POLICY_VERSION,
  CONSENT_RENEWAL_DAYS,
  CONSENT_STORAGE_KEY,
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

      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-700/70 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-navy dark:text-slate-100 hover:text-brand-blue dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded px-1"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/privacy-policy"
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-brand-blue dark:hover:text-blue-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 max-w-4xl">
        <div className="mb-8 pb-6 border-b border-slate-200 dark:border-slate-700">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-brand-blue dark:text-blue-400 mb-2">
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>Client-Side Storage Transparency</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-slate-100 mb-3">
            Cookie &amp; Local Storage Policy
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Policy Version: <span className="font-mono">{CONSENT_POLICY_VERSION}</span>{" "}
            &middot; Applies to:{" "}
            <a
              href="https://onlybimal.com"
              className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
            >
              https://onlybimal.com
            </a>
          </p>
        </div>

        <div className="space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              1. Overview of Storage Technologies Audited
            </h2>
            <p>
              Based on a direct audit of the <strong>onlybimal.com</strong> codebase,
              this website minimizes client-side storage and sets{" "}
              <strong>zero HTTP cookies</strong>. Below is the verified status of each
              browser storage technology:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Cookies:</strong> Not used. The site does not read or write{" "}
                <code>document.cookie</code> and sets no first-party or third-party
                cookies.
              </li>
              <li>
                <strong>localStorage:</strong> Used exclusively for two first-party keys:{" "}
                <code>{CONSENT_STORAGE_KEY}</code> (Strictly Necessary) and{" "}
                <code>{THEME_STORAGE_KEY}</code> (optional Preferences, stored only with
                your consent).
              </li>
              <li>
                <strong>sessionStorage:</strong> Not used.
              </li>
              <li>
                <strong>IndexedDB:</strong> Not used.
              </li>
              <li>
                <strong>Tracking Pixels:</strong> Not used.
              </li>
              <li>
                <strong>Third-Party Scripts, Fonts &amp; Tags:</strong> No analytics tags,
                advertising scripts, or embedded third-party widgets are active in this
                release. Fonts (<code>Inter</code> and <code>Poppins</code>) are
                self-hosted locally from <code>/fonts/</code>, so no external font
                requests are made.
              </li>
            </ul>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              2. Actual Storage Inventory
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-800 text-brand-navy dark:text-slate-100">
                  <tr>
                    <th className="p-3 font-semibold border-b border-slate-200 dark:border-slate-700">
                      Key
                    </th>
                    <th className="p-3 font-semibold border-b border-slate-200 dark:border-slate-700">
                      Type &amp; Party
                    </th>
                    <th className="p-3 font-semibold border-b border-slate-200 dark:border-slate-700">
                      Category
                    </th>
                    <th className="p-3 font-semibold border-b border-slate-200 dark:border-slate-700">
                      Purpose
                    </th>
                    <th className="p-3 font-semibold border-b border-slate-200 dark:border-slate-700">
                      Duration
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  <tr>
                    <td className="p-3 font-mono text-xs align-top">
                      {CONSENT_STORAGE_KEY}
                    </td>
                    <td className="p-3 align-top">First-party localStorage</td>
                    <td className="p-3 align-top font-medium">Strictly Necessary</td>
                    <td className="p-3 align-top">
                      Stores your consent choices, schema version, policy version, and
                      decision timestamps (no personal details or IP address).
                    </td>
                    <td className="p-3 align-top">
                      {CONSENT_RENEWAL_DAYS} days (initial proposal; refreshed if you
                      update preferences)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs align-top">
                      {THEME_STORAGE_KEY}
                    </td>
                    <td className="p-3 align-top">First-party localStorage</td>
                    <td className="p-3 align-top font-medium">Preferences (Optional)</td>
                    <td className="p-3 align-top">
                      Remembers whether you selected <code>light</code> or{" "}
                      <code>dark</code> theme across page reloads. Only read or written
                      when Preferences consent is granted.
                    </td>
                    <td className="p-3 align-top">
                      Persistent until Preferences consent is withdrawn or storage is
                      cleared
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              3. First-Party vs. Third-Party Technologies
            </h2>
            <p>
              All active client-side storage on <strong>onlybimal.com</strong> is strictly{" "}
              <strong>first-party</strong>. The optional <strong>Analytics</strong> and{" "}
              <strong>External Content</strong> categories exist in the consent
              architecture as inactive placeholders so that if any future analytics tool or
              embedded widget is ever added, it remains disabled by default unless you
              explicitly opt in.
            </p>
            <p>
              Standard outbound hyperlinks (such as LinkedIn, GitHub, and{" "}
              <code>mailto:</code> links) do not set storage on this site; clicking them
              navigates directly to those external destinations under their own policies.
            </p>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              4. Managing &amp; Withdrawing Consent
            </h2>
            <p>
              On your first visit (or when consent expires or the policy version updates),
              the consent banner lets you <strong>Accept All</strong>,{" "}
              <strong>Reject All</strong>, or <strong>Manage Preferences</strong>{" "}
              individually. Optional categories are never pre-selected.
            </p>
            <p>
              You can change or withdraw your consent at any time using the button below
              or via <strong>Privacy Settings</strong> in the site footer:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                Selecting <strong>Reject Optional</strong> withdraws optional permissions
                immediately.
              </li>
              <li>
                If <strong>Preferences</strong> consent is withdrawn,{" "}
                <code>{THEME_STORAGE_KEY}</code> is deleted from{" "}
                <code>localStorage</code> immediately, while theme switching continues to
                work in memory for the active session.
              </li>
              <li>
                Any registered optional integrations are immediately stopped and cleaned up
                upon withdrawal.
              </li>
            </ul>
            <div className="pt-1">
              <PrivacySettingsButton
                className="inline-flex items-center rounded-md bg-brand-blue hover:bg-brand-navy text-white px-4 py-2 text-sm font-medium no-underline hover:no-underline"
                label="Manage Privacy Settings"
              />
            </div>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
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
                className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
              >
                Privacy Policy
              </Link>
              , or contact{" "}
              <a
                href="mailto:contact@onlybimal.com"
                className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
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
