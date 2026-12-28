import { useCallback, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "prava_dars_theme_v1";
const THEME_EVENT = "prava-theme-change";

export function readStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(mode: ThemeMode): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", mode === "dark" ? "#111622" : "#1f2433");
  }
}

export function setTheme(mode: ThemeMode): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Xotira cheklangan bo‘lsa, faqat joriy oynada qo‘llaymiz
    }
    applyTheme(mode);
    window.dispatchEvent(new Event(THEME_EVENT));
  }
}

export function useTheme(): { theme: ThemeMode; toggleTheme: () => void; setTheme: (m: ThemeMode) => void } {
  const [theme, setLocal] = useState<ThemeMode>("light");

  useEffect(() => {
    const sync = () => {
      const next = readStoredTheme();
      applyTheme(next);
      setLocal(next);
    };
    sync();
    window.addEventListener(THEME_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(THEME_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = document.documentElement.classList.contains("dark") ? "light" : "dark";
    setTheme(next);
  }, []);

  return { theme, toggleTheme, setTheme };
}
