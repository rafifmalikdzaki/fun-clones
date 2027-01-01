import { useCallback, useEffect, useState } from "react";

/**
 * Theme state and persistence live in their own module so components only
 * consume them. This is the clone's small "persistence layer": storage access
 * is wrapped because private-mode browsers throw on localStorage, and the
 * theme must still apply for the session when storage is unavailable.
 */
export const THEME_KEY = "apodex.theme.v1";

export type Theme = "light" | "dark";

export function readTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // storage unavailable; theme still applies for this session
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }, []);

  return { theme, toggle };
}
