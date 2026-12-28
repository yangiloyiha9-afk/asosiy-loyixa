import { useEffect, useState } from "react";

import type { TicketQuestion } from "@/data/biletlar-meta";
import type { CatalogSign, SignCategory, SignCategorySlug } from "@/data/road-signs";

export type MistakeSource = "bilet" | "real-imtihon" | "trenajor" | "test";

export interface TicketMistake {
  key: string;
  source: "bilet" | "real-imtihon";
  ticketNum: number;
  question: TicketQuestion;
  lastWrongText?: string | undefined;
  wrongCount: number;
  updatedAt: number;
}

export interface TrainerMistake {
  key: string;
  source: "trenajor";
  signId: string;
  signNum: string;
  signName: string;
  image: string;
  categorySlug: SignCategorySlug;
  categoryTitle: string;
  categorySummary: string;
  categoryShape: SignCategory["shape"];
  categoryTone: SignCategory["tone"];
  lastWrongText?: string | undefined;
  wrongCount: number;
  updatedAt: number;
}

export interface QuizMistake {
  key: string;
  source: "test";
  question: {
    id: string;
    eyebrow: string;
    prompt: string;
    image?: string | undefined;
    wide?: boolean | undefined;
    options: string[];
    answer: string;
    note?: string | undefined;
  };
  lastWrongText?: string | undefined;
  wrongCount: number;
  updatedAt: number;
}

export type MistakeItem = TicketMistake | TrainerMistake | QuizMistake;

export const MISTAKES_STORAGE_KEY = "prava_dars_mistakes_v1";
const CHANGE_EVENT = "prava-mistakes-change";

function emitChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

export function loadMistakes(): MistakeItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MISTAKES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is MistakeItem =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as MistakeItem).key === "string" &&
        typeof (item as MistakeItem).source === "string",
    );
  } catch {
    return [];
  }
}

function saveMistakes(items: MistakeItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const sorted = [...items].sort((a, b) => b.updatedAt - a.updatedAt);
    window.localStorage.setItem(MISTAKES_STORAGE_KEY, JSON.stringify(sorted));
  } catch {
    // Xotira cheklangan bo‘lsa, jim o‘tkazamiz
  }
  emitChange();
}

function upsertMistake(item: MistakeItem): MistakeItem[] {
  const current = loadMistakes();
  const existing = current.find((m) => m.key === item.key);
  const nextItem: MistakeItem = existing
    ? { ...item, wrongCount: existing.wrongCount + 1, updatedAt: Date.now() }
    : { ...item, wrongCount: 1, updatedAt: Date.now() };
  const next = [nextItem, ...current.filter((m) => m.key !== item.key)];
  saveMistakes(next);
  return next;
}

export function recordTicketMistake(
  source: "bilet" | "real-imtihon",
  ticketNum: number,
  question: TicketQuestion,
  pickedText?: string,
): void {
  upsertMistake({
    key: `ticket:${question.id}`,
    source,
    ticketNum,
    question,
    lastWrongText: pickedText,
    wrongCount: 1,
    updatedAt: Date.now(),
  });
}

export function recordTrainerMistake(
  sign: CatalogSign & { category: SignCategory },
  pickedText?: string,
): void {
  upsertMistake({
    key: `trenajor:${sign.id}`,
    source: "trenajor",
    signId: sign.id,
    signNum: sign.num,
    signName: sign.name,
    image: sign.image,
    categorySlug: sign.category.slug,
    categoryTitle: sign.category.title,
    categorySummary: sign.category.summary,
    categoryShape: sign.category.shape,
    categoryTone: sign.category.tone,
    lastWrongText: pickedText,
    wrongCount: 1,
    updatedAt: Date.now(),
  });
}

export function recordQuizMistake(question: QuizMistake["question"], pickedText?: string): void {
  upsertMistake({
    key: `test:${question.id}`,
    source: "test",
    question: {
      id: question.id,
      eyebrow: question.eyebrow,
      prompt: question.prompt,
      image: question.image,
      wide: question.wide,
      options: question.options,
      answer: question.answer,
      note: question.note,
    },
    lastWrongText: pickedText,
    wrongCount: 1,
    updatedAt: Date.now(),
  });
}

export function removeMistake(key: string): MistakeItem[] {
  const next = loadMistakes().filter((m) => m.key !== key);
  saveMistakes(next);
  return next;
}

export function clearAllMistakes(): void {
  saveMistakes([]);
}

export function useMistakes(): { items: MistakeItem[]; count: number } {
  const [items, setItems] = useState<MistakeItem[]>([]);

  useEffect(() => {
    const sync = () => setItems(loadMistakes());
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { items, count: items.length };
}
