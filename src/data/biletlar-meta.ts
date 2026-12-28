export interface TicketQuestion {
  id: string;
  num: number;
  text: string;
  image?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface TicketData {
  ticket: number;
  count: number;
  questions: TicketQuestion[];
}

export interface TicketMeta {
  ticket: number;
  count: number;
  isNew: boolean;
}

export interface TicketAttemptDetails {
  answered?: number;
  wrongCount?: number;
  wrongQuestionIds?: string[];
}

export interface TicketProgressEntry {
  bestScore: number;
  lastScore: number;
  total: number;
  passed: boolean;
  attempts: number;
  updatedAt: number;
  answered?: number;
  wrongCount?: number;
  wrongQuestionIds?: string[];
}

export type TicketProgressMap = Record<number, TicketProgressEntry>;

export const TOTAL_TICKETS = 64;
export const TOTAL_TICKET_QUESTIONS = 1279;
export const EXAM_DURATION_SECONDS = 25 * 60;
export const PASS_THRESHOLD_PCT = 90;

export const TICKETS_META: TicketMeta[] = Array.from({ length: TOTAL_TICKETS }, (_, idx) => {
  const ticket = idx + 1;
  return {
    ticket,
    count: ticket === 64 ? 19 : 20,
    isNew: ticket >= 60,
  };
});

export function isValidTicketNumber(n: number): boolean {
  return Number.isInteger(n) && n >= 1 && n <= TOTAL_TICKETS;
}

export function isTicketPassed(score: number, total: number): boolean {
  if (total <= 0) return false;
  return Math.round((score / total) * 100) >= PASS_THRESHOLD_PCT;
}

export function formatTimer(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export async function fetchTicket(ticketNum: number): Promise<TicketData> {
  if (!isValidTicketNumber(ticketNum)) {
    throw new Error("Noto‘g‘ri bilet raqami");
  }
  const res = await fetch(`/biletlar/${ticketNum}.json`);
  if (!res.ok) {
    throw new Error(`Bilet yuklanmadi (${res.status})`);
  }
  const data = (await res.json()) as TicketData;
  return data;
}

const STORAGE_KEY = "prava_dars_biletlar_progress_v1";

function writeTicketProgress(next: TicketProgressMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Xotira to‘la yoki cheklangan bo‘lsa, joriy holatni xotirada qoldiramiz
  }
}

export function loadTicketProgress(): TicketProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return parsed as TicketProgressMap;
  } catch {
    return {};
  }
}

export function saveTicketResult(
  ticket: number,
  score: number,
  total: number,
  details?: TicketAttemptDetails,
): TicketProgressMap {
  const current = loadTicketProgress();
  const prev = current[ticket];
  const passed = isTicketPassed(score, total);
  const cleanWrongIds = details?.wrongQuestionIds
    ? [...new Set(details.wrongQuestionIds)]
    : prev?.wrongQuestionIds;
  const computedWrongCount =
    details?.wrongCount !== undefined
      ? details.wrongCount
      : cleanWrongIds !== undefined
        ? cleanWrongIds.length
        : Math.max(0, total - score);

  const nextEntry: TicketProgressEntry = {
    bestScore: prev ? Math.max(prev.bestScore, score) : score,
    lastScore: score,
    total,
    passed: prev ? prev.passed || passed : passed,
    attempts: prev ? prev.attempts + 1 : 1,
    updatedAt: Date.now(),
    answered: details?.answered ?? total,
    wrongCount: computedWrongCount,
    ...(cleanWrongIds !== undefined ? { wrongQuestionIds: cleanWrongIds } : {}),
  };
  const next: TicketProgressMap = { ...current, [ticket]: nextEntry };
  writeTicketProgress(next);
  return next;
}

export function updateTicketWrongIds(
  ticket: number,
  wrongQuestionIds: string[],
): TicketProgressMap {
  const current = loadTicketProgress();
  const prev = current[ticket];
  if (!prev) return current;
  const cleanWrongIds = [...new Set(wrongQuestionIds)];
  const nextEntry: TicketProgressEntry = {
    ...prev,
    wrongCount: cleanWrongIds.length,
    wrongQuestionIds: cleanWrongIds,
    updatedAt: Date.now(),
  };
  const next: TicketProgressMap = { ...current, [ticket]: nextEntry };
  writeTicketProgress(next);
  return next;
}

const REAL_EXAM_USED_KEY = "prava_dars_real_exam_used_v1";

export function loadRealExamUsedTickets(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(REAL_EXAM_USED_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((n): n is number => typeof n === "number" && isValidTicketNumber(n)))];
  } catch {
    return [];
  }
}

export function saveRealExamUsedTickets(used: number[]): void {
  if (typeof window === "undefined") return;
  try {
    const clean = [...new Set(used.filter((n) => isValidTicketNumber(n)))];
    window.localStorage.setItem(REAL_EXAM_USED_KEY, JSON.stringify(clean));
  } catch {
    // Xotira cheklangan bo‘lsa, jim o‘tkazamiz
  }
}

export function resetRealExamHistory(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(REAL_EXAM_USED_KEY);
  } catch {
    // Xotira cheklangan bo‘lsa, jim o‘tkazamiz
  }
}

export function pickNextRealExamTicket(
  used: number[],
  excludeTicket?: number,
  rng: () => number = Math.random,
): { ticket: number; nextUsed: number[]; cycleReset: boolean } {
  const usedSet = new Set(used.filter((n) => isValidTicketNumber(n)));
  const candidates = TICKETS_META.map((m) => m.ticket).filter(
    (t) => !usedSet.has(t) && t !== excludeTicket,
  );

  if (candidates.length > 0) {
    const picked = candidates[Math.floor(rng() * candidates.length)] ?? candidates[0]!;
    return {
      ticket: picked,
      nextUsed: [...usedSet, picked],
      cycleReset: false,
    };
  }

  // Barcha 64 ta bilet ishlab bo‘linganda davrni yangilaymiz, lekin oxirgi biletni darhol takrorlamaymiz
  const freshPool = TICKETS_META.map((m) => m.ticket).filter((t) => t !== excludeTicket);
  const picked = freshPool[Math.floor(rng() * freshPool.length)] ?? 1;
  return {
    ticket: picked,
    nextUsed: [picked],
    cycleReset: true,
  };
}

