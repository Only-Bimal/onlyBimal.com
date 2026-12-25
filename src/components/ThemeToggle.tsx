import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "relative inline-flex items-center justify-center p-2 text-ink-muted hover:bg-invert hover:text-invert-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors duration-150",
        className,
      )}
    >
      <span className="sr-only">
        {isDark ? "Switch to light theme" : "Switch to dark theme"}
      </span>
      <span className="relative w-4 h-4 flex items-center justify-center">
        <Sun
          className={cn(
            "h-4 w-4 absolute transition-all duration-200",
            isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0",
          )}
          aria-hidden="true"
        />
        <Moon
          className={cn(
            "h-4 w-4 absolute transition-all duration-200",
            isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100",
          )}
          aria-hidden="true"
        />
      </span>
    </button>
  );
};

export default ThemeToggle;
