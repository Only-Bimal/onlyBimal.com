/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { SKIN_STORAGE_KEY } from "@/privacy/config";
import { StoragePolicy } from "@/privacy/StoragePolicy";
import { useConsent } from "@/privacy/useConsent";

export type Skin = "blueprint" | "classic";

interface SkinContextType {
  skin: Skin;
  setSkin: (skin: Skin) => void;
  toggleSkin: () => void;
}

const SkinContext = createContext<SkinContextType | undefined>(undefined);

export const SkinProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { initialized, categories, hasConsent } = useConsent();
  const canPersistSkin = initialized && hasConsent("preferences");
  const hasManualOverrideRef = useRef(false);

  const [skin, setSkinState] = useState<Skin>(() => {
    if (canPersistSkin) {
      const storedSkin = StoragePolicy.readItem(SKIN_STORAGE_KEY, categories);
      if (storedSkin === "blueprint" || storedSkin === "classic") {
        return storedSkin;
      }
    }
    return "blueprint";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-skin", skin);

    if (canPersistSkin) {
      if (hasManualOverrideRef.current) {
        StoragePolicy.writeItem(SKIN_STORAGE_KEY, skin, categories);
      }
    } else {
      StoragePolicy.removeItem(SKIN_STORAGE_KEY);
    }
  }, [skin, canPersistSkin, categories]);

  const setSkin = (newSkin: Skin) => {
    hasManualOverrideRef.current = true;
    setSkinState(newSkin);
    if (canPersistSkin) {
      StoragePolicy.writeItem(SKIN_STORAGE_KEY, newSkin, categories);
    }
  };

  const toggleSkin = () => {
    hasManualOverrideRef.current = true;
    setSkinState((prev) => {
      const next: Skin = prev === "blueprint" ? "classic" : "blueprint";
      if (canPersistSkin) {
        StoragePolicy.writeItem(SKIN_STORAGE_KEY, next, categories);
      }
      return next;
    });
  };

  return (
    <SkinContext.Provider value={{ skin, setSkin, toggleSkin }}>
      {children}
    </SkinContext.Provider>
  );
};

export const useSkin = (): SkinContextType => {
  const context = useContext(SkinContext);
  if (!context) {
    throw new Error("useSkin must be used within a SkinProvider");
  }
  return context;
};
