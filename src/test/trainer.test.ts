import { describe, expect, it } from "vitest";

import {
  buildRetrySession,
  buildTrainerSession,
  countUniqueTrainerSigns,
  isCorrectTrainerAnswer,
  normalizeSignName,
} from "@/lib/trainer";

describe("belgilar trenajori", () => {
  it("bir xil nomli belgilar bitta savol deb sanaladi (jami 194 ta noyob)", () => {
    expect(countUniqueTrainerSigns("barchasi")).toBe(194);
    expect(countUniqueTrainerSigns("imtiyozli-belgilari")).toBe(9);
    expect(countUniqueTrainerSigns("servis-belgilari")).toBe(17);
  });

  it("har bir savolda 4 ta takrorlanmas nomli variant va aynan 1 ta to‘g‘ri javob bor", () => {
    const session = buildTrainerSession("barchasi", 25);
    expect(session).toHaveLength(25);
    for (const q of session) {
      expect(q.options).toHaveLength(4);
      const uniqueNames = new Set(q.options.map((o) => normalizeSignName(o.name)));
      expect(uniqueNames.size).toBe(4);
      const rightCount = q.options.filter((o) => isCorrectTrainerAnswer(q, o.id)).length;
      expect(rightCount).toBe(1);
    }
  });

  it("tanlangan guruh va xatolar ustida qayta ishlash to‘g‘ri ishlaydi", () => {
    const imtiyoz = buildTrainerSession("imtiyozli-belgilari", 50);
    expect(imtiyoz).toHaveLength(9);

    const missed = imtiyoz.slice(0, 3).map((q) => q.sign);
    const retry = buildRetrySession(missed);
    expect(retry).toHaveLength(3);
    for (const q of retry) {
      expect(q.options).toHaveLength(4);
      expect(q.options.filter((o) => isCorrectTrainerAnswer(q, o.id))).toHaveLength(1);
    }
  });
});
