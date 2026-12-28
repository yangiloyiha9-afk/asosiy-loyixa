import { ALL_SIGNS, CATS, FIGURES, KEYWORD_SIGNS, LINES, img } from "@/data/content";

export type Topic = "belgi" | "kalit" | "raqam";
export type TopicChoice = Topic | "aralash";

export const TOPICS: { id: TopicChoice; label: string; hint: string }[] = [
  { id: "aralash", label: "Aralash", hint: "Hammasidan" },
  { id: "belgi", label: "Belgi nomlari", hint: "Rasmga qarab nomini toping" },
  { id: "kalit", label: "Kalit so‘zlar", hint: "Belgi va tik chiziqlar" },
  { id: "raqam", label: "Raqamlar", hint: "Tezlik, masofa, o‘lchamlar" },
];

export function parseTopic(v: unknown): TopicChoice {
  return v === "belgi" || v === "kalit" || v === "raqam" ? v : "aralash";
}

export type Item = {
  id: string;
  topic: Topic;
  image?: string;
  wide?: boolean;
  eyebrow: string;
  prompt: string;
  answer: string;
  pool: string[];
  note?: string;
};

export type Question = Item & { options: string[] };

function uniq(list: string[]): string[] {
  return [...new Set(list)];
}

function buildItems(): Item[] {
  const items: Item[] = [];
  const allNames = uniq(ALL_SIGNS.map((x) => x.name));
  for (const sign of ALL_SIGNS) {
    const same = uniq(ALL_SIGNS.filter((x) => x.cat === sign.cat).map((x) => x.name)).filter((n) => n !== sign.name);
    items.push({
      id: `belgi-${sign.num}`,
      topic: "belgi",
      image: img(sign.img),
      eyebrow: "Belgi nomi",
      prompt: "Bu belgi nima deb ataladi?",
      answer: sign.name,
      pool: same.length >= 3 ? same : allNames,
      note: `${sign.num} · ${CATS[sign.cat].label}. ${sign.desc}`,
    });
  }
  const keywords = uniq(KEYWORD_SIGNS.flatMap((x) => (x.keyword ? [x.keyword] : [])));
  for (const sign of KEYWORD_SIGNS) {
    if (!sign.keyword) continue;
    items.push({
      id: `kalit-${sign.num}`,
      topic: "kalit",
      image: img(sign.img),
      eyebrow: "Kalit so‘z",
      prompt: "Bu belgining kalit so‘zi qaysi?",
      answer: sign.keyword,
      pool: keywords,
      note: `${sign.num} — ${sign.name}.${sign.keywordNote ? " " + sign.keywordNote : ""}`,
    });
  }
  LINES.forEach((line, i) => {
    items.push({
      id: `tik-${i + 1}`,
      topic: "kalit",
      image: img(line.img),
      wide: true,
      eyebrow: "Tik chiziqlar",
      prompt: `«${line.question}» — kalit so‘zi qaysi?`,
      answer: line.keyword,
      pool: ["TIK", "BOSHQA"],
      note: "1-savol (chiziq tik holatda turibdi) → TIK. Qolgan barcha savollar → BOSHQA.",
    });
  });
  FIGURES.forEach((sec, si) => {
    const values = uniq([...sec.rows.map((r) => r.value), ...(sec.extra ?? [])]);
    sec.rows.forEach((row, ri) => {
      items.push({
        id: `raqam-${si}-${ri}`,
        topic: "raqam",
        eyebrow: sec.title,
        prompt: row.label,
        answer: row.value,
        pool: row.opts ?? values,
        ...(row.note || sec.sub ? { note: [sec.sub, row.note].filter(Boolean).join(". ") } : {}),
      });
    });
  });
  return items;
}

export const ITEMS: Item[] = buildItems();

export function itemsFor(topic: TopicChoice): Item[] {
  return topic === "aralash" ? ITEMS : ITEMS.filter((x) => x.topic === topic);
}

export function shuffle<T>(list: readonly T[], rnd: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const x = a[i] as T;
    a[i] = a[j] as T;
    a[j] = x;
  }
  return a;
}

// Har bir savolda to‘g‘ri javob aynan bir marta va ko‘pi bilan 4 ta turli variant bo‘ladi.
export function buildQuestion(item: Item, rnd: () => number = Math.random): Question {
  const wrong = shuffle(
    uniq(item.pool).filter((x) => x !== item.answer),
    rnd,
  ).slice(0, 3);
  return { ...item, options: shuffle([item.answer, ...wrong], rnd) };
}

export function makeSession(items: Item[], count: number, rnd: () => number = Math.random): Question[] {
  return shuffle(items, rnd)
    .slice(0, count)
    .map((x) => buildQuestion(x, rnd));
}
