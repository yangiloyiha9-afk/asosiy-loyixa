import { describe, expect, it } from "vitest";

import { getUzbekistanMonth, getUzbekistanSeason, resolveSeason } from "@/lib/season";

describe("Uzbekistan calendar season detection (Asia/Tashkent)", () => {
  it("maps every calendar month to the correct season", () => {
    expect(getUzbekistanSeason(new Date("2026-12-28T05:00:00Z"))).toBe("winter");
    expect(getUzbekistanSeason(new Date("2026-01-15T05:00:00Z"))).toBe("winter");
    expect(getUzbekistanSeason(new Date("2026-02-20T05:00:00Z"))).toBe("winter");

    expect(getUzbekistanSeason(new Date("2026-03-01T05:00:00Z"))).toBe("spring");
    expect(getUzbekistanSeason(new Date("2026-04-15T05:00:00Z"))).toBe("spring");
    expect(getUzbekistanSeason(new Date("2026-05-31T05:00:00Z"))).toBe("spring");

    expect(getUzbekistanSeason(new Date("2026-06-01T05:00:00Z"))).toBe("summer");
    expect(getUzbekistanSeason(new Date("2026-07-15T05:00:00Z"))).toBe("summer");
    expect(getUzbekistanSeason(new Date("2026-08-31T05:00:00Z"))).toBe("summer");

    expect(getUzbekistanSeason(new Date("2026-09-01T05:00:00Z"))).toBe("autumn");
    expect(getUzbekistanSeason(new Date("2026-10-15T05:00:00Z"))).toBe("autumn");
    expect(getUzbekistanSeason(new Date("2026-11-30T05:00:00Z"))).toBe("autumn");
  });

  it("handles Asia/Tashkent UTC+5 boundary rollover at 19:00 UTC", () => {
    // 2026-02-28 20:00 UTC is already 2026-03-01 01:00 in Tashkent (spring).
    const marchInTashkent = new Date("2026-02-28T20:00:00Z");
    expect(getUzbekistanMonth(marchInTashkent)).toBe(3);
    expect(getUzbekistanSeason(marchInTashkent)).toBe("spring");

    // 2026-11-30 20:00 UTC is already 2026-12-01 01:00 in Tashkent (winter).
    const decemberInTashkent = new Date("2026-11-30T20:00:00Z");
    expect(getUzbekistanMonth(decemberInTashkent)).toBe(12);
    expect(getUzbekistanSeason(decemberInTashkent)).toBe("winter");
  });

  it("respects auto, manual override, and off preferences", () => {
    const dec = new Date("2026-12-28T05:00:00Z");
    expect(resolveSeason("auto", dec)).toBe("winter");
    expect(resolveSeason("spring", dec)).toBe("spring");
    expect(resolveSeason("summer", dec)).toBe("summer");
    expect(resolveSeason("autumn", dec)).toBe("autumn");
    expect(resolveSeason("off", dec)).toBeNull();
  });
});
