import React from "react";
import { Switch } from "@/components/ui/switch";
import type { ConsentCategoryConfig } from "@/privacy/types";

interface ConsentCategoryProps {
  category: ConsentCategoryConfig;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export const ConsentCategory: React.FC<ConsentCategoryProps> = ({
  category,
  checked,
  onCheckedChange,
}) => {
  const switchId = `consent-category-${category.id}`;
  const descriptionId = `${switchId}-description`;

  return (
    <div className="hairline-box bg-surface-sunken/70 p-4 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor={switchId}
              className="text-base font-semibold text-ink-strong cursor-pointer"
            >
              {category.name}
            </label>
            {category.required ? (
              <span className="hud-tag border-primary/50 text-primary-ink">
                Always Active
              </span>
            ) : (
              <span className="hud-tag">Optional</span>
            )}
          </div>
          <p
            id={descriptionId}
            className="text-sm text-ink-muted leading-relaxed"
          >
            {category.description}
          </p>
        </div>

        <div className="pt-0.5 shrink-0">
          <Switch
            id={switchId}
            checked={category.required ? true : checked}
            disabled={category.required}
            onCheckedChange={onCheckedChange}
            aria-describedby={descriptionId}
            aria-label={
              category.required
                ? `${category.name} (always active)`
                : `Toggle ${category.name} consent`
            }
          />
        </div>
      </div>

      <div className="mt-3 space-y-1.5 hairline-t pt-3 text-xs text-ink-muted">
        <p>
          <span className="font-semibold text-foreground">Purpose:</span>{" "}
          {category.purpose}
        </p>
        {category.associatedServices.length > 0 && (
          <div>
            <span className="font-semibold text-foreground">
              Associated services:
            </span>{" "}
            <span>{category.associatedServices.join("; ")}</span>
          </div>
        )}
      </div>
    </div>
  );
};
