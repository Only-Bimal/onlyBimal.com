import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { PrivacySettingsButton } from "@/components/privacy/PrivacySettingsButton";
import { CONSENT_POLICY_VERSION, CONSENT_RENEWAL_DAYS } from "@/privacy/config";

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
              to="/cookie-policy"
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-brand-blue dark:hover:text-blue-400 transition-colors"
            >
              Cookie &amp; Storage Policy
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 max-w-4xl">
        <div className="mb-8 pb-6 border-b border-slate-200 dark:border-slate-700">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-brand-blue dark:text-blue-400 mb-2">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Privacy Governance</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-brand-navy dark:text-slate-100 mb-3">
            Privacy Policy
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
              1. Website Operator Identity &amp; Contact Details
            </h2>
            <p>
              This personal portfolio website (<strong>https://onlybimal.com</strong>) is
              operated by <strong>Bimal</strong> (individual website operator).
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Operator Name:</strong> Bimal
              </li>
              <li>
                <strong>Privacy &amp; General Contact Email:</strong>{" "}
                <a
                  href="mailto:contact@onlybimal.com"
                  className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
                >
                  contact@onlybimal.com
                </a>
              </li>
              <li>
                <strong>Postal Address:</strong>{" "}
                <span className="italic text-slate-600 dark:text-slate-400">
                  [Placeholder: No public postal address is published; contact via{" "}
                  contact@onlybimal.com, subject to legal review if required in a specific
                  jurisdiction.]
                </span>
              </li>
              <li>
                <strong>Data Protection Officer / Representative:</strong>{" "}
                <span className="italic text-slate-600 dark:text-slate-400">
                  [Placeholder: No dedicated DPO or local representative is appointed at
                  this time; privacy inquiries are handled directly by Bimal at{" "}
                  contact@onlybimal.com, pending legal review.]
                </span>
              </li>
            </ul>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              2. Scope
            </h2>
            <p>
              This Privacy Policy applies to visitors accessing{" "}
              <strong>https://onlybimal.com</strong> and its sub-pages (including{" "}
              <code>/privacy-policy</code> and <code>/cookie-policy</code>). It does not
              govern external third-party websites you may open by clicking outbound links
              (such as LinkedIn or GitHub).
            </p>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              3. Information Collected &amp; Website Architecture
            </h2>
            <p>
              This website is a static client-side portfolio application. It does{" "}
              <strong>not</strong> operate a backend server, user accounts, database, or
              advertising/analytics tracking system.
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Directly collected by the operator on the site:</strong> None
                automatically. No IP addresses, device fingerprints, personal profiles, or
                browsing histories are collected or stored by the website&apos;s application
                code.
              </li>
              <li>
                <strong>Client-side consent &amp; preference storage:</strong> With your
                browser&apos;s local storage, the site stores only your consent choice and,
                if permitted by you, your light/dark theme preference. See Section 6 and
                our{" "}
                <Link
                  to="/cookie-policy"
                  className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
                >
                  Cookie &amp; Storage Policy
                </Link>
                .
              </li>
            </ul>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              4. Contact Form and Email Handling
            </h2>
            <p>
              The contact section on the portfolio validates your name, email address, and
              message locally in your browser and constructs a <code>mailto:</code> link to
              open your own default email client addressed to{" "}
              <a
                href="mailto:contact@onlybimal.com"
                className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
              >
                contact@onlybimal.com
              </a>
              .
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                The website does <strong>not</strong> transmit form inputs to any web
                server, API, database, or third-party form processor.
              </li>
              <li>
                If you choose to send an email from your email client, your name, email
                address, message content, and email metadata are processed by your email
                provider and the operator&apos;s email service for the purpose of
                communicating with you.
              </li>
            </ul>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              5. GitHub Pages Hosting
            </h2>
            <p>
              This website is hosted as a static site on{" "}
              <strong>GitHub Pages</strong> (operated by GitHub, Inc.). It is important to
              distinguish between the website operator&apos;s code and GitHub&apos;s
              infrastructure:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>GitHub infrastructure logs:</strong> When your browser requests
                pages or static assets (HTML, JavaScript, CSS, images, self-hosted fonts,
                or the resume PDF), GitHub&apos;s servers automatically receive technical
                connection data such as your IP address, request timestamp, requested URL,
                and User-Agent in order to deliver the site and maintain infrastructure
                security and abuse prevention.
              </li>
              <li>
                <strong>Operator access:</strong> The website operator does not receive raw
                GitHub Pages visitor IP logs and does not operate server-side analytics on
                top of hosting delivery. GitHub&apos;s own privacy practices are governed by
                the{" "}
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
                >
                  GitHub General Privacy Statement
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              6. Storage Technologies &amp; Third-Party Services
            </h2>
            <p>
              Fonts (<code>Inter</code> and <code>Poppins</code>) are self-hosted directly
              from <code>onlybimal.com</code> so loading pages does not trigger requests to
              Google Fonts. No cookies, <code>sessionStorage</code>,{" "}
              <code>IndexedDB</code>, tracking pixels, analytics scripts, or embedded
              third-party widgets are active in this release.
            </p>
            <p>
              Full technical details of first-party <code>localStorage</code> keys and
              consent controls are documented in the{" "}
              <Link
                to="/cookie-policy"
                className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
              >
                Cookie &amp; Storage Policy
              </Link>
              . You can review or change your consent choices at any time:
            </p>
            <div>
              <PrivacySettingsButton
                className="inline-flex items-center rounded-md bg-brand-blue hover:bg-brand-navy text-white px-4 py-2 text-sm font-medium no-underline hover:no-underline"
                label="Open Privacy Settings"
              />
            </div>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              7. Processing Purposes &amp; Legal Bases
            </h2>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Delivering the static portfolio &amp; security:</strong> Static
                content delivery over HTTPS via GitHub Pages (necessary to provide the
                requested website and protect infrastructure integrity / legitimate
                interests).
              </li>
              <li>
                <strong>Recording privacy consent choices:</strong> Storing{" "}
                <code>onlybimal-consent</code> in browser <code>localStorage</code>{" "}
                (strictly necessary to respect and remember your consent decision).
              </li>
              <li>
                <strong>Saving theme preferences:</strong> Storing{" "}
                <code>portfolio-theme</code> in browser <code>localStorage</code>{" "}
                (based solely on your optional <strong>Preferences</strong> consent; theme
                switching continues to work in memory without consent).
              </li>
              <li>
                <strong>Responding to direct emails:</strong> Processing emails you choose
                to send to <code>contact@onlybimal.com</code> (responding to your inquiry /
                pre-contractual or legitimate communication).
              </li>
            </ul>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              8. Data Recipients &amp; International Transfers
            </h2>
            <p>
              Because no backend analytics or third-party trackers run on this site, visitor
              data is not sold or shared with advertisers or data brokers.
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Hosting provider:</strong> GitHub, Inc. (GitHub Pages) processes
                HTTP requests to serve static files, which may involve routing or
                processing outside your home jurisdiction depending on GitHub&apos;s
                global infrastructure.
              </li>
              <li>
                <strong>Direct email &amp; outbound links:</strong> Email providers handle
                messages you send to <code>contact@onlybimal.com</code>. Clicking external
                links to LinkedIn or GitHub connects your browser directly to those
                platforms under their own privacy policies.
              </li>
            </ul>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              9. Retention
            </h2>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Consent record (<code>onlybimal-consent</code>):</strong> Stored
                locally in your browser for up to{" "}
                <strong>{CONSENT_RENEWAL_DAYS} days</strong> (initial operational
                proposal, subject to legal review), after which fresh consent is requested.
              </li>
              <li>
                <strong>Theme preference (<code>portfolio-theme</code>):</strong> Stored
                locally in your browser only while <strong>Preferences</strong> consent
                remains active, and immediately removed if you withdraw Preferences
                consent or clear browser storage.
              </li>
              <li>
                <strong>Email correspondence:</strong>{" "}
                <span className="italic text-slate-600 dark:text-slate-400">
                  [Placeholder: Specific email retention periods are not fixed in
                  website code and depend on inquiry context; subject to operator email
                  retention review.]
                </span>
              </li>
            </ul>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              10. Security
            </h2>
            <p>
              The site is served exclusively over HTTPS on GitHub Pages, avoids third-party
              tracking scripts, self-hosts fonts locally, validates client-side consent
              records strictly, and restricts optional browser storage and future
              integrations unless explicit consent is verified.
            </p>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              11. Visitor Rights &amp; Regional Privacy Frameworks
            </h2>
            <p>
              Depending on your jurisdiction, you may have rights regarding personal data,
              including access, correction, deletion, restriction, objection, portability,
              and consent withdrawal. Because browser-stored preferences reside solely on
              your own device, you can inspect, change, or remove them immediately via{" "}
              <strong>Privacy Settings</strong> or your browser&apos;s storage controls.
              For any email correspondence or privacy request, write to{" "}
              <a
                href="mailto:contact@onlybimal.com"
                className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
              >
                contact@onlybimal.com
              </a>
              .
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>EEA &amp; UK (GDPR / UK GDPR):</strong> Optional client-side
                storage and any future optional integrations require explicit opt-in
                consent and may be withdrawn at any time without affecting essential site
                functionality.
              </li>
              <li>
                <strong>ePrivacy &amp; UK PECR:</strong> Strictly necessary storage is
                limited to recording your consent decision (<code>onlybimal-consent</code>
                ). Non-essential storage (such as theme persistence) is disabled by default
                until you grant consent.
              </li>
              <li>
                <strong>India (Digital Personal Data Protection Act, 2023 — DPDP):</strong>{" "}
                Where applicable, consent-based processing is clear, itemized by purpose,
                and freely withdrawable with the same ease as giving consent. Inquiries or
                grievance requests may be sent to{" "}
                <a
                  href="mailto:contact@onlybimal.com"
                  className="text-brand-blue dark:text-blue-400 underline hover:no-underline"
                >
                  contact@onlybimal.com
                </a>
                .{" "}
                <span className="italic text-slate-600 dark:text-slate-400">
                  [Placeholder: Formal Consent Manager / Grievance Officer designation
                  details if applicable under notified rules.]
                </span>
              </li>
              <li>
                <strong>Applicable US State Privacy Laws:</strong> This website does not
                sell personal information, does not share personal information for
                cross-context behavioral advertising, and does not profile visitors.
              </li>
            </ul>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
              12. Children&apos;s Privacy
            </h2>
            <p>
              This professional portfolio website is not directed to children and does not
              knowingly collect personal information from children.
            </p>
          </section>

          <section className="py-0 space-y-3">
            <h2 className="text-2xl font-semibold text-brand-navy dark:text-slate-100">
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
