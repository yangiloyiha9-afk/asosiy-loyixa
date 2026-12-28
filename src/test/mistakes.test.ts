import { afterEach, describe, expect, it } from "vitest";

import {
  clearAllMistakes,
  loadMistakes,
  recordQuizMistake,
  recordTicketMistake,
  recordTrainerMistake,
  removeMistake,
} from "@/lib/mistakes";
import { ALL_ROAD_SIGNS } from "@/data/road-signs";

describe("unified mistakes store", () => {
  afterEach(() => {
    clearAllMistakes();
  });

  it("collects and deduplicates mistakes from bilet, real-imtihon, trenajor, and test", () => {
    const sampleQuestion = {
      id: "1-1",
      num: 1,
      text: "Test savol?",
      options: ["A", "B"],
      answerIndex: 0,
      explanation: "Izoh",
    };

    recordTicketMistake("bilet", 1, sampleQuestion, "B");
    expect(loadMistakes()).toHaveLength(1);
    expect(loadMistakes()[0]?.wrongCount).toBe(1);
    expect(loadMistakes()[0]?.source).toBe("bilet");

    // Same official question missed in real-imtihon updates count instead of duplicating
    recordTicketMistake("real-imtihon", 1, sampleQuestion, "B");
    expect(loadMistakes()).toHaveLength(1);
    expect(loadMistakes()[0]?.wrongCount).toBe(2);
    expect(loadMistakes()[0]?.source).toBe("real-imtihon");

    const sampleSign = ALL_ROAD_SIGNS[0]!;
    recordTrainerMistake(sampleSign, "Noto‘g‘ri nom");
    recordQuizMistake(
      {
        id: "q-1",
        eyebrow: "Raqam",
        prompt: "Maksimal tezlik?",
        options: ["60", "70"],
        answer: "60",
        note: "Shaharda 60 km/s",
      },
      "70",
    );

    expect(loadMistakes()).toHaveLength(3);
    expect(loadMistakes().map((m) => m.source).sort()).toEqual([
      "real-imtihon",
      "test",
      "trenajor",
    ]);
  });

  it("removes a mistake only when explicitly cleared after answering correctly", () => {
    const sampleQuestion = {
      id: "2-3",
      num: 3,
      text: "Savol 2-3?",
      options: ["Ha", "Yo‘q"],
      answerIndex: 1,
      explanation: "Izoh",
    };
    recordTicketMistake("bilet", 2, sampleQuestion, "Ha");
    expect(loadMistakes()).toHaveLength(1);

    removeMistake("ticket:2-3");
    expect(loadMistakes()).toHaveLength(0);
  });
});
