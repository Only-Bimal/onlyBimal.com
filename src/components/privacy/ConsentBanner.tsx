import React from "react";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useConsent } from "@/privacy/useConsent";

export const ConsentBanner: React.FC = () => {
  const {
    initialized,
    isBannerVisible,
    isPreferencesOpen,
    acceptAll,
    rejectAll,
    openPreferences,
  } = useConsent();

  if (!initialized || !isBannerVisible || isPreferencesOpen) {
    return null;
  }

  return (
    <section
      role="region"
      aria-labelledby="privacy-banner-heading"
      aria-describedby="privacy-banner-description"
      className="fixed bottom-0 inset-x-0 z-40 p-3 sm:p-4 pointer-events-none"
    >
      <div className="mx-auto max-w-5xl pointer-events-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-2xl p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <Shield
                className="h-5 w-5 text-brand-blue dark:text-blue-400 shrink-0"
                aria-hidden="true"
              />
              <h2
                id="privacy-banner-heading"
                className="text-base sm:text-lg font-semibold text-brand-navy dark:text-slate-100"
              >
                Privacy Preferences
              </h2>
            </div>
            <p
              id="privacy-banner-description"
              className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
            >
              This portfolio uses strictly necessary local storage to remember
              your privacy decision. Optional storage—such as saving your
              light or dark theme preference—remains off unless you allow it.
              No analytics or advertising trackers are active. Learn more in our{" "}
              <Link
                to="/privacy-policy"
                className="text-brand-blue dark:text-blue-400 underline hover:no-underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                to="/cookie-policy"
                className="text-brand-blue dark:text-blue-400 underline hover:no-underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
              >
                Cookie &amp; Storage Policy
              </Link>
              .
            </p>
          </div>

          <div
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 shrink-0"
            role="group"
            aria-label="Privacy consent actions"
          >
            <Button
              type="button"
              variant="outline"
              onClick={openPreferences}
              className="border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Manage Preferences
            </Button>
            <Button
              type="button"
              onClick={() => rejectAll("banner")}
              className="bg-brand-blue hover:bg-brand-navy text-white dark:bg-blue-600 dark:hover:bg-blue-700"
            >
              Reject All
            </Button>
            <Button
              type="button"
              onClick={() => acceptAll("banner")}
              className="bg-brand-blue hover:bg-brand-navy text-white dark:bg-blue-600 dark:hover:bg-blue-700"
            >
              Accept All
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
