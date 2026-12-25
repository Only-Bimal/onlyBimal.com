import React from "react";
import { useConsent } from "@/privacy/useConsent";
import { cn } from "@/lib/utils";

interface PrivacySettingsButtonProps {
  className?: string;
  label?: string;
}

export const PrivacySettingsButton: React.FC<PrivacySettingsButtonProps> = ({
  className,
  label = "Privacy Settings",
}) => {
  const { openPreferences } = useConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className={cn(
        "text-sm text-ink-muted hover:text-ink-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring px-1 transition-colors",
        className,
      )}
    >
      {label}
    </button>
  );
};
