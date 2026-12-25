import React from "react";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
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
      <div
        className="mx-auto max-w-5xl pointer-events-auto hairline-box bg-card/95 backdrop-blur-md shadow-skin-lg p-4 sm:p-6"
        style={{ borderColor: "var(--line-strong-color)" }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <Shield
                className="h-4 w-4 text-primary-ink shrink-0"
                aria-hidden="true"
              />
              <h2
                id="privacy-banner-heading"
                className="hud-label font-bold text-ink-strong"
              >
                Privacy Preferences
              </h2>
            </div>
            <p
              id="privacy-banner-description"
              className="text-sm text-ink-muted leading-relaxed"
            >
              This portfolio uses strictly necessary local storage to remember
              your privacy decision. Optional storage—such as saving your
              light/dark mode and visual skin preference—remains off unless you
              allow it. No analytics or advertising trackers are active. Learn
              more in our{" "}
              <Link
                to="/privacy-policy"
                className="text-primary-ink underline hover:no-underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                to="/cookie-policy"
                className="text-primary-ink underline hover:no-underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
            <button
              type="button"
              onClick={openPreferences}
              className="hud-btn-outline px-4 py-2"
            >
              Manage Preferences
            </button>
            <button
              type="button"
              onClick={() => rejectAll("banner")}
              className="hud-btn-outline px-4 py-2"
            >
              Reject All
            </button>
            <button
              type="button"
              onClick={() => acceptAll("banner")}
              className="hud-btn-primary px-4 py-2"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
