import React from "react";
import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import portfolioData from "@/data/portfolioData.json";
import { PrivacySettingsButton } from "@/components/privacy/PrivacySettingsButton";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { footer } = portfolioData;

  return (
    <footer className="bg-brand-navy dark:bg-[#131c2e] dark:border-t dark:border-slate-700/80 text-white py-8 transition-colors duration-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white dark:text-slate-100 flex items-center justify-center md:justify-start gap-2">
              <BrandLogo className="h-5 w-auto" />
              <span>{footer.name}</span>
            </h3>
            <p className="text-gray-300 dark:text-slate-400">{footer.title}</p>
          </div>

          <nav
            aria-label="Privacy and legal navigation"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm"
          >
            <Link
              to="/privacy-policy"
              className="text-gray-300 hover:text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded px-1 transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-gray-500" aria-hidden="true">
              &middot;
            </span>
            <Link
              to="/cookie-policy"
              className="text-gray-300 hover:text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded px-1 transition-colors"
            >
              Cookie &amp; Storage Policy
            </Link>
            <span className="text-gray-500" aria-hidden="true">
              &middot;
            </span>
            <PrivacySettingsButton />
          </nav>

          <div className="text-center md:text-right">
            <p className="text-gray-300 dark:text-slate-400">
              &copy; {currentYear} {footer.name}. {footer.copyrightText}
            </p>
            <p className="text-sm text-gray-400 dark:text-slate-500 mt-1">
              {footer.tagline}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
