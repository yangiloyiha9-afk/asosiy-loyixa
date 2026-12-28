export function readSessionJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function writeSessionJson(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Xotira cheklangan bo‘lsa, jim o‘tkazamiz
  }
}

export function removeSessionJson(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Xotira cheklangan bo‘lsa, jim o‘tkazamiz
  }
}

export const RELOAD_ROUTE_KEY = "prava_dars_reload_route_v1";

export function saveReloadRoute(href: string): void {
  if (typeof window === "undefined") return;
  try {
    if (!href || !href.startsWith("/")) return;
    window.sessionStorage.setItem(RELOAD_ROUTE_KEY, href);
  } catch {
    // ignore
  }
}

export function consumeReloadRoute(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = window.sessionStorage.getItem(RELOAD_ROUTE_KEY);
    if (!saved) return null;
    window.sessionStorage.removeItem(RELOAD_ROUTE_KEY);
    if (!saved.startsWith("/") || saved.startsWith("//")) return null;
    return saved;
  } catch {
    return null;
  }
}
