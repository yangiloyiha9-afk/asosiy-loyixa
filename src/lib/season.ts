import { useCallback, useEffect, useState } from "react";

export type SeasonId = "winter" | "spring" | "summer" | "autumn";
export type SeasonPreference = "auto" | SeasonId | "off";

export const SEASON_STORAGE_KEY = "prava_dars_season_v1";
const SEASON_EVENT = "prava-season-change";

export interface SeasonMeta {
  id: SeasonId;
  label: string;
  monthsLabel: string;
  atmosphereLabel: string;
  accentClass: string;
  dotColor: string;
}

export const SEASON_ORDER: readonly SeasonId[] = ["winter", "spring", "summer", "autumn"];

export const SEASON_META: Record<SeasonId, SeasonMeta> = {
  winter: {
    id: "winter",
    label: "Qish",
    monthsLabel: "Dek – Fev",
    atmosphereLabel: "Qor yog‘ishi",
    accentClass: "text-sky-600 dark:text-sky-300",
    dotColor: "#38bdf8",
  },
  spring: {
    id: "spring",
    label: "Bahor",
    monthsLabel: "Mar – May",
    atmosphereLabel: "Gul yaproqlari",
    accentClass: "text-emerald-600 dark:text-emerald-300",
    dotColor: "#f472b6",
  },
  summer: {
    id: "summer",
    label: "Yoz",
    monthsLabel: "Iyun – Avg",
    atmosphereLabel: "Quyosh nurlari",
    accentClass: "text-amber-600 dark:text-amber-300",
    dotColor: "#f59e0b",
  },
  autumn: {
    id: "autumn",
    label: "Kuz",
    monthsLabel: "Sen – Noy",
    atmosphereLabel: "Oltin barglar",
    accentClass: "text-orange-600 dark:text-orange-300",
    dotColor: "#ea580c",
  },
};

/**
 * Returns the 1–12 calendar month in Uzbekistan timezone (Asia/Tashkent, UTC+5).
 */
export function getUzbekistanMonth(date: Date = new Date()): number {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Tashkent",
      month: "numeric",
    }).formatToParts(date);
    const monthPart = parts.find((p) => p.type === "month")?.value;
    const parsed = monthPart ? Number.parseInt(monthPart, 10) : Number.NaN;
    if (parsed >= 1 && parsed <= 12) return parsed;
  } catch {
    // Fallback below if Intl timeZone is unavailable
  }
  // Uzbekistan does not observe DST and is permanently UTC+5.
  const tashkentMs = date.getTime() + 5 * 60 * 60 * 1000;
  return new Date(tashkentMs).getUTCMonth() + 1;
}

/**
 * Maps Uzbekistan's calendar month to its meteorological season.
 */
export function getUzbekistanSeason(date: Date = new Date()): SeasonId {
  const month = getUzbekistanMonth(date);
  if (month === 12 || month === 1 || month === 2) return "winter";
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  return "autumn";
}

function isSeasonPreference(value: string | null): value is SeasonPreference {
  return (
    value === "auto" ||
    value === "winter" ||
    value === "spring" ||
    value === "summer" ||
    value === "autumn" ||
    value === "off"
  );
}

export function readStoredSeasonPreference(): SeasonPreference {
  if (typeof window === "undefined") return "auto";
  try {
    const saved = window.localStorage.getItem(SEASON_STORAGE_KEY);
    if (isSeasonPreference(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return "auto";
}

export function resolveSeason(
  preference: SeasonPreference,
  date: Date = new Date(),
): SeasonId | null {
  if (preference === "off") return null;
  if (preference === "auto") return getUzbekistanSeason(date);
  return preference;
}

export function applySeason(preference: SeasonPreference): SeasonId | null {
  const active = resolveSeason(preference);
  if (typeof document !== "undefined") {
    const root = document.documentElement;
    if (active) {
      root.dataset["season"] = active;
    } else {
      delete root.dataset["season"];
    }
  }
  return active;
}

export function setSeasonPreference(preference: SeasonPreference): void {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SEASON_STORAGE_KEY, preference);
    } catch {
      // ignore storage errors
    }
    applySeason(preference);
    window.dispatchEvent(new Event(SEASON_EVENT));
  }
}

export function useSeason(): {
  preference: SeasonPreference;
  detectedSeason: SeasonId;
  activeSeason: SeasonId | null;
  setPreference: (pref: SeasonPreference) => void;
} {
  const [preference, setPrefState] = useState<SeasonPreference>("auto");
  const [detectedSeason, setDetectedSeason] = useState<SeasonId>(() => getUzbekistanSeason());

  useEffect(() => {
    const sync = () => {
      const nextPref = readStoredSeasonPreference();
      const detected = getUzbekistanSeason();
      setDetectedSeason(detected);
      setPrefState(nextPref);
      applySeason(nextPref);
    };
    sync();

    // Check every 30 minutes so midnight season rollover works without refresh.
    const interval = window.setInterval(sync, 30 * 60 * 1000);
    window.addEventListener(SEASON_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener(SEASON_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setPreference = useCallback((pref: SeasonPreference) => {
    setSeasonPreference(pref);
  }, []);

  const activeSeason = preference === "off" ? null : preference === "auto" ? detectedSeason : preference;

  return { preference, detectedSeason, activeSeason, setPreference };
}
