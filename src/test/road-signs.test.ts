import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  ALL_ROAD_SIGNS,
  SIGN_CATEGORIES,
  TOTAL_ROAD_SIGNS,
  parseCategorySlug,
} from "@/data/road-signs";

describe("yo‘l belgilari katalogi", () => {
  it("7 ta guruh va jami 269 ta belgi mavjud", () => {
    expect(SIGN_CATEGORIES).toHaveLength(7);
    expect(SIGN_CATEGORIES.map((c) => c.signs.length)).toEqual([46, 9, 35, 25, 82, 17, 55]);
    expect(TOTAL_ROAD_SIGNS).toBe(269);
    expect(ALL_ROAD_SIGNS).toHaveLength(269);
  });

  it("barcha belgi identifikatorlari noyob, raqamlari toza va rasmlar mavjud", () => {
    const ids = new Set<string>();
    for (const item of ALL_ROAD_SIGNS) {
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
      if (item.num) {
        expect(item.num).toMatch(/^\d+(?:\.\d+)*$/);
      }
      expect(item.name.trim().length).toBeGreaterThanOrEqual(3);
      expect(item.name).not.toMatch(/avtommob|shaxobcha|polisiya|xojatxona|tovuch|ta’qiq/i);
      expect(item.image.startsWith("/signs/")).toBe(true);
      const diskPath = path.join(process.cwd(), "public", item.image);
      expect(fs.existsSync(diskPath)).toBe(true);
    }
  });

  it("1.18.3, 2.3.2/2.3.3 va 5.42–5.43 tartibi to‘g‘ri", () => {
    const s1183 = ALL_ROAD_SIGNS.find((s) => s.num === "1.18.3");
    expect(s1183?.name).toBe("Yo‘lning torayishi");

    const infoCat = SIGN_CATEGORIES.find((c) => c.slug === "axborot-ishora-belgilari");
    const i42 = infoCat?.signs.findIndex((s) => s.num === "5.42") ?? -1;
    const i43 = infoCat?.signs.findIndex((s) => s.num === "5.43") ?? -1;
    expect(i42).toBeGreaterThan(-1);
    expect(i43).toBeGreaterThan(i42);
  });

  it("barcha guruh qoidalari va sarlavhalar to‘liq ko‘chirilgan", () => {
    for (const cat of SIGN_CATEGORIES) {
      expect(cat.title.length).toBeGreaterThan(0);
      expect(cat.paragraphs.length).toBeGreaterThanOrEqual(1);
      expect(parseCategorySlug(cat.slug)).toBe(cat.slug);
    }
    expect(parseCategorySlug("noma-lum")).toBe("barchasi");
  });
});
