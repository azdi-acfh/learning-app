"use client";

import * as React from "react";

export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "lingopath_theme_v1";
const THEME_EVENT_NAME = "lp-theme-change";

function readStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

function applyDocumentTheme(mode: ThemeMode): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  root.style.colorScheme = mode;
}

function subscribeTheme(listener: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === THEME_STORAGE_KEY) {
      applyDocumentTheme(readStoredTheme());
      listener();
    }
  };

  const onCustom = () => {
    listener();
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT_NAME, onCustom);

  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT_NAME, onCustom);
  };
}

function getServerThemeSnapshot(): ThemeMode {
  return "light";
}

const emptySubscribe = () => () => {};

export function useTheme() {
  const isHydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const theme = React.useSyncExternalStore(
    subscribeTheme,
    readStoredTheme,
    getServerThemeSnapshot
  );

  React.useEffect(() => {
    applyDocumentTheme(theme);
  }, [theme]);

  const setTheme = React.useCallback((next: ThemeMode) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors (private browsing)
      }
      applyDocumentTheme(next);
      window.dispatchEvent(new Event(THEME_EVENT_NAME));
    }
  }, []);

  const toggleTheme = React.useCallback(() => {
    const current = readStoredTheme();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  return {
    theme,
    isHydrated,
    setTheme,
    toggleTheme,
  };
}
