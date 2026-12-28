import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ImageOff,
  RotateCcw,
  ShieldCheck,
  X,
  ZoomIn,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { PassConfettiBurst, ScoreRing } from "@/components/motion-ui";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  EXAM_DURATION_SECONDS,
  PASS_THRESHOLD_PCT,
  TOTAL_TICKETS,
  fetchTicket,
  formatTimer,
  isTicketPassed,
  type TicketAttemptDetails,
  type TicketData,
  type TicketQuestion,
} from "@/data/biletlar-meta";
import { recordTicketMistake } from "@/lib/mistakes";
import { readSessionJson, removeSessionJson, writeSessionJson } from "@/lib/session-state";
import { cn } from "@/lib/utils";

type SavedExamSession = {
  ticketNum: number;
  idx: number;
  answers: Record<string, number>;
  deadlineAt: number;
  isRetryMode: boolean;
  retryIds: string[];
  finished: boolean;
  savedOnce: boolean;
  finishedSecondsLeft?: number;
  failedByMistakes?: boolean;
};

const REAL_EXAM_MAX_MISTAKES = 3;
const AUTO_ADVANCE_DELAY_MS = 500;

function examSessionKey(variant: "bilet" | "real-imtihon", ticketNum: number, retryMode = false): string {
  return `prava_dars_exam_session_v1:${variant}:${ticketNum}${retryMode ? ":xatolar" : ""}`;
}

export function QuestionImage({
  src,
  alt,
  onZoom,
  className,
}: {
  src: string;
  alt: string;
  onZoom?: (() => void) | undefined;
  className?: string | undefined;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-secondary/60 px-4 py-8 text-center text-muted-foreground",
          className,
        )}
      >
        <ImageOff className="size-7 opacity-70" aria-hidden="true" />
        <p className="text-xs font-medium">Rasm yuklanmadi. Internet aloqasini tekshiring.</p>
      </div>
    );
  }

  const inner = (
    <>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="max-h-72 w-full rounded-xl object-contain sm:max-h-80 lg:max-h-96"
      />
      {onZoom ? (
        <span
          className="absolute right-2.5 bottom-2.5 flex size-8 items-center justify-center rounded-xl bg-background/90 text-foreground shadow-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
          aria-hidden="true"
        >
          <ZoomIn className="size-4" />
        </span>
      ) : null}
    </>
  );

  if (onZoom) {
    return (
      <button
        type="button"
        onClick={onZoom}
        title="Rasmni kattalashtirish"
        className={cn(
          "group relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-tile p-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
          className,
        )}
      >
        {inner}
      </button>
    );
  }

  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-tile p-2",
        className,
      )}
    >
      {inner}
    </div>
  );
}

export function TicketLoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-12 w-full animate-pulse rounded-2xl bg-secondary" />
      <div className="h-10 w-full animate-pulse rounded-xl bg-secondary" />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-64 w-full animate-pulse rounded-3xl bg-secondary" />
        <div className="space-y-2.5">
          <div className="h-16 w-full animate-pulse rounded-2xl bg-secondary" />
          <div className="h-14 w-full animate-pulse rounded-2xl bg-secondary" />
          <div className="h-14 w-full animate-pulse rounded-2xl bg-secondary" />
          <div className="h-14 w-full animate-pulse rounded-2xl bg-secondary" />
        </div>
      </div>
    </div>
  );
}

export function TicketErrorBox({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="mx-auto max-w-md space-y-4 rounded-3xl border border-border bg-card p-6 text-center">
      <p className="font-display text-lg font-extrabold text-foreground">Bilet yuklanmadi</p>
      <p className="text-sm text-muted-foreground">{message}</p>
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onRetry}
          className="surface-interactive inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-5 text-sm font-bold text-primary-foreground"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Qayta urinish
        </button>
        <Link
          to="/biletlar"
          search={{}}
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-2xl border border-border bg-background px-5 text-sm font-bold text-foreground hover:border-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Biletlar ro‘yxati
        </Link>
      </div>
    </div>
  );
}

export function ZoomImageDialog({
  src,
  onClose,
}: {
  src: string | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={src !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[calc(100%-1.5rem)] rounded-3xl p-4 sm:max-w-3xl sm:p-5">
        <DialogHeader>
          <DialogTitle className="font-display text-lg font-extrabold">Savol rasmi</DialogTitle>
        </DialogHeader>
        {src ? (
          <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-tile p-2">
            <img
              src={src}
              alt="Savol rasmi kattalashtirilgan ko‘rinishda"
              referrerPolicy="no-referrer"
              className="max-h-[75dvh] w-full rounded-xl object-contain"
            />
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export function TicketExamView({
  ticketNum,
  onFinishSaved,
  variant = "bilet",
  initialRetryIds,
  onMistakesUpdated,
  onNextRandom,
  onExitReal,
  realProgress,
}: {
  ticketNum: number;
  onFinishSaved: (ticket: number, score: number, total: number, details?: TicketAttemptDetails) => void;
  variant?: "bilet" | "real-imtihon";
  initialRetryIds?: string[] | undefined;
  onMistakesUpdated?: ((ticket: number, wrongIds: string[]) => void) | undefined;
  onNextRandom?: (() => void) | undefined;
  onExitReal?: (() => void) | undefined;
  realProgress?: { used: number; total: number } | undefined;
}) {
  const isReal = variant === "real-imtihon";
  const hasInitialRetry = Array.isArray(initialRetryIds) && initialRetryIds.length > 0;

  const [data, setData] = useState<TicketData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const [questions, setQuestions] = useState<TicketQuestion[]>([]);
  const [isRetryMode, setIsRetryMode] = useState(false);

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [finished, setFinished] = useState(false);
  const [failedByMistakes, setFailedByMistakes] = useState(false);
  const [autoAdvancingId, setAutoAdvancingId] = useState<string | null>(null);
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const deadlineAtRef = useRef<number>(Date.now() + EXAM_DURATION_SECONDS * 1000);
  const savedOnceRef = useRef(false);
  const sessionReadyRef = useRef(false);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const navScrollRef = useRef<HTMLDivElement>(null);

  const clearAutoAdvance = useCallback(() => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setAutoAdvancingId(null);
  }, []);

  useEffect(() => clearAutoAdvance, [clearAutoAdvance]);

  const storageKey = examSessionKey(variant, ticketNum, hasInitialRetry);
  const clearSavedSession = useCallback(() => {
    clearAutoAdvance();
    removeSessionJson(storageKey);
  }, [clearAutoAdvance, storageKey]);

  useEffect(() => {
    let active = true;
    sessionReadyRef.current = false;
    setData(null);
    setError(null);
    fetchTicket(ticketNum)
      .then((res) => {
        if (!active) return;
        setData(res);
        if (hasInitialRetry && initialRetryIds) {
          const retrySet = new Set(initialRetryIds);
          const targetQuestions = res.questions.filter((q) => retrySet.has(q.id));
          if (targetQuestions.length > 0) {
            deadlineAtRef.current = Date.now() + EXAM_DURATION_SECONDS * 1000;
            savedOnceRef.current = false;
            setQuestions(targetQuestions);
            setIsRetryMode(true);
            setIdx(0);
            setAnswers({});
            setSecondsLeft(EXAM_DURATION_SECONDS);
            setFinished(false);
            setFailedByMistakes(false);
            sessionReadyRef.current = true;
            return;
          }
        }
        const saved = readSessionJson<SavedExamSession>(storageKey);
        if (saved && saved.ticketNum === ticketNum && Array.isArray(saved.retryIds)) {
          const restoredQuestions =
            saved.isRetryMode && saved.retryIds.length > 0
              ? saved.retryIds
                  .map((id) => res.questions.find((q) => q.id === id))
                  .filter((q): q is TicketQuestion => q !== undefined)
              : res.questions;
          if (restoredQuestions.length > 0) {
            const safeIdx = Math.max(0, Math.min(saved.idx ?? 0, restoredQuestions.length - 1));
            const safeDeadline =
              typeof saved.deadlineAt === "number" && saved.deadlineAt > 0
                ? saved.deadlineAt
                : Date.now() + EXAM_DURATION_SECONDS * 1000;
            const remaining = saved.finished
              ? Math.max(0, saved.finishedSecondsLeft ?? EXAM_DURATION_SECONDS)
              : Math.max(0, Math.round((safeDeadline - Date.now()) / 1000));

            deadlineAtRef.current = safeDeadline;
            savedOnceRef.current = Boolean(saved.savedOnce);
            setQuestions(restoredQuestions);
            setIsRetryMode(Boolean(saved.isRetryMode && saved.retryIds.length > 0));
            setIdx(safeIdx);
            setAnswers(saved.answers && typeof saved.answers === "object" ? saved.answers : {});
            setSecondsLeft(saved.isRetryMode ? EXAM_DURATION_SECONDS : remaining);
            setFinished(Boolean(saved.finished));
            setFailedByMistakes(Boolean(saved.failedByMistakes));
            sessionReadyRef.current = true;
            return;
          }
        }
        const freshDeadline = Date.now() + EXAM_DURATION_SECONDS * 1000;
        deadlineAtRef.current = freshDeadline;
        savedOnceRef.current = false;
        setQuestions(res.questions);
        setIsRetryMode(false);
        setIdx(0);
        setAnswers({});
        setSecondsLeft(EXAM_DURATION_SECONDS);
        setFinished(false);
        setFailedByMistakes(false);
        sessionReadyRef.current = true;
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Noma’lum xatolik yuz berdi");
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, ticketNum, reloadTick, hasInitialRetry]);

  useEffect(() => {
    if (!data || !sessionReadyRef.current) return;
    const payload: SavedExamSession = {
      ticketNum,
      idx,
      answers,
      deadlineAt: deadlineAtRef.current,
      isRetryMode,
      retryIds: isRetryMode ? questions.map((q) => q.id) : [],
      finished,
      savedOnce: savedOnceRef.current,
      ...(finished ? { finishedSecondsLeft: secondsLeft } : {}),
      ...(failedByMistakes ? { failedByMistakes: true } : {}),
    };
    writeSessionJson(storageKey, payload);
  }, [answers, data, failedByMistakes, finished, idx, isRetryMode, questions, secondsLeft, storageKey, ticketNum]);

  const total = questions.length;
  const current = questions[idx];

  const score = useMemo(() => {
    let ok = 0;
    for (const q of questions) {
      if (answers[q.id] === q.answerIndex) ok++;
    }
    return ok;
  }, [questions, answers]);

  const wrongCount = useMemo(() => {
    let wrong = 0;
    for (const q of questions) {
      const a = answers[q.id];
      if (a !== undefined && a !== q.answerIndex) wrong++;
    }
    return wrong;
  }, [questions, answers]);

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);

  const finishExam = useCallback(
    (answersOverride?: Record<string, number>) => {
      clearAutoAdvance();
      const finalAnswers = answersOverride ?? answers;
      setFinished(true);
      const wrongQuestionIds: string[] = [];
      let ok = 0;
      let answered = 0;
      for (const q of questions) {
        const picked = finalAnswers[q.id];
        if (picked !== undefined) answered++;
        if (picked === q.answerIndex) ok++;
        else wrongQuestionIds.push(q.id);
      }

      if (isRetryMode) {
        onMistakesUpdated?.(ticketNum, wrongQuestionIds);
        return;
      }

      if (!savedOnceRef.current && questions.length > 0) {
        savedOnceRef.current = true;
        onFinishSaved(ticketNum, ok, questions.length, {
          answered,
          wrongCount: wrongQuestionIds.length,
          wrongQuestionIds,
        });
      }
    },
    [answers, clearAutoAdvance, isRetryMode, onFinishSaved, onMistakesUpdated, questions, ticketNum],
  );

  useEffect(() => {
    if (!data || finished || isRetryMode) return;
    const id = window.setInterval(() => {
      const next = Math.max(0, Math.round((deadlineAtRef.current - Date.now()) / 1000));
      setSecondsLeft(next);
      if (next <= 0) {
        window.clearInterval(id);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [data, finished, isRetryMode]);

  useEffect(() => {
    if (data && !finished && !isRetryMode && secondsLeft === 0) {
      finishExam();
    }
  }, [data, finishExam, finished, isRetryMode, secondsLeft]);

  useEffect(() => {
    const container = navScrollRef.current;
    if (!container) return;
    const activeChip = container.querySelector<HTMLButtonElement>(`[data-qidx="${idx}"]`);
    activeChip?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [idx]);

  const handlePick = useCallback(
    (optionIndex: number) => {
      if (!current || finished) return;
      if (answers[current.id] !== undefined) return;
      clearAutoAdvance();

      const nextAnswers = { ...answers, [current.id]: optionIndex };
      setAnswers(nextAnswers);

      const isCorrect = optionIndex === current.answerIndex;
      if (!isCorrect) {
        recordTicketMistake(variant, ticketNum, current, current.options[optionIndex]);
        if (isReal && !isRetryMode) {
          let nextWrongCount = 0;
          for (const q of questions) {
            const a = nextAnswers[q.id];
            if (a !== undefined && a !== q.answerIndex) nextWrongCount++;
          }
          if (nextWrongCount >= REAL_EXAM_MAX_MISTAKES) {
            setFailedByMistakes(true);
            finishExam(nextAnswers);
          }
        }
        return;
      }

      if (isRetryMode && onMistakesUpdated) {
        const stillWrong = questions
          .filter((q) => nextAnswers[q.id] !== q.answerIndex)
          .map((q) => q.id);
        onMistakesUpdated(ticketNum, stillWrong);
      }

      const nextAnsweredCount = Object.keys(nextAnswers).length;
      const currentIdx = idx;
      if (currentIdx + 1 < total) {
        setAutoAdvancingId(current.id);
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          autoAdvanceTimerRef.current = null;
          setAutoAdvancingId(null);
          setIdx(currentIdx + 1);
        }, AUTO_ADVANCE_DELAY_MS);
      } else if (nextAnsweredCount === total && total > 0) {
        setAutoAdvancingId(current.id);
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          autoAdvanceTimerRef.current = null;
          setAutoAdvancingId(null);
          finishExam(nextAnswers);
        }, AUTO_ADVANCE_DELAY_MS);
      }
    },
    [answers, clearAutoAdvance, current, finishExam, finished, idx, isReal, isRetryMode, onMistakesUpdated, questions, ticketNum, total, variant],
  );

  const goPrev = useCallback(() => {
    clearAutoAdvance();
    setIdx((prev) => Math.max(0, prev - 1));
  }, [clearAutoAdvance]);

  const goNext = useCallback(() => {
    clearAutoAdvance();
    if (idx + 1 < total) {
      setIdx(idx + 1);
    } else if (answeredCount === total && total > 0) {
      finishExam();
    }
  }, [answeredCount, clearAutoAdvance, finishExam, idx, total]);

  useEffect(() => {
    if (!data || finished || !current || zoomSrc !== null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

      if (/^[1-6]$/.test(e.key) && answers[current.id] === undefined) {
        const optIdx = Number(e.key) - 1;
        if (optIdx < current.options.length) {
          e.preventDefault();
          handlePick(optIdx);
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        clearAutoAdvance();
        if (idx + 1 < total) setIdx(idx + 1);
      } else if (
        e.key === "Enter" &&
        answers[current.id] !== undefined &&
        !target?.closest("button, a")
      ) {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [answers, clearAutoAdvance, current, data, finished, goNext, goPrev, handlePick, idx, total, zoomSrc]);

  const restartFullTicket = () => {
    clearSavedSession();
    if (isReal && onNextRandom) {
      onNextRandom();
      return;
    }
    if (!data) return;
    deadlineAtRef.current = Date.now() + EXAM_DURATION_SECONDS * 1000;
    savedOnceRef.current = false;
    setQuestions(data.questions);
    setIsRetryMode(false);
    setIdx(0);
    setAnswers({});
    setSecondsLeft(EXAM_DURATION_SECONDS);
    setFinished(false);
    setFailedByMistakes(false);
  };

  const retryMissed = () => {
    clearAutoAdvance();
    const missed = questions.filter((q) => answers[q.id] !== q.answerIndex);
    if (missed.length === 0) return;
    setQuestions(missed);
    setIsRetryMode(true);
    setIdx(0);
    setAnswers({});
    setFinished(false);
    setFailedByMistakes(false);
  };

  if (error) {
    return <TicketErrorBox message={error} onRetry={() => setReloadTick((v) => v + 1)} />;
  }

  if (!data || !current) {
    return <TicketLoadingSkeleton />;
  }

  if (finished) {
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const isFailedByRealLimit =
      isReal && !isRetryMode && (failedByMistakes || wrongCount >= REAL_EXAM_MAX_MISTAKES);
    const passed = !isFailedByRealLimit && isTicketPassed(score, total);
    const missed = questions.filter((q) => answers[q.id] !== q.answerIndex);
    const spentSec = EXAM_DURATION_SECONDS - secondsLeft;
    const nextTicket = !isReal && ticketNum < TOTAL_TICKETS ? ticketNum + 1 : null;

    return (
      <div className="animate-page-enter mx-auto max-w-3xl space-y-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="hero-road-surface relative overflow-hidden bg-primary px-6 pt-8 pb-9 text-center text-primary-foreground">
            <PassConfettiBurst active={passed} />
            <p className="relative z-10 font-display text-sm font-semibold text-primary-foreground/75">
              {isReal ? `Real imtihon · ${ticketNum}-bilet` : `${ticketNum}-bilet`}
              {isRetryMode ? " · Xatolar ustida ishlash" : ""}
            </p>
            <div className="relative z-10 mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
              <ScoreRing
                percent={pct}
                passed={passed}
                failedLabel={isFailedByRealLimit ? "3 xato" : undefined}
              />
              <div className="text-center sm:text-left">
                <p className="font-display leading-none font-extrabold tabular-nums">
                  <span className="text-6xl text-signal sm:text-7xl">{score}</span>
                  <span className="text-3xl text-primary-foreground/55 sm:text-4xl">/{total}</span>
                </p>
                {isFailedByRealLimit ? (
                  <div className="animate-stamp-in mt-3 inline-block rounded-xl border-2 border-current/25 bg-destructive px-5 py-1.5 font-display text-xl font-extrabold text-destructive-foreground shadow-md sm:text-2xl">
                    Imtihondan yiqildingiz
                  </div>
                ) : (
                  <div
                    className={cn(
                      "animate-stamp-in mt-3 inline-block rounded-xl border-2 border-current/25 px-5 py-1.5 font-display text-lg font-extrabold shadow-md",
                      passed ? "bg-success text-white" : "bg-destructive text-destructive-foreground",
                    )}
                  >
                    {passed ? "O‘tdingiz" : "Qayta urining"}
                  </div>
                )}
              </div>
            </div>

            <p className="relative z-10 mt-5 text-sm font-semibold text-primary-foreground/90">
              {isFailedByRealLimit
                ? "3 ta xato qildingiz. Real imtihon avtomatik yakunlandi."
                : isRetryMode
                  ? missed.length === 0
                    ? "Ajoyib! Barcha xato savollarni to‘g‘ri ishladingiz."
                    : `Yana ${missed.length} ta savolni to‘g‘ri ishlash qoldi.`
                  : passed
                    ? "Tabriklaymiz! Imtihondan o‘tdingiz."
                    : `Qayta urinib ko‘ring. O‘tish chegarasi — ${PASS_THRESHOLD_PCT}%.`}
            </p>
            {!isRetryMode ? (
              <p className="mt-1 text-xs text-primary-foreground/70 tabular-nums">
                Sarflangan vaqt: {formatTimer(spentSec)}
                {isReal && realProgress
                  ? ` · Ishlangan biletlar: ${realProgress.used}/${realProgress.total}`
                  : ""}
              </p>
            ) : null}
          </div>

          <div className="grid gap-2.5 p-4 sm:grid-cols-2 sm:p-5">
            {missed.length > 0 ? (
              <button
                type="button"
                onClick={retryMissed}
                className="surface-interactive flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-signal text-sm font-extrabold text-signal-foreground sm:col-span-2 sm:text-base"
              >
                <RotateCcw className="size-4.5" aria-hidden="true" />
                Xatolar ustida ishlash ({missed.length})
              </button>
            ) : null}

            <button
              type="button"
              onClick={restartFullTicket}
              className={cn(
                "surface-interactive flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-sm font-bold",
                missed.length > 0
                  ? "border border-border bg-background text-foreground hover:border-primary"
                  : "bg-signal text-signal-foreground sm:col-span-2",
              )}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              {isReal ? "Qayta yechish (yangi bilet)" : "Biletni qayta yechish"}
            </button>

            <Link
              to="/biletlar"
              search={{ bilet: ticketNum, rejim: "javoblar" }}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background text-sm font-bold text-foreground transition-colors hover:border-primary"
            >
              <BookOpen className="size-4" aria-hidden="true" />
              Javoblar va izohlar
            </Link>

            {nextTicket ? (
              <Link
                to="/biletlar"
                search={{ bilet: nextTicket, rejim: "test" }}
                className="surface-interactive flex h-12 w-full items-center justify-center gap-1.5 rounded-2xl bg-primary text-sm font-bold text-primary-foreground"
              >
                {nextTicket}-biletga o‘tish
                <ChevronRight className="size-4" aria-hidden="true" />
              </Link>
            ) : null}

            <Link
              to="/biletlar"
              search={{}}
              onClick={clearSavedSession}
              className={cn(
                "btn-press flex h-12 w-full items-center justify-center gap-1.5 rounded-2xl border border-border bg-card text-sm font-bold text-foreground hover:border-primary",
                !nextTicket && "sm:col-span-2",
              )}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Biletlar ro‘yxati
            </Link>
          </div>
        </div>

        {missed.length > 0 ? (
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold">Xatolar va javobsiz savollar ({missed.length})</h2>
            <ul className="space-y-3">
              {missed.map((q) => {
                const pickedIdx = answers[q.id];
                const pickedText = pickedIdx !== undefined ? q.options[pickedIdx] : undefined;
                const rightText = q.options[q.answerIndex];
                return (
                  <li key={q.id} className="space-y-3 rounded-2xl border border-border bg-card p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                      {q.image ? (
                        <QuestionImage
                          src={q.image}
                          alt={`${q.num}-savol rasmi`}
                          onZoom={() => setZoomSrc(q.image ?? null)}
                          className="shrink-0 sm:w-44"
                        />
                      ) : null}
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <p className="text-xs font-bold text-muted-foreground tabular-nums">
                          {q.num}-savol
                        </p>
                        <p className="text-sm leading-snug font-bold text-foreground">{q.text}</p>
                        {pickedText !== undefined ? (
                          <p className="text-xs leading-snug text-destructive line-through opacity-90">
                            Siz tanlagan: F{pickedIdx! + 1}. {pickedText}
                          </p>
                        ) : (
                          <p className="text-xs font-semibold text-destructive">Javob belgilanmagan</p>
                        )}
                        {rightText !== undefined ? (
                          <p className="text-xs leading-snug font-bold text-success">
                            To‘g‘ri javob: F{q.answerIndex + 1}. {rightText}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    {q.explanation ? (
                      <div className="rounded-xl bg-signal/25 p-3 text-xs leading-relaxed text-foreground">
                        <strong className="font-bold">YHQ izohi:</strong> {q.explanation}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <ZoomImageDialog src={zoomSrc} onClose={() => setZoomSrc(null)} />
      </div>
    );
  }

  const pickedIdx = answers[current.id];
  const answered = pickedIdx !== undefined;
  const lowTime = secondsLeft <= 300;
  const criticalTime = secondsLeft <= 60;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {isReal && onExitReal ? (
          <button
            type="button"
            onClick={() => {
              clearSavedSession();
              onExitReal();
            }}
            className="btn-press inline-flex h-10 items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Chiqish
          </button>
        ) : (
          <Link
            to="/biletlar"
            search={{}}
            onClick={clearSavedSession}
            className="btn-press inline-flex h-10 items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Biletlar
          </Link>
        )}

        <h1 className="inline-flex items-center gap-1.5 font-display text-lg font-extrabold tabular-nums">
          {isReal ? (
            <>
              <ShieldCheck className="size-5 text-sign-blue" aria-hidden="true" />
              Real imtihon{isRetryMode ? " (xatolar)" : ""}
            </>
          ) : (
            <>
              {ticketNum}-bilet{isRetryMode ? " (xatolar)" : ""}
            </>
          )}
        </h1>

        <div className="flex items-center gap-2">
          {!isRetryMode ? (
            <span
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 font-display text-sm font-extrabold tabular-nums",
                criticalTime
                  ? "border-destructive bg-destructive text-destructive-foreground"
                  : lowTime
                    ? "border-sign-amber bg-signal/40 text-foreground"
                    : "border-border bg-card text-foreground",
              )}
              aria-label={`Qolgan vaqt ${formatTimer(secondsLeft)}`}
            >
              <Clock className="size-4" aria-hidden="true" />
              {formatTimer(secondsLeft)}
            </span>
          ) : null}

          {isReal && !isRetryMode ? (
            <span
              key={wrongCount}
              className={cn(
                "inline-flex h-9 items-center rounded-xl border px-3 font-display text-sm font-extrabold tabular-nums",
                wrongCount > 0
                  ? "animate-badge-bump border-destructive/40 bg-destructive/10 text-destructive"
                  : "border-border bg-card text-muted-foreground",
              )}
              aria-label={`Xatolar ${wrongCount} / ${REAL_EXAM_MAX_MISTAKES}`}
            >
              Xato: {wrongCount}/{REAL_EXAM_MAX_MISTAKES}
            </span>
          ) : null}

          <span className="inline-flex h-9 items-center rounded-xl bg-primary px-3 font-display text-sm font-extrabold text-primary-foreground tabular-nums">
            {answeredCount}/{total}
          </span>
        </div>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-signal transition-[width] duration-300 ease-out"
          style={{ width: `${total > 0 ? Math.round((answeredCount / total) * 100) : 0}%` }}
        />
      </div>

      <div
        ref={navScrollRef}
        className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        aria-label="Savollar ro‘yxati"
      >
        {questions.map((q, qIdx) => {
          const a = answers[q.id];
          const isCurrent = qIdx === idx;
          const isRight = a !== undefined && a === q.answerIndex;
          const isWrong = a !== undefined && a !== q.answerIndex;

          return (
            <button
              key={q.id}
              data-qidx={qIdx}
              type="button"
              onClick={() => {
                clearAutoAdvance();
                setIdx(qIdx);
              }}
              aria-label={`${q.num}-savol`}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-xl border font-display text-xs font-extrabold tabular-nums transition-colors",
                isRight
                  ? "border-success bg-success text-white"
                  : isWrong
                    ? "border-destructive bg-destructive text-destructive-foreground"
                    : isCurrent
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground",
                isCurrent && (isRight || isWrong) && "ring-2 ring-primary ring-offset-2 ring-offset-background",
              )}
            >
              {isRetryMode ? qIdx + 1 : q.num}
            </button>
          );
        })}
      </div>

      <div
        key={current.id}
        className={cn(
          "animate-question-in rounded-3xl border border-border bg-card p-4 shadow-xs sm:p-6",
          current.image
            ? "grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start"
            : "space-y-4",
        )}
      >
        {current.image ? (
          <QuestionImage
            src={current.image}
            alt={`${current.num}-savol rasmi`}
            onZoom={() => setZoomSrc(current.image ?? null)}
          />
        ) : null}

        <div className="min-w-0 space-y-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground tabular-nums">
              {current.num}-savol · {idx + 1} / {total}
            </p>
            <h2 className="font-display text-lg leading-snug font-extrabold text-foreground sm:text-xl">
              {current.text}
            </h2>
          </div>

          <div className="grid gap-2.5" role="group" aria-label="Javob variantlari">
            {current.options.map((opt, optIdx) => {
              const isRight = optIdx === current.answerIndex;
              const isPicked = pickedIdx === optIdx;

              return (
                <button
                  key={`${current.id}-opt-${optIdx}`}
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
                      `F${optIdx + 1}`
                    )}
                  </span>
                  <span className="relative z-10 min-w-0 flex-1">{opt}</span>
                  {autoAdvancingId === current.id && isRight && isPicked ? (
                    <span
                      aria-hidden="true"
                      className="animate-auto-advance absolute inset-x-0 bottom-0 h-1 bg-white/55"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          {answered && current.explanation ? (
            <div className="animate-page-enter rounded-2xl bg-signal/25 p-3.5 text-sm leading-relaxed text-foreground">
              <strong className="font-bold">YHQ izohi:</strong> {current.explanation}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
        <button
          type="button"
          onClick={goPrev}
          disabled={idx === 0}
          className="inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl border border-border bg-card px-4 text-sm font-bold text-foreground transition-colors hover:border-primary disabled:opacity-40"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Oldingi
        </button>

        <div className="flex flex-1 justify-end gap-2">
          <button
            type="button"
            onClick={() => finishExam()}
            className={cn(
              "surface-interactive inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl px-5 text-sm font-extrabold sm:flex-none",
              answeredCount === total || idx + 1 === total
                ? "bg-signal text-signal-foreground"
                : "border border-border bg-card text-foreground hover:border-primary",
            )}
          >
            Yakunlash
          </button>

          {idx + 1 < total ? (
            <button
              type="button"
              onClick={() => {
                clearAutoAdvance();
                setIdx(idx + 1);
              }}
              className="surface-interactive inline-flex h-12 flex-1 items-center justify-center gap-1.5 rounded-2xl bg-primary px-5 text-sm font-extrabold text-primary-foreground sm:flex-none"
            >
              Keyingi
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      <ZoomImageDialog src={zoomSrc} onClose={() => setZoomSrc(null)} />
    </div>
  );
}
