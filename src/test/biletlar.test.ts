import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  EXAM_DURATION_SECONDS,
  PASS_THRESHOLD_PCT,
  TICKETS_META,
  TOTAL_TICKET_QUESTIONS,
  TOTAL_TICKETS,
  formatTimer,
  isTicketPassed,
  pickNextRealExamTicket,
  saveTicketResult,
  updateTicketWrongIds,
  type TicketData,
} from "@/data/biletlar-meta";

const TICKETS_DIR = path.resolve(process.cwd(), "public/biletlar");

describe("biletlar dataset", () => {
  it("contains all 64 ticket files with exact question counts totaling 1279", () => {
    expect(TOTAL_TICKETS).toBe(64);
    expect(TICKETS_META).toHaveLength(64);

    let total = 0;
    for (let num = 1; num <= 64; num++) {
      const filePath = path.join(TICKETS_DIR, `${num}.json`);
      expect(fs.existsSync(filePath)).toBe(true);

      const data = JSON.parse(fs.readFileSync(filePath, "utf8")) as TicketData;
      const expectedCount = num === 64 ? 19 : 20;

      expect(data.ticket).toBe(num);
      expect(data.count).toBe(expectedCount);
      expect(data.questions).toHaveLength(expectedCount);
      total += data.questions.length;
    }

    expect(total).toBe(TOTAL_TICKET_QUESTIONS);
    expect(total).toBe(1279);
  });

  it("has valid options, answerIndex, clean text, and /q-img/ image paths for every question", () => {
    const answerBuckets = new Set<number>();

    for (let num = 1; num <= 64; num++) {
      const data = JSON.parse(
        fs.readFileSync(path.join(TICKETS_DIR, `${num}.json`), "utf8"),
      ) as TicketData;

      for (const q of data.questions) {
        expect(q.text.trim().length).toBeGreaterThan(3);
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.options.length).toBeLessThanOrEqual(6);
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(q.options.length);
        answerBuckets.add(q.answerIndex);

        const uniqueOpts = new Set(q.options.map((o) => o.trim()));
        expect(uniqueOpts.size).toBe(q.options.length);

        const allTexts = [q.text, q.explanation, ...q.options];
        for (const t of allTexts) {
          expect(t).not.toContain("<<");
          expect(t).not.toContain(">>");
          expect(t).not.toContain("$L");
          expect(/[\u0400-\u04FF]/.test(t)).toBe(false);
          expect(/[\u3164\u200B\uFEFF]/.test(t)).toBe(false);
          expect(/["“”<>ıº]/.test(t)).toBe(false);
          expect(/^\s*\$/.test(t)).toBe(false);
          expect((t.match(/«/g) || []).length).toBe((t.match(/»/g) || []).length);
          expect((t.match(/\(/g) || []).length).toBe((t.match(/\)/g) || []).length);
        }

        if (q.image !== undefined) {
          expect(q.image.startsWith("/q-img/")).toBe(true);
        }
      }
    }

    expect(answerBuckets.size).toBeGreaterThanOrEqual(4);
  });

  it("marks tickets 60-64 as new and handles pass threshold & timer formatting", () => {
    expect(TICKETS_META.filter((m) => m.isNew).map((m) => m.ticket)).toEqual([
      60, 61, 62, 63, 64,
    ]);
    expect(PASS_THRESHOLD_PCT).toBe(90);
    expect(isTicketPassed(18, 20)).toBe(true);
    expect(isTicketPassed(17, 20)).toBe(false);
    expect(isTicketPassed(17, 19)).toBe(false);
    expect(isTicketPassed(18, 19)).toBe(true);
    expect(formatTimer(EXAM_DURATION_SECONDS)).toBe("25:00");
    expect(formatTimer(65)).toBe("01:05");
    expect(formatTimer(-5)).toBe("00:00");
  });

  it("picks all 64 tickets without repetition in Real imtihon before starting a new cycle", () => {
    let used: number[] = [];
    let last: number | undefined;
    const seen = new Set<number>();

    for (let i = 0; i < 64; i++) {
      const res = pickNextRealExamTicket(used, last, () => 0.37);
      expect(res.cycleReset).toBe(false);
      expect(seen.has(res.ticket)).toBe(false);
      seen.add(res.ticket);
      used = res.nextUsed;
      last = res.ticket;
    }

    expect(seen.size).toBe(64);
    const nextCycle = pickNextRealExamTicket(used, last, () => 0.5);
    expect(nextCycle.cycleReset).toBe(true);
    expect(nextCycle.ticket).not.toBe(last);
    expect(nextCycle.nextUsed).toEqual([nextCycle.ticket]);
  });

  it("saves per-ticket mistakes, attempt counts, and clears resolved mistakes", () => {
    window.localStorage.clear();
    const afterFirst = saveTicketResult(3, 17, 20, {
      answered: 20,
      wrongCount: 3,
      wrongQuestionIds: ["q-1", "q-5", "q-9"],
    });
    expect(afterFirst[3]?.attempts).toBe(1);
    expect(afterFirst[3]?.bestScore).toBe(17);
    expect(afterFirst[3]?.lastScore).toBe(17);
    expect(afterFirst[3]?.wrongCount).toBe(3);
    expect(afterFirst[3]?.wrongQuestionIds).toEqual(["q-1", "q-5", "q-9"]);
    expect(afterFirst[3]?.passed).toBe(false);

    const afterRetry = updateTicketWrongIds(3, ["q-9"]);
    expect(afterRetry[3]?.attempts).toBe(1);
    expect(afterRetry[3]?.bestScore).toBe(17);
    expect(afterRetry[3]?.wrongCount).toBe(1);
    expect(afterRetry[3]?.wrongQuestionIds).toEqual(["q-9"]);

    const afterAllFixed = updateTicketWrongIds(3, []);
    expect(afterAllFixed[3]?.wrongCount).toBe(0);
    expect(afterAllFixed[3]?.wrongQuestionIds).toEqual([]);
  });
});
