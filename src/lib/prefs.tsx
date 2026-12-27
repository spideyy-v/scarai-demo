"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ScarTheme = "frost" | "carbon" | "dusk";
export type TextScale = 100 | 112.5 | 125 | 140;

export interface Prefs {
  theme: ScarTheme;
  textScale: TextScale;
  reduceMotion: boolean;
  highContrast: boolean;
  underlineLinks: boolean;
  readableSpacing: boolean;
  customCursor: boolean;
  consentDecided: boolean;
  consentPreferences: boolean;
}

export const DEFAULT_PREFS: Prefs = {
  theme: "frost",
  textScale: 100,
  reduceMotion: false,
  highContrast: false,
  underlineLinks: false,
  readableSpacing: false,
  customCursor: true,
  consentDecided: false,
  consentPreferences: false,
};

const STORAGE_KEY = "scar-prefs-v1";
const CONSENT_KEY = "scar-consent-v1";

/** Tiny event bus so any component can open a global overlay. */
export type OverlayId = "privacy" | "terms" | "cookies";
export const OVERLAY_EVENT = "scar:overlay";
export function openOverlay(id: OverlayId) {
  window.dispatchEvent(new CustomEvent(OVERLAY_EVENT, { detail: id }));
}

interface PrefsContextValue {
  prefs: Prefs;
  setTheme: (theme: ScarTheme) => void;
  updatePrefs: (patch: Partial<Prefs>) => void;
  resetPrefs: () => void;
}

const PrefsContext = createContext<PrefsContextValue | null>(null);

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const consent = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "{}") as Partial<Prefs>;
      const next: Prefs = {
        ...DEFAULT_PREFS,
        consentDecided: Boolean(consent.consentDecided),
        consentPreferences: Boolean(consent.consentPreferences),
      };
      const raw = next.consentPreferences ? localStorage.getItem(STORAGE_KEY) : null;
      if (raw) {
        const { consentDecided: _d, consentPreferences: _p, ...saved } = JSON.parse(raw) as Partial<Prefs>;
        Object.assign(next, saved);
        if (!["frost", "carbon", "dusk"].includes(next.theme)) next.theme = "frost";
      }
      setPrefs(next);
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = prefs.theme;
    root.dataset.reduceMotion = prefs.reduceMotion ? "true" : "false";
    root.dataset.contrast = prefs.highContrast ? "high" : "normal";
    root.dataset.underline = prefs.underlineLinks ? "true" : "false";
    root.dataset.spacing = prefs.readableSpacing ? "true" : "false";
    root.style.fontSize = `${prefs.textScale}%`;

    if (hydrated) {
      try {
        const { consentDecided, consentPreferences, ...rest } = prefs;
        localStorage.setItem(CONSENT_KEY, JSON.stringify({ consentDecided, consentPreferences }));
        if (consentPreferences) localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
        else localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
  }, [prefs, hydrated]);

  const setTheme = (theme: ScarTheme) => setPrefs((p) => ({ ...p, theme }));
  const updatePrefs = (patch: Partial<Prefs>) => setPrefs((p) => ({ ...p, ...patch }));
  const resetPrefs = () =>
    setPrefs((p) => ({ ...DEFAULT_PREFS, consentDecided: p.consentDecided, consentPreferences: p.consentPreferences }));

  return (
    <PrefsContext.Provider value={{ prefs, setTheme, updatePrefs, resetPrefs }}>
      {children}
    </PrefsContext.Provider>
  );
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used within PrefsProvider");
  return ctx;
}
