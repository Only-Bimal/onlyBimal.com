import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CONSENT_CATEGORIES } from "@/privacy/config";
import { useConsent } from "@/privacy/useConsent";
import type { OptionalConsentPreferences } from "@/privacy/types";
import { ConsentCategory } from "./ConsentCategory";

export const ConsentPreferences: React.FC = () => {
  const {
    isPreferencesOpen,
    categories,
    hasValidConsent,
    record,
    storageAvailable,
    closePreferences,
    savePreferences,
    acceptAll,
    rejectAll,
    withdrawConsent,
  } = useConsent();

  const [draft, setDraft] = useState<OptionalConsentPreferences>({
    preferences: categories.preferences,
    analytics: categories.analytics,
    externalContent: categories.externalContent,
  });

  useEffect(() => {
    if (isPreferencesOpen) {
      setDraft({
        preferences: categories.preferences,
        analytics: categories.analytics,
        externalContent: categories.externalContent,
      });
    }
  }, [
    isPreferencesOpen,
    categories.preferences,
    categories.analytics,
    categories.externalContent,
  ]);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      closePreferences();
    }
  };

  const handleRejectOptional = () => {
    if (hasValidConsent) {
      withdrawConsent();
    } else {
      rejectAll("preferences");
    }
  };

  return (
    <Dialog open={isPreferencesOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2 pr-6">
            <ShieldCheck
              className="h-5 w-5 text-brand-blue dark:text-blue-400 shrink-0"
              aria-hidden="true"
            />
            <DialogTitle>Privacy Preferences</DialogTitle>
          </div>
          <DialogDescription>
            Choose which storage and integration categories you allow on{" "}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              onlybimal.com
            </span>
            . Strictly necessary storage remains enabled so the site and your
            privacy choices work reliably. Read our{" "}
            <Link
              to="/privacy-policy"
              onClick={closePreferences}
              className="text-brand-blue dark:text-blue-400 underline hover:no-underline font-medium"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              to="/cookie-policy"
              onClick={closePreferences}
              className="text-brand-blue dark:text-blue-400 underline hover:no-underline font-medium"
            >
              Cookie &amp; Storage Policy
            </Link>
            .
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {!storageAvailable && (
            <div
              role="status"
              className="rounded-md border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200"
            >
              Browser local storage appears unavailable or blocked. Your choices
              will apply for this visit only and optional integrations remain
              restricted when storage cannot be verified.
            </div>
          )}

          {hasValidConsent && record && (
            <div className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 px-3.5 py-2 text-xs text-slate-600 dark:text-slate-300">
              Current decision:{" "}
              <span className="font-medium capitalize">
                {record.decisionType.replace("_", " ")}
              </span>{" "}
              (valid until{" "}
              <time dateTime={record.expiresAt}>
                {new Date(record.expiresAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </time>
              ).
            </div>
          )}

          {CONSENT_CATEGORIES.map((category) => {
            const isChecked =
              category.id === "necessary" ? true : draft[category.id];
            return (
              <ConsentCategory
                key={category.id}
                category={category}
                checked={isChecked}
                onCheckedChange={(checked) => {
                  if (category.id !== "necessary") {
                    const optionalId = category.id;
                    setDraft((prev) => ({
                      ...prev,
                      [optionalId]: checked,
                    }));
                  }
                }}
              />
            );
          })}
        </div>

        <DialogFooter className="px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 sm:justify-between">
          <Button
            type="button"
            onClick={handleRejectOptional}
            className="bg-brand-blue hover:bg-brand-navy text-white dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            Reject Optional
          </Button>
          <div className="flex flex-col-reverse sm:flex-row gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => savePreferences(draft)}
              className="border-brand-blue dark:border-blue-400 text-brand-blue dark:text-blue-300 hover:bg-brand-blue/10 dark:hover:bg-blue-500/20"
            >
              Save Preferences
            </Button>
            <Button
              type="button"
              onClick={() => acceptAll("preferences")}
              className="bg-brand-blue hover:bg-brand-navy text-white dark:bg-blue-600 dark:hover:bg-blue-700"
            >
              Accept All
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
