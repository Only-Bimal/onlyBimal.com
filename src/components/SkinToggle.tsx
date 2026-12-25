import React from "react";
import { DraftingCompass, LayoutTemplate } from "lucide-react";
import { useSkin } from "@/hooks/useSkin";
import { cn } from "@/lib/utils";

interface SkinToggleProps {
  className?: string;
  showLabel?: boolean;
}

export const SkinToggle: React.FC<SkinToggleProps> = ({
  className = "",
  showLabel = false,
}) => {
  const { skin, toggleSkin } = useSkin();
  const isBlueprint = skin === "blueprint";
  const label = isBlueprint
    ? "Switch to Classic skin"
    : "Switch to Blueprint skin";

  return (
    <button
      type="button"
      onClick={toggleSkin}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 p-2 text-ink-muted hover:bg-invert hover:text-invert-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors duration-150",
        className,
      )}
    >
      {isBlueprint ? (
        <LayoutTemplate className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <DraftingCompass className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      {showLabel ? (
        <span className="hud-label">{isBlueprint ? "Blueprint" : "Classic"}</span>
      ) : (
        <span className="sr-only">{label}</span>
      )}
    </button>
  );
};

export default SkinToggle;
