import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ShieldCheck } from "lucide-react";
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

const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      <Helmet>
        <title>Privacy Policy | Bimal (onlybimal.com)</title>
        <meta
          name="description"
          content="Privacy Policy for onlybimal.com explaining data handling, GitHub Pages hosting, client-side storage consent, and visitor privacy rights."
        />
        <link rel="canonical" href="https://onlybimal.com/privacy-policy" />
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
              to="/cookie-policy"
              className="hidden sm:inline-flex items-center px-4 hairline-l hud-label text-ink-muted hover:text-ink-strong transition-colors"
            >
              Cookie &amp; Storage Policy
            </Link>
            <SkinToggle className="w-12 h-full hairline-l" />
            <ThemeToggle className="w-12 h-full hairline-l" />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 max-w-4xl">
        <div className="mb-10 pb-6 hairline-b">
          <div className="inline-flex items-center gap-2 hud-label text-primary-ink mb-3">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Privacy Governance</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink-strong mb-4">
            Privacy Policy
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
              1. Website Operator Identity &amp; Contact Details
            </h2>
            <p>
              This personal portfolio website (
              <strong className="text-foreground">https://onlybimal.com</strong>) is
              operated by <strong className="text-foreground">Bimal</strong> (individual
              website operator).
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong className="text-foreground">Operator Name:</strong> Bimal
              </li>
              <li>
                <strong className="text-foreground">
                  Privacy &amp; General Contact Email:
                </strong>{" "}
                <a
                  href="mailto:contact@onlybimal.com"
                  className="text-primary-ink underline hover:no-underline"
                >
                  contact@onlybimal.com
                </a>
              </li>
              <li>
                <strong className="text-foreground">Postal Address:</strong>{" "}
                <span className="italic text-ink-faint">
                  [Placeholder: No public postal address is published; contact via
                  contact@onlybimal.com, subject to legal review if required in a specific
                  jurisdiction.]
                </span>
              </li>
              <li>
                <strong className="text-foreground">
                  Data Protection Officer / Representative:
                </strong>{" "}
                <span className="italic text-ink-faint">
                  [Placeholder: No dedicated DPO or local representative is appointed at
                  this time; privacy inquiries are handled directly by Bimal at
                  contact@onlybimal.com, pending legal review.]
                </span>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">2. Scope</h2>
            <p>
              This Privacy Policy applies to visitors accessing{" "}
              <strong className="text-foreground">https://onlybimal.com</strong> and its
              sub-pages (including <code>/privacy-policy</code> and{" "}
              <code>/cookie-policy</code>). It does not govern external third-party
              websites you may open by clicking outbound links (such as LinkedIn or
              GitHub).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              3. Information Collected &amp; Website Architecture
            </h2>
            <p>
              This website is a static client-side portfolio application. It does{" "}
              <strong className="text-foreground">not</strong> operate a backend server,
              user accounts, database, or advertising/analytics tracking system.
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong className="text-foreground">
                  Directly collected by the operator on the site:
                </strong>{" "}
                None automatically. No IP addresses, device fingerprints, personal
                profiles, or browsing histories are collected or stored by the
                website&apos;s application code.
              </li>
              <li>
                <strong className="text-foreground">
                  Client-side consent &amp; preference storage:
                </strong>{" "}
                With your browser&apos;s local storage, the site stores only your consent
                choice and, if permitted by you, your light/dark mode and visual skin
                preferences. See Section 6 and our{" "}
                <Link
                  to="/cookie-policy"
                  className="text-primary-ink underline hover:no-underline"
                >
                  Cookie &amp; Storage Policy
                </Link>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              4. Contact Form and Email Handling
            </h2>
            <p>
              The contact section on the portfolio validates your name, email address, and
              message locally in your browser and constructs a <code>mailto:</code> link to
              open your own default email client addressed to{" "}
              <a
                href="mailto:contact@onlybimal.com"
                className="text-primary-ink underline hover:no-underline"
              >
                contact@onlybimal.com
              </a>
              .
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                The website does <strong className="text-foreground">not</strong> transmit
                form inputs to any web server, API, database, or third-party form
                processor.
              </li>
              <li>
                If you choose to send an email from your email client, your name, email
                address, message content, and email metadata are processed by your email
                provider and the operator&apos;s email service for the purpose of
                communicating with you.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              5. GitHub Pages Hosting
            </h2>
            <p>
              This website is hosted as a static site on{" "}
              <strong className="text-foreground">GitHub Pages</strong> (operated by
              GitHub, Inc.). It is important to distinguish between the website
              operator&apos;s code and GitHub&apos;s infrastructure:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong className="text-foreground">GitHub infrastructure logs:</strong>{" "}
                When your browser requests pages or static assets (HTML, JavaScript, CSS,
                images, self-hosted fonts, or the resume PDF), GitHub&apos;s servers
                automatically receive technical connection data such as your IP address,
                request timestamp, requested URL, and User-Agent in order to deliver the
                site and maintain infrastructure security and abuse prevention.
              </li>
              <li>
                <strong className="text-foreground">Operator access:</strong> The website
                operator does not receive raw GitHub Pages visitor IP logs and does not
                operate server-side analytics on top of hosting delivery. GitHub&apos;s
                own privacy practices are governed by the{" "}
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-ink underline hover:no-underline"
                >
                  GitHub General Privacy Statement
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              6. Storage Technologies &amp; Third-Party Services
            </h2>
            <p>
              All webfonts (<code>Archivo</code>, <code>Instrument Serif</code>,{" "}
              <code>Geist Mono</code>, <code>Inter</code>, and <code>Poppins</code> —
              licensed under SIL OFL 1.1) are self-hosted directly from{" "}
              <code>onlybimal.com</code> so loading pages does not trigger requests to
              Google Fonts. No cookies, <code>sessionStorage</code>,{" "}
              <code>IndexedDB</code>, tracking pixels, analytics scripts, or embedded
              third-party widgets are active in this release.
            </p>
            <p>
              Full technical details of first-party <code>localStorage</code> keys and
              consent controls are documented in the{" "}
              <Link
                to="/cookie-policy"
                className="text-primary-ink underline hover:no-underline"
              >
                Cookie &amp; Storage Policy
              </Link>
              . You can review or change your consent choices at any time:
            </p>
            <div className="pt-1">
              <PrivacySettingsButton
                className="hud-btn-primary no-underline hover:no-underline px-4 py-2"
                label="Open Privacy Settings"
              />
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              7. Processing Purposes &amp; Legal Bases
            </h2>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong className="text-foreground">
                  Delivering the static portfolio &amp; security:
                </strong>{" "}
                Static content delivery over HTTPS via GitHub Pages (necessary to provide
                the requested website and protect infrastructure integrity / legitimate
                interests).
              </li>
              <li>
                <strong className="text-foreground">
                  Recording privacy consent choices:
                </strong>{" "}
                Storing <code>{CONSENT_STORAGE_KEY}</code> in browser{" "}
                <code>localStorage</code> (strictly necessary to respect and remember your
                consent decision).
              </li>
              <li>
                <strong className="text-foreground">
                  Saving theme &amp; visual skin preferences:
                </strong>{" "}
                Storing <code>{THEME_STORAGE_KEY}</code> (dark/light mode) and{" "}
                <code>{SKIN_STORAGE_KEY}</code> (Blueprint/Classic skin) in browser{" "}
                <code>localStorage</code> (based solely on your optional{" "}
                <strong className="text-foreground">Preferences</strong> consent; both
                toggles continue to work in memory without consent).
              </li>
              <li>
                <strong className="text-foreground">Responding to direct emails:</strong>{" "}
                Processing emails you choose to send to <code>contact@onlybimal.com</code>{" "}
                (responding to your inquiry / pre-contractual or legitimate
                communication).
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              8. Data Recipients &amp; International Transfers
            </h2>
            <p>
              Because no backend analytics or third-party trackers run on this site,
              visitor data is not sold or shared with advertisers or data brokers.
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong className="text-foreground">Hosting provider:</strong> GitHub,
                Inc. (GitHub Pages) processes HTTP requests to serve static files, which
                may involve routing or processing outside your home jurisdiction depending
                on GitHub&apos;s global infrastructure.
              </li>
              <li>
                <strong className="text-foreground">
                  Direct email &amp; outbound links:
                </strong>{" "}
                Email providers handle messages you send to{" "}
                <code>contact@onlybimal.com</code>. Clicking external links to LinkedIn or
                GitHub connects your browser directly to those platforms under their own
                privacy policies.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">9. Retention</h2>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong className="text-foreground">
                  Consent record (<code>{CONSENT_STORAGE_KEY}</code>):
                </strong>{" "}
                Stored locally in your browser for up to{" "}
                <strong className="text-foreground">{CONSENT_RENEWAL_DAYS} days</strong>{" "}
                (initial operational proposal, subject to legal review), after which fresh
                consent is requested.
              </li>
              <li>
                <strong className="text-foreground">
                  Color mode &amp; visual skin preferences (
                  <code>{THEME_STORAGE_KEY}</code>, <code>{SKIN_STORAGE_KEY}</code>):
                </strong>{" "}
                Stored locally in your browser only while{" "}
                <strong className="text-foreground">Preferences</strong> consent remains
                active, and immediately removed if you withdraw Preferences consent or
                clear browser storage.
              </li>
              <li>
                <strong className="text-foreground">Email correspondence:</strong>{" "}
                <span className="italic text-ink-faint">
                  [Placeholder: Specific email retention periods are not fixed in website
                  code and depend on inquiry context; subject to operator email retention
                  review.]
                </span>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">10. Security</h2>
            <p>
              The site is served exclusively over HTTPS on GitHub Pages, avoids
              third-party tracking scripts, self-hosts fonts locally, validates
              client-side consent records strictly, and restricts optional browser storage
              and future integrations unless explicit consent is verified.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              11. Visitor Rights &amp; Regional Privacy Frameworks
            </h2>
            <p>
              Depending on your jurisdiction, you may have rights regarding personal data,
              including access, correction, deletion, restriction, objection, portability,
              and consent withdrawal. Because browser-stored preferences reside solely on
              your own device, you can inspect, change, or remove them immediately via{" "}
              <strong className="text-foreground">Privacy Settings</strong> or your
              browser&apos;s storage controls. For any email correspondence or privacy
              request, write to{" "}
              <a
                href="mailto:contact@onlybimal.com"
                className="text-primary-ink underline hover:no-underline"
              >
                contact@onlybimal.com
              </a>
              .
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-foreground">
                  EEA &amp; UK (GDPR / UK GDPR):
                </strong>{" "}
                Optional client-side storage and any future optional integrations require
                explicit opt-in consent and may be withdrawn at any time without affecting
                essential site functionality.
              </li>
              <li>
                <strong className="text-foreground">ePrivacy &amp; UK PECR:</strong>{" "}
                Strictly necessary storage is limited to recording your consent decision (
                <code>{CONSENT_STORAGE_KEY}</code>). Non-essential storage (such as theme
                and skin persistence) is disabled by default until you grant consent.
              </li>
              <li>
                <strong className="text-foreground">
                  India (Digital Personal Data Protection Act, 2023 — DPDP):
                </strong>{" "}
                Where applicable, consent-based processing is clear, itemized by purpose,
                and freely withdrawable with the same ease as giving consent. Inquiries or
                grievance requests may be sent to{" "}
                <a
                  href="mailto:contact@onlybimal.com"
                  className="text-primary-ink underline hover:no-underline"
                >
                  contact@onlybimal.com
                </a>
                .{" "}
                <span className="italic text-ink-faint">
                  [Placeholder: Formal Consent Manager / Grievance Officer designation
                  details if applicable under notified rules.]
                </span>
              </li>
              <li>
                <strong className="text-foreground">
                  Applicable US State Privacy Laws:
                </strong>{" "}
                This website does not sell personal information, does not share personal
                information for cross-context behavioral advertising, and does not profile
                visitors.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              12. Children&apos;s Privacy
            </h2>
            <p>
              This professional portfolio website is not directed to children and does not
              knowingly collect personal information from children.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-ink-strong">
              13. Updates to This Policy
            </h2>
            <p>
              This Privacy Policy may be updated when site functionality, integrations, or
              legal requirements change. Material changes increment the policy version (
              <code>{CONSENT_POLICY_VERSION}</code>), which automatically prompts visitors
              to review and confirm their consent preferences again.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
