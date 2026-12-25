import React from "react";
import { Link, useLocation } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import portfolioData from "@/data/portfolioData.json";
import { PrivacySettingsButton } from "@/components/privacy/PrivacySettingsButton";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { footer, personal, navigation, contact } = portfolioData;
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <footer className="bg-surface-sunken text-foreground hairline-t transition-colors duration-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Multi-column Vertical-Ruled Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--line-color)]">
          {/* Col 1: Brand */}
          <div className="py-10 lg:pr-8 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-ink-strong hover:opacity-75 transition-opacity"
            >
              <BrandLogo className="h-5 w-auto" />
              <span className="font-display text-xl font-bold tracking-tight">
                {footer.name}
              </span>
            </Link>
            <p className="text-sm text-ink-muted leading-relaxed">
              {footer.title} — designing low-code, BPM, RPA, and resilient cloud
              systems across enterprise domains.
            </p>
            <a
              href={`mailto:${personal.email}`}
              className="inline-block hud-label text-primary-ink hover:underline underline-offset-4"
            >
              {personal.email}
            </a>
          </div>

          {/* Col 2: Sections */}
          <div className="py-10 sm:pl-6 lg:px-8 space-y-4">
            <h3 className="hud-label text-ink-faint font-semibold">Sections</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={sectionHref("#hero")}
                  className="text-ink-muted hover:text-ink-strong transition-colors"
                >
                  Home
                </a>
              </li>
              {navigation.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={sectionHref(link.href)}
                    className="text-ink-muted hover:text-ink-strong transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legal & Privacy */}
          <div className="py-10 lg:px-8 space-y-4">
            <h3 className="hud-label text-ink-faint font-semibold">
              Legal &amp; Privacy
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-ink-muted hover:text-ink-strong transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/cookie-policy"
                  className="text-ink-muted hover:text-ink-strong transition-colors"
                >
                  Cookie &amp; Storage Policy
                </Link>
              </li>
              <li>
                <PrivacySettingsButton className="px-0 text-ink-muted hover:text-ink-strong" />
              </li>
            </ul>
          </div>

          {/* Col 4: Connect */}
          <div className="py-10 sm:pl-6 lg:pl-8 space-y-4">
            <h3 className="hud-label text-ink-faint font-semibold">Connect</h3>
            <ul className="space-y-2 text-sm">
              {contact.socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    {...(social.url.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-ink-muted hover:text-ink-strong transition-colors"
                  >
                    {social.platform}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={personal.resumeUrl}
                  download
                  className="text-ink-muted hover:text-ink-strong transition-colors"
                >
                  Download Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="hairline-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="hud-label text-[10px] text-ink-faint">
            &copy; {currentYear} {footer.name} — {footer.copyrightText}
          </span>
          <span className="hud-label text-[10px] text-ink-faint">
            {personal.location}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
