/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { THEME_STORAGE_KEY } from "@/privacy/config";
import { StoragePolicy } from "@/privacy/StoragePolicy";
import { useConsent } from "@/privacy/useConsent";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getSystemTheme(): Theme {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { initialized, categories, hasConsent } = useConsent();
  const canPersistTheme = initialized && hasConsent("preferences");
  const hasManualOverrideRef = useRef(false);

  const [theme, setThemeState] = useState<Theme>(() => {
    if (canPersistTheme) {
      const storedTheme = StoragePolicy.readItem(THEME_STORAGE_KEY, categories);
      if (storedTheme === "light" || storedTheme === "dark") {
        return storedTheme;
      }
    }
    return getSystemTheme();
  });

  // Apply active theme class to <html> and enforce storage consent rules.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    if (canPersistTheme) {
      if (hasManualOverrideRef.current) {
        StoragePolicy.writeItem(THEME_STORAGE_KEY, theme, categories);
      }
    } else {
      StoragePolicy.removeItem(THEME_STORAGE_KEY);
    }
  }, [theme, canPersistTheme, categories]);

  // Listen for OS theme changes when no consented saved theme or manual in-memory override exists.
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      const storedTheme = canPersistTheme
        ? StoragePolicy.readItem(THEME_STORAGE_KEY, categories)
        : null;
      if (!storedTheme && !hasManualOverrideRef.current) {
        setThemeState(e.matches ? "dark" : "light");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [canPersistTheme, categories]);

  const setTheme = (newTheme: Theme) => {
    hasManualOverrideRef.current = true;
    setThemeState(newTheme);
    if (canPersistTheme) {
      StoragePolicy.writeItem(THEME_STORAGE_KEY, newTheme, categories);
    }
  };

  const toggleTheme = () => {
    hasManualOverrideRef.current = true;
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      if (canPersistTheme) {
        StoragePolicy.writeItem(THEME_STORAGE_KEY, next, categories);
      }
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
