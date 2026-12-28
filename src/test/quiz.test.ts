import { describe, expect, it } from "vitest";

import { ALL_SIGNS, FIGURES, KEYWORD_SIGNS, LINES } from "@/data/content";
import { ITEMS, buildQuestion, itemsFor, makeSession } from "@/lib/quiz";

describe("test savollari", () => {
  it("har bir savolda to‘g‘ri javob aynan bir marta va variantlar takrorlanmaydi", () => {
    for (let round = 0; round < 5; round++) {
      for (const item of ITEMS) {
        const q = buildQuestion(item);
        expect(q.options.filter((o) => o === item.answer)).toHaveLength(1);
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.options.length).toBeLessThanOrEqual(4);
      }
    }
  });

  it("barcha PDFlardagi ma’lumot savolga aylangan", () => {
    expect(ALL_SIGNS).toHaveLength(48);
    expect(itemsFor("belgi")).toHaveLength(48);
    expect(KEYWORD_SIGNS).toHaveLength(11);
    expect(itemsFor("kalit")).toHaveLength(11 + LINES.length);
    expect(itemsFor("raqam")).toHaveLength(FIGURES.reduce((n, s) => n + s.rows.length, 0));
  });

  it("kalit so‘zlar videodagidek: 1-tik chiziq — TIK, qolganlari — BOSHQA", () => {
    expect(LINES.map((l) => l.keyword)).toEqual(["TIK", "BOSHQA", "BOSHQA", "BOSHQA", "BOSHQA"]);
    const kw = Object.fromEntries(KEYWORD_SIGNS.map((x) => [x.num, x.keyword]));
    expect(kw["3.11"]).toBe("haqiqiy vazn");
    expect(kw["3.2"]).toBe("korxona");
    expect(kw["3.13"]).toBe("aylanib o‘tish");
    expect(kw["3.18.2"]).toBe("vaqtinchalik belgi");
  });

  it("test so‘ralgan sondagi takrorlanmas savollardan iborat", () => {
    const s = makeSession(itemsFor("aralash"), 20);
    expect(s).toHaveLength(20);
    expect(new Set(s.map((q) => q.id)).size).toBe(20);
  });
});
