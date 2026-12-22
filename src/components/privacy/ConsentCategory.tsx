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
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/50 p-4 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor={switchId}
              className="text-base font-semibold text-brand-navy dark:text-slate-100 cursor-pointer"
            >
              {category.name}
            </label>
            {category.required ? (
              <span className="inline-flex items-center rounded-full bg-brand-blue/10 dark:bg-blue-500/20 px-2.5 py-0.5 text-xs font-medium text-brand-blue dark:text-blue-300">
                Always Active
              </span>
            ) : (
              <span className="inline-flex items-center rounded-full bg-slate-200 dark:bg-slate-700 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                Optional
              </span>
            )}
          </div>
          <p
            id={descriptionId}
            className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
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

      <div className="mt-3 space-y-1.5 border-t border-slate-200/80 dark:border-slate-700/80 pt-3 text-xs text-slate-600 dark:text-slate-400">
        <p>
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            Purpose:
          </span>{" "}
          {category.purpose}
        </p>
        {category.associatedServices.length > 0 && (
          <div>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Associated services:
            </span>{" "}
            <span>{category.associatedServices.join("; ")}</span>
          </div>
        )}
      </div>
    </div>
  );
};
