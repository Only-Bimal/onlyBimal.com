import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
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
import { pauseLenis, resumeLenis } from "@/hooks/useLenis";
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

  const scrollAreaRef = useRef<HTMLDivElement | null>(null);

  const [draft, setDraft] = useState<OptionalConsentPreferences>({
    preferences: categories.preferences,
    analytics: categories.analytics,
    externalContent: categories.externalContent,
  });

  useEffect(() => {
    if (!isPreferencesOpen) return;

    setDraft({
      preferences: categories.preferences,
      analytics: categories.analytics,
      externalContent: categories.externalContent,
    });

    pauseLenis();
    return () => {
      resumeLenis();
    };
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

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const el = scrollAreaRef.current;
    if (!el) return;

    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT")
    ) {
      return;
    }

    const pageStep = Math.max(180, Math.round(el.clientHeight * 0.8));
    if (e.key === "ArrowDown") {
      e.preventDefault();
      el.scrollTop += 64;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      el.scrollTop -= 64;
    } else if (e.key === "PageDown") {
      e.preventDefault();
      el.scrollTop += pageStep;
    } else if (e.key === "PageUp") {
      e.preventDefault();
      el.scrollTop -= pageStep;
    } else if (e.key === "Home") {
      e.preventDefault();
      el.scrollTop = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      el.scrollTop = el.scrollHeight;
    }
  };

  const handleDialogWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollAreaRef.current;
    if (!el) return;
    // Ensure wheel events anywhere inside the dialog scroll the category list smoothly
    if (!el.contains(e.target as Node)) {
      el.scrollTop += e.deltaY;
    }
    e.stopPropagation();
  };

  return (
    <Dialog open={isPreferencesOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        onKeyDown={handleDialogKeyDown}
        onWheel={handleDialogWheel}
        data-lenis-prevent=""
        className="max-h-[90vh] flex flex-col p-0 overflow-hidden"
      >
        <DialogHeader className="px-6 pt-6 pb-4 hairline-b shrink-0">
          <div className="flex items-center gap-2 pr-6">
            <ShieldCheck
              className="h-5 w-5 text-primary-ink shrink-0"
              aria-hidden="true"
            />
            <DialogTitle>Privacy Preferences</DialogTitle>
          </div>
          <DialogDescription>
            Choose which storage and integration categories you allow on{" "}
            <span className="font-medium text-foreground">onlybimal.com</span>.
            Strictly necessary storage remains enabled so the site and your
            privacy choices work reliably. Read our{" "}
            <Link
              to="/privacy-policy"
              onClick={closePreferences}
              className="text-primary-ink underline hover:no-underline font-medium"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              to="/cookie-policy"
              onClick={closePreferences}
              className="text-primary-ink underline hover:no-underline font-medium"
            >
              Cookie &amp; Storage Policy
            </Link>
            .
          </DialogDescription>
        </DialogHeader>

        <div
          ref={scrollAreaRef}
          tabIndex={0}
          data-lenis-prevent=""
          aria-label="Consent categories"
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-4 space-y-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring"
        >
          {!storageAvailable && (
            <div
              role="status"
              className="hairline-box border-l-2 border-l-[var(--hue-amber)] bg-surface-sunken px-3.5 py-2.5 text-xs text-foreground"
            >
              Browser local storage appears unavailable or blocked. Your choices
              will apply for this visit only and optional integrations remain
              restricted when storage cannot be verified.
            </div>
          )}

          {hasValidConsent && record && (
            <div className="hairline-box bg-surface-sunken px-3.5 py-2 text-xs text-ink-muted">
              Current decision:{" "}
              <span className="font-medium capitalize text-foreground">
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

        <DialogFooter className="px-6 py-4 hairline-t bg-surface-sunken shrink-0 sm:justify-between">
          <button
            type="button"
            onClick={handleRejectOptional}
            className="hud-btn-outline px-4 py-2"
          >
            Reject Optional
          </button>
          <div className="flex flex-col-reverse sm:flex-row gap-2">
            <button
              type="button"
              onClick={() => savePreferences(draft)}
              className="hud-btn-outline px-4 py-2"
            >
              Save Preferences
            </button>
            <button
              type="button"
              onClick={() => acceptAll("preferences")}
              className="hud-btn-primary px-4 py-2"
            >
              Accept All
            </button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
