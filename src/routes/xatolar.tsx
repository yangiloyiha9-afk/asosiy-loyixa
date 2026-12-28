import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronRight,
  Play,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { PassConfettiBurst, ScoreRing } from "@/components/motion-ui";
import { CatalogSignImage, SIGN_TONE_BG, SignShapeIcon } from "@/components/sign-shape-icon";
import { PageTitle, SignImage } from "@/components/study-ui";
import { QuestionImage, ZoomImageDialog } from "@/components/ticket-exam";
import { ALL_ROAD_SIGNS } from "@/data/road-signs";
import {
  clearAllMistakes,
  recordQuizMistake,
  recordTicketMistake,
  recordTrainerMistake,
  removeMistake,
  useMistakes,
  type MistakeItem,
  type MistakeSource,
} from "@/lib/mistakes";
import { readSessionJson, removeSessionJson, writeSessionJson } from "@/lib/session-state";
import { buildTrainerQuestion, getUniqueTrainerPool, normalizeSignName, type TrainerSign } from "@/lib/trainer";
import { cn } from "@/lib/utils";

const XATOLAR_SESSION_KEY = "prava_dars_xatolar_session_v1";
const AUTO_ADVANCE_DELAY_MS = 500;

type SavedMistakesSession = {
  session: SessionEntry[];
  idx: number;
  pickedIdx: number | null;
  results: SessionResult[];
  endedEarly: boolean;
};

type FilterKey = "barchasi" | MistakeSource;

type SessionEntry = {
  item: MistakeItem;
  options: Array<{ label: string; badge: string; isCorrect: boolean }>;
  prompt: string;
  image?: string | undefined;
  wide?: boolean | undefined;
  note?: string | undefined;
  sourceLabel: string;
  trainerSign?: TrainerSign | undefined;
};

type SessionResult = {
  entry: SessionEntry;
  correct: boolean;
  pickedLabel: string;
};

export const Route = createFileRoute("/xatolar")({
  head: () => ({
    meta: [
      { title: "Xatolar — xatolar ustida ishlash | Prava Dars" },
      {
        name: "description",
        content:
          "Biletlar, Real imtihon, Trenajor va Test bo‘limlarida qilgan barcha xatolaringiz bir joyda. To‘g‘ri ishlaganingizda ro‘yxatdan chiqariladi.",
      },
      { property: "og:title", content: "Xatolar — xatolar ustida ishlash | Prava Dars" },
      {
        property: "og:description",
        content:
          "Barcha testlardagi xatolaringizni qayta ishlang va mustahkamlang.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MistakesPage,
});

function sourceBadgeLabel(item: MistakeItem): string {
  switch (item.source) {
    case "bilet":
      return `${item.ticketNum}-bilet · ${item.question.num}-savol`;
    case "real-imtihon":
      return `Real imtihon · ${item.ticketNum}-bilet · ${item.question.num}-savol`;
    case "trenajor":
      return `Trenajor${item.signNum ? ` · ${item.signNum}` : ""}`;
    case "test":
      return `Test · ${item.question.eyebrow}`;
  }
}

function buildSessionEntry(item: MistakeItem, trainerPool: TrainerSign[]): SessionEntry {
  if (item.source === "bilet" || item.source === "real-imtihon") {
    return {
      item,
      sourceLabel: sourceBadgeLabel(item),
      prompt: item.question.text,
      image: item.question.image,
      note: item.question.explanation || undefined,
      options: item.question.options.map((opt, idx) => ({
        label: opt,
        badge: `F${idx + 1}`,
        isCorrect: idx === item.question.answerIndex,
      })),
    };
  }

  if (item.source === "trenajor") {
    const found = ALL_ROAD_SIGNS.find((s) => s.id === item.signId);
    if (found) {
      const built = buildTrainerQuestion(found, trainerPool);
      return {
        item,
        sourceLabel: sourceBadgeLabel(item),
        prompt: "Bu belgi nima deb ataladi?",
        image: found.image,
        note: `${found.num ? `${found.num} · ` : ""}${found.category.title}. ${found.category.summary}`,
        trainerSign: found,
        options: built.options.map((opt, idx) => ({
          label: opt.name,
          badge: String(idx + 1),
          isCorrect: normalizeSignName(opt.name) === normalizeSignName(found.name),
        })),
      };
    }

    // Zaxira: agar belgi topilmasa
    const fallbackOthers = trainerPool
      .filter((s) => normalizeSignName(s.name) !== normalizeSignName(item.signName))
      .slice(0, 3)
      .map((s) => s.name);
    const mixed = [item.signName, ...fallbackOthers].sort(() => Math.random() - 0.5);
    return {
      item,
      sourceLabel: sourceBadgeLabel(item),
      prompt: "Bu belgi nima deb ataladi?",
      image: item.image,
      note: `${item.signNum ? `${item.signNum} · ` : ""}${item.categoryTitle}. ${item.categorySummary}`,
      options: mixed.map((name, idx) => ({
        label: name,
        badge: String(idx + 1),
        isCorrect: normalizeSignName(name) === normalizeSignName(item.signName),
      })),
    };
  }

  if (item.source === "test") {
    return {
      item,
      sourceLabel: sourceBadgeLabel(item),
      prompt: item.question.prompt,
      image: item.question.image,
      wide: item.question.wide,
      note: item.question.note,
      options: item.question.options.map((opt, idx) => ({
        label: opt,
        badge: String(idx + 1),
        isCorrect: opt === item.question.answer,
      })),
    };
  }

  return {
    item,
    sourceLabel: sourceBadgeLabel(item),
    prompt: item.question.text,
    image: item.question.image,
    note: item.question.explanation || undefined,
    options: item.question.options.map((opt, idx) => ({
      label: opt,
      badge: `F${idx + 1}`,
      isCorrect: idx === item.question.answerIndex,
    })),
  };
}

function MistakesPage() {
  const { items, count } = useMistakes();
  const [filter, setFilter] = useState<FilterKey>("barchasi");
  const [session, setSession] = useState<SessionEntry[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [results, setResults] = useState<SessionResult[]>([]);
  const [endedEarly, setEndedEarly] = useState(false);
  const [autoAdvancing, setAutoAdvancing] = useState(false);
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const hydratedRef = useRef(false);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  const clearAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setAutoAdvancing(false);
  }, []);

  useEffect(() => clearAutoAdvance, [clearAutoAdvance]);

  useEffect(() => {
    const saved = readSessionJson<SavedMistakesSession>(XATOLAR_SESSION_KEY);
    if (saved && Array.isArray(saved.session) && saved.session.length > 0) {
      setSession(saved.session);
      setIdx(Math.max(0, Math.min(saved.idx ?? 0, saved.session.length)));
      setPickedIdx(typeof saved.pickedIdx === "number" ? saved.pickedIdx : null);
      setResults(Array.isArray(saved.results) ? saved.results : []);
      setEndedEarly(Boolean(saved.endedEarly));
    }
    hydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    if (!session) {
      removeSessionJson(XATOLAR_SESSION_KEY);
      return;
    }
    writeSessionJson(XATOLAR_SESSION_KEY, {
      session,
      idx,
      pickedIdx,
      results,
      endedEarly,
    } satisfies SavedMistakesSession);
  }, [endedEarly, idx, pickedIdx, results, session]);

  const countsBySource = useMemo(() => {
    let bilet = 0;
    let real = 0;
    let trenajor = 0;
    let test = 0;
    for (const m of items) {
      if (m.source === "bilet") bilet++;
      else if (m.source === "real-imtihon") real++;
      else if (m.source === "trenajor") trenajor++;
      else if (m.source === "test") test++;
    }
    return { bilet, real, trenajor, test };
  }, [items]);

  const filtered = useMemo(() => {
    if (filter === "barchasi") return items;
    return items.filter((m) => m.source === filter);
  }, [filter, items]);

  const startSession = useCallback(
    (list: MistakeItem[]) => {
      clearAutoAdvance();
      if (list.length === 0) return;
      const trainerPool = getUniqueTrainerPool("barchasi");
      setSession(list.map((m) => buildSessionEntry(m, trainerPool)));
      setIdx(0);
      setPickedIdx(null);
      setResults([]);
      setEndedEarly(false);
      window.scrollTo({ top: 0 });
    },
    [clearAutoAdvance],
  );

  const exitToOverview = () => {
    clearAutoAdvance();
    removeSessionJson(XATOLAR_SESSION_KEY);
    setSession(null);
    setIdx(0);
    setPickedIdx(null);
    setResults([]);
    setEndedEarly(false);
  };

  const finishEarly = () => {
    clearAutoAdvance();
    if (results.length === 0) {
      exitToOverview();
      return;
    }
    setEndedEarly(true);
  };

  const current = session ? session[idx] : undefined;
  const finished = session !== null && (endedEarly || idx >= session.length);

  const handlePick = useCallback(
    (optionIndex: number) => {
      if (!current || pickedIdx !== null) return;
      const pickedOpt = current.options[optionIndex];
      if (!pickedOpt) return;

      clearAutoAdvance();
      setPickedIdx(optionIndex);
      setResults((prev) => [
        ...prev,
        { entry: current, correct: pickedOpt.isCorrect, pickedLabel: pickedOpt.label },
      ]);

      if (pickedOpt.isCorrect) {
        // Faqat Xatolar bo‘limida to‘g‘ri ishlansa ro‘yxatdan chiqariladi!
        removeMistake(current.item.key);
        setAutoAdvancing(true);
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          autoAdvanceTimerRef.current = null;
          setAutoAdvancing(false);
          setPickedIdx(null);
          setIdx((prev) => prev + 1);
        }, AUTO_ADVANCE_DELAY_MS);
      } else {
        // Xato qilsa ro‘yxatda qoladi va xato soni yangilanadi
        if (current.item.source === "bilet" || current.item.source === "real-imtihon") {
          recordTicketMistake(
            current.item.source,
            current.item.ticketNum,
            current.item.question,
            pickedOpt.label,
          );
        } else if (current.item.source === "trenajor" && current.trainerSign) {
          recordTrainerMistake(current.trainerSign, pickedOpt.label);
        } else if (current.item.source === "test") {
          recordQuizMistake(current.item.question, pickedOpt.label);
        }
      }
    },
    [clearAutoAdvance, current, pickedIdx],
  );

  const handleNext = useCallback(() => {
    if (pickedIdx === null) return;
    clearAutoAdvance();
    setPickedIdx(null);
    setIdx((prev) => prev + 1);
  }, [clearAutoAdvance, pickedIdx]);

  useEffect(() => {
    if (pickedIdx !== null) {
      nextBtnRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [pickedIdx]);

  useEffect(() => {
    if (!session || finished || !current || zoomSrc !== null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

      if (/^[1-6]$/.test(e.key) && pickedIdx === null) {
        const optIdx = Number(e.key) - 1;
        if (optIdx < current.options.length) {
          e.preventDefault();
          handlePick(optIdx);
        }
      } else if (e.key === "Enter" && pickedIdx !== null && !target?.closest("button, a")) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, finished, handleNext, handlePick, pickedIdx, session, zoomSrc]);

  // 1) Natija ekrani
  if (session && finished) {
    const cleared = results.filter((r) => r.correct);
    const stillWrong = results.filter((r) => !r.correct);
    const pct = results.length > 0 ? Math.round((cleared.length / results.length) * 100) : 0;

    return (
      <div className="animate-page-enter mx-auto max-w-2xl space-y-5">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="hero-road-surface relative overflow-hidden bg-primary px-6 pt-8 pb-9 text-center text-primary-foreground">
            <PassConfettiBurst active={pct >= 80} />
            <p className="relative z-10 font-display text-sm font-semibold text-primary-foreground/75">
              Xatolar ustida ishlash natijasi
            </p>
            <div className="relative z-10 mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
              <ScoreRing percent={pct} passed={pct >= 80} />
              <div className="text-center sm:text-left">
                <p className="font-display leading-none font-extrabold tabular-nums">
                  <span className="text-6xl text-signal sm:text-7xl">{cleared.length}</span>
                  <span className="text-3xl text-primary-foreground/55 sm:text-4xl">
                    /{results.length}
                  </span>
                </p>
                <p className="mt-3 max-w-xs text-sm font-semibold text-primary-foreground/90">
                  {cleared.length > 0
                    ? `${cleared.length} ta xato to‘g‘ri ishlandi va ro‘yxatdan chiqarildi!`
                    : "Xatolar ro‘yxatda saqlanib qoldi — qayta urinib ko‘ring."}
                </p>
                <p className="mt-1 text-xs text-primary-foreground/70 tabular-nums">
                  Hozir qolgan xatolar: {count} ta
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-2.5 p-4 sm:p-5">
            {stillWrong.length > 0 ? (
              <button
                type="button"
                onClick={() => startSession(stillWrong.map((r) => r.entry.item))}
                className="surface-interactive flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-signal text-sm font-extrabold text-signal-foreground sm:text-base"
              >
                <RotateCcw className="size-4.5" aria-hidden="true" />
                Qolgan xatolarni qayta ishlash ({stillWrong.length})
              </button>
            ) : null}

            <button
              type="button"
              onClick={exitToOverview}
              className={cn(
                "surface-interactive flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-sm font-bold",
                stillWrong.length > 0
                  ? "border border-border bg-background text-foreground hover:border-primary"
                  : "bg-signal text-signal-foreground",
              )}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Xatolar ro‘yxatiga qaytish
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2) Faol mashq ekrani
  if (session && current) {
    const answered = pickedIdx !== null;
    const pickedOpt = pickedIdx !== null ? current.options[pickedIdx] : undefined;
    const rightOpt = current.options.find((o) => o.isCorrect);

    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={exitToOverview}
            className="inline-flex h-10 items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Chiqish
          </button>

          <span className="font-display text-sm font-extrabold text-muted-foreground tabular-nums">
            {idx + 1} / {session.length}
          </span>

          <button
            type="button"
            onClick={finishEarly}
            className="inline-flex h-9 items-center rounded-xl border border-border bg-card px-3 text-xs font-bold text-foreground transition-colors hover:border-primary"
          >
            Yakunlash
          </button>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300"
            style={{ width: `${((idx + (answered ? 1 : 0)) / session.length) * 100}%` }}
          />
        </div>

        <div
          key={current.item.key}
          className="animate-question-in space-y-4 rounded-3xl border border-border bg-card p-4 shadow-xs sm:p-6"
        >
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {current.sourceLabel}
          </p>

          {current.image ? (
            current.item.source === "trenajor" ? (
              <button
                type="button"
                onClick={() => setZoomSrc(current.image ?? null)}
                className="mx-auto flex size-40 items-center justify-center rounded-2xl border border-border bg-tile p-3 shadow-sm sm:size-48"
              >
                <img
                  src={current.image}
                  alt="Yo‘l belgisi"
                  className="h-full w-full object-contain"
                />
              </button>
            ) : current.item.source === "test" ? (
              <SignImage
                src={current.image}
                alt="Savoldagi rasm"
                eager
                {...(current.wide ? { wide: true } : {})}
                className={current.wide ? "mx-auto w-full max-w-sm" : "mx-auto size-36"}
              />
            ) : (
              <QuestionImage
                src={current.image}
                alt="Savol rasmi"
                onZoom={() => setZoomSrc(current.image ?? null)}
              />
            )
          ) : null}

          <h2 className="font-display text-lg leading-snug font-extrabold text-foreground sm:text-xl">
            {current.prompt}
          </h2>

          <div className="grid gap-2.5" role="group" aria-label="Javob variantlari">
            {current.options.map((opt, optIdx) => {
              const isPicked = pickedIdx === optIdx;
              const isRight = opt.isCorrect;

              return (
                <button
                  key={`${current.item.key}-${optIdx}`}
                  type="button"
                  disabled={answered}
                  onClick={() => handlePick(optIdx)}
                  className={cn(
                    "group relative flex min-h-13 w-full items-center gap-3 overflow-hidden rounded-2xl border p-2.5 pr-4 text-left text-sm leading-snug font-semibold transition-[border-color,background-color,transform,box-shadow] duration-150 sm:text-[15px]",
                    !answered &&
                      "border-border bg-background text-foreground hover:-translate-y-0.5 hover:border-primary hover:bg-signal/15 hover:shadow-xs active:translate-y-0 active:scale-[0.99]",
                    answered && isRight && "border-success bg-success text-white",
                    answered && isRight && isPicked && "animate-answer-pop shadow-sm",
                    answered &&
                      isPicked &&
                      !isRight &&
                      "animate-answer-shake border-destructive bg-destructive text-destructive-foreground",
                    answered &&
                      !isRight &&
                      !isPicked &&
                      "border-border bg-secondary/50 text-muted-foreground opacity-75",
                  )}
                >
                  <span
                    className={cn(
                      "relative z-10 grid h-9 min-w-9 shrink-0 place-items-center rounded-xl px-1.5 font-display text-xs font-extrabold tabular-nums transition-transform duration-150",
                      !answered && "group-hover:scale-105",
                      answered && (isRight || isPicked)
                        ? "bg-white/20 text-white"
                        : "bg-primary text-primary-foreground",
                    )}
                    aria-hidden="true"
                  >
                    {answered && isRight ? (
                      <Check className="size-4 stroke-[3]" />
                    ) : answered && isPicked ? (
                      <X className="size-4 stroke-[3]" />
                    ) : (
                      opt.badge
                    )}
                  </span>
                  <span className="relative z-10 min-w-0 flex-1">{opt.label}</span>
                  {autoAdvancing && isRight && isPicked ? (
                    <span
                      aria-hidden="true"
                      className="animate-auto-advance absolute inset-x-0 bottom-0 h-1 bg-white/55"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          {answered ? (
            <div className="animate-page-enter space-y-3 pt-1">
              <p
                className={cn(
                  "text-sm font-bold",
                  pickedOpt?.isCorrect ? "text-success" : "text-destructive",
                )}
              >
                {pickedOpt?.isCorrect
                  ? "To‘g‘ri! Bu savol Xatolar ro‘yxatidan chiqarildi."
                  : `Noto‘g‘ri. To‘g‘ri javob: ${rightOpt?.label ?? ""}. Savol Xatolar ro‘yxatida qoladi.`}
              </p>

              {current.note ? (
                <div className="rounded-2xl bg-signal/25 p-3.5 text-sm leading-relaxed text-foreground">
                  <strong className="font-bold">Izoh:</strong> {current.note}
                </div>
              ) : null}

              <button
                ref={nextBtnRef}
                type="button"
                onClick={handleNext}
                className="surface-interactive flex h-13 w-full scroll-mb-28 items-center justify-center gap-1.5 rounded-2xl bg-primary text-base font-extrabold text-primary-foreground lg:scroll-mb-6"
              >
                {idx + 1 < session.length ? "Keyingi" : "Natijani ko‘rish"}
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>

        <ZoomImageDialog src={zoomSrc} onClose={() => setZoomSrc(null)} />
      </div>
    );
  }

  // 3) Asosiy Xatolar ro‘yxati
  const filterTabs: Array<{ key: FilterKey; label: string; count: number }> = [
    { key: "barchasi", label: "Barchasi", count },
    { key: "bilet", label: "Biletlar", count: countsBySource.bilet },
    { key: "real-imtihon", label: "Real imtihon", count: countsBySource.real },
    { key: "trenajor", label: "Trenajor", count: countsBySource.trenajor },
    { key: "test", label: "Test", count: countsBySource.test },
  ];

  return (
    <div className="space-y-6">
      <PageTitle
        title="Xatolar"
        sub={
          count > 0
            ? `Jami ${count} ta xato to‘plangan · to‘g‘ri ishlaganingizda ro‘yxatdan chiqariladi`
            : "Biletlar, Real imtihon, Trenajor va Test bo‘limlaridagi xatolar shu yerda yig‘iladi"
        }
      />

      {count === 0 ? (
        <section className="rounded-3xl border border-border bg-card p-8 text-center">
          <CheckCircle2 className="mx-auto size-12 text-success" aria-hidden="true" />
          <h2 className="mt-3 font-display text-xl font-extrabold text-foreground">
            Hozircha xato yo‘q!
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-muted-foreground">
            Biletlar, Real imtihon, Trenajor yoki Testda noto‘g‘ri javob bersangiz, o‘sha savollar
            avtomatik shu yerda yig‘iladi. To‘g‘ri ishlab tugatsangiz ro‘yxatdan o‘chiriladi.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Link
              to="/biletlar"
              search={{}}
              className="surface-interactive inline-flex h-11 items-center justify-center rounded-2xl bg-signal px-5 text-sm font-extrabold text-signal-foreground"
            >
              Biletlar
            </Link>
            <Link
              to="/real-imtihon"
              className="surface-interactive inline-flex h-11 items-center justify-center rounded-2xl bg-primary px-5 text-sm font-extrabold text-primary-foreground"
            >
              Real imtihon
            </Link>
            <Link
              to="/trenajor"
              search={{}}
              className="inline-flex h-11 items-center justify-center rounded-2xl border border-border bg-background px-5 text-sm font-bold text-foreground hover:border-primary"
            >
              Trenajor
            </Link>
          </div>
        </section>
      ) : (
        <>
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-card p-5 sm:p-6">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Xatolar ustida ishlash
              </p>
              <p className="font-display text-2xl font-extrabold tabular-nums">
                {filtered.length} ta savol tayyor
              </p>
            </div>
            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
              <button
                type="button"
                disabled={filtered.length === 0}
                onClick={() => startSession(filtered)}
                className="surface-interactive inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-signal px-5 text-sm font-extrabold whitespace-nowrap text-signal-foreground disabled:opacity-40 sm:flex-none"
              >
                <Play className="size-4 fill-current" aria-hidden="true" />
                Xatolarni ishlash ({filtered.length})
              </button>
              <button
                type="button"
                onClick={() => clearAllMistakes()}
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl border border-border bg-background px-4 text-sm font-bold text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                title="Barcha xatolarni tozalash"
              >
                <Trash2 className="size-4" aria-hidden="true" />
                Tozalash
              </button>
            </div>
          </section>

          <div
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            role="tablist"
            aria-label="Xatolarni saralash"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={cn(
                    "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground",
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "text-xs tabular-nums",
                      active ? "text-primary-foreground/75" : "text-muted-foreground",
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-border bg-card p-8 text-center">
              <p className="font-display text-base font-extrabold text-foreground">
                Bu bo‘limda xato yo‘q
              </p>
              <button
                type="button"
                onClick={() => setFilter("barchasi")}
                className="mt-3 inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground"
              >
                Barcha xatolarni ko‘rish
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {filtered.map((item) => {
                const rightText =
                  item.source === "test"
                    ? item.question.answer
                    : item.source === "trenajor"
                      ? item.signName
                      : item.question.options[item.question.answerIndex];
                const promptText =
                  item.source === "test"
                    ? item.question.prompt
                    : item.source === "trenajor"
                      ? "Bu belgi nima deb ataladi?"
                      : item.question.text;
                const noteText =
                  item.source === "test"
                    ? item.question.note
                    : item.source === "trenajor"
                      ? item.categorySummary
                      : item.question.explanation;

                return (
                  <li
                    key={item.key}
                    className="space-y-3 rounded-2xl border border-border bg-card p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                      {(item.source === "bilet" || item.source === "real-imtihon") &&
                      item.question.image ? (
                        <QuestionImage
                          src={item.question.image}
                          alt="Savol rasmi"
                          onZoom={() => setZoomSrc(item.question.image ?? null)}
                          className="shrink-0 sm:w-40"
                        />
                      ) : item.source === "trenajor" ? (
                        <div className="flex shrink-0 items-center justify-center">
                          <CatalogSignImage
                            src={item.image}
                            alt={item.signName}
                            num={item.signNum}
                            shape={item.categoryShape}
                            className="size-20 p-1.5"
                          />
                        </div>
                      ) : item.source === "test" && item.question.image ? (
                        <SignImage
                          src={item.question.image}
                          alt=""
                          className="size-20 shrink-0"
                        />
                      ) : null}

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-muted-foreground">
                            {sourceBadgeLabel(item)}
                            {item.wrongCount > 1 ? ` · ${item.wrongCount} marta xato` : ""}
                          </span>
                          <button
                            type="button"
                            onClick={() => startSession([item])}
                            className="inline-flex h-8 items-center gap-1 rounded-full bg-primary px-3.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
                          >
                            Ishlash <ChevronRight className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="text-sm leading-snug font-bold text-foreground">
                          {promptText}
                        </p>

                        {item.lastWrongText ? (
                          <p className="text-xs leading-snug text-destructive line-through opacity-90">
                            Siz tanlagan: {item.lastWrongText}
                          </p>
                        ) : null}

                        {rightText ? (
                          <p className="text-xs leading-snug font-bold text-success">
                            To‘g‘ri javob: {rightText}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {noteText ? (
                      <div className="flex items-start gap-2.5 rounded-xl bg-signal/25 p-3 text-xs leading-relaxed text-foreground">
                        {item.source === "trenajor" ? (
                          <span
                            className={cn(
                              "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md",
                              SIGN_TONE_BG[item.categoryTone],
                            )}
                          >
                            <SignShapeIcon shape={item.categoryShape} className="size-4" />
                          </span>
                        ) : null}
                        <p className="min-w-0">
                          <strong className="font-bold">Izoh:</strong> {noteText}
                        </p>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}

      <ZoomImageDialog src={zoomSrc} onClose={() => setZoomSrc(null)} />
    </div>
  );
}
