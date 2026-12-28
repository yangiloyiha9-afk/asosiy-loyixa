import {
  ALL_ROAD_SIGNS,
  SIGN_CATEGORIES,
  type CatalogSign,
  type SignCategory,
  type SignCategorySlug,
} from "@/data/road-signs";
import { shuffle } from "@/lib/quiz";

export type TrainerSign = CatalogSign & { category: SignCategory };

export type TrainerQuestion = {
  sign: TrainerSign;
  options: TrainerSign[];
};

export function normalizeSignName(text: string): string {
  return text
    .replace(/^\s*\d+(?:\.\d+)*\.?\s*/, "")
    .replace(/[’‘`ʻʼ']/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.\s]+$/, "")
    .trim()
    .toLowerCase();
}

export function getSourceSigns(slug: SignCategorySlug | "barchasi" = "barchasi"): TrainerSign[] {
  if (slug === "barchasi") return ALL_ROAD_SIGNS;
  const cat = SIGN_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return ALL_ROAD_SIGNS;
  return cat.signs.map((sign) => ({ ...sign, category: cat }));
}

// Bir xil nomli belgilar (masalan 1.4.1–1.4.6) bitta savol sifatida olinadi.
export function getUniqueTrainerPool(
  slug: SignCategorySlug | "barchasi" = "barchasi",
  rnd: () => number = Math.random,
): TrainerSign[] {
  const source = getSourceSigns(slug);
  const seen = new Set<string>();
  const unique: TrainerSign[] = [];
  for (const sign of shuffle(source, rnd)) {
    const key = normalizeSignName(sign.name);
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(sign);
    }
  }
  return unique;
}

export function countUniqueTrainerSigns(slug: SignCategorySlug | "barchasi" = "barchasi"): number {
  const source = getSourceSigns(slug);
  return new Set(source.map((s) => normalizeSignName(s.name))).size;
}

export function buildTrainerQuestion(
  target: TrainerSign,
  distractorPool: TrainerSign[],
  rnd: () => number = Math.random,
): TrainerQuestion {
  const targetKey = normalizeSignName(target.name);
  const used = new Set<string>([targetKey]);
  const wrongs: TrainerSign[] = [];

  const sameCat = shuffle(
    distractorPool.filter((s) => s.category.slug === target.category.slug),
    rnd,
  );
  const fallback = shuffle(distractorPool, rnd);

  for (const candidate of [...sameCat, ...fallback]) {
    if (wrongs.length === 3) break;
    const key = normalizeSignName(candidate.name);
    if (!used.has(key)) {
      used.add(key);
      wrongs.push(candidate);
    }
  }

  return {
    sign: target,
    options: shuffle([target, ...wrongs], rnd),
  };
}

export function buildTrainerSession(
  slug: SignCategorySlug | "barchasi",
  count: number,
  rnd: () => number = Math.random,
): TrainerQuestion[] {
  const uniquePool = getUniqueTrainerPool(slug, rnd);
  const allUnique = slug === "barchasi" ? uniquePool : getUniqueTrainerPool("barchasi", rnd);
  const safeCount = Math.max(1, Math.min(count, uniquePool.length));
  return uniquePool.slice(0, safeCount).map((sign) => buildTrainerQuestion(sign, allUnique, rnd));
}

export function buildRetrySession(
  missedSigns: TrainerSign[],
  rnd: () => number = Math.random,
): TrainerQuestion[] {
  const allUnique = getUniqueTrainerPool("barchasi", rnd);
  return shuffle(missedSigns, rnd).map((sign) => buildTrainerQuestion(sign, allUnique, rnd));
}

export function isCorrectTrainerAnswer(question: TrainerQuestion, optionId: string): boolean {
  const picked = question.options.find((o) => o.id === optionId);
  if (!picked) return false;
  return normalizeSignName(picked.name) === normalizeSignName(question.sign.name);
}
