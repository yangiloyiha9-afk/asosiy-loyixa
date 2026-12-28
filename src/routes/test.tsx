import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { PassConfettiBurst, ScoreRing } from "@/components/motion-ui";
import { PageTitle, SignImage, TopicChips, chipClass } from "@/components/study-ui";
import { recordQuizMistake } from "@/lib/mistakes";
import { TOPICS, itemsFor, makeSession, parseTopic, type Item, type Question, type TopicChoice } from "@/lib/quiz";
import { readSessionJson, removeSessionJson, writeSessionJson } from "@/lib/session-state";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/test")({
  validateSearch: (search: Record<string, unknown>): { mavzu?: TopicChoice } => {
    const t = parseTopic(search["mavzu"]);
    return t === "aralash" ? {} : { mavzu: t };
  },
  head: () => ({
    meta: [
      { title: "Test — yo‘l belgilari va YHQ raqamlari | Prava Dars" },
      { name: "description", content: "Belgi nomlari, kalit so‘zlar va muhim raqamlar bo‘yicha test. Xatolaringiz ustida qayta ishlang." },
      { property: "og:title", content: "Test — yo‘l belgilari va YHQ raqamlari | Prava Dars" },
      { property: "og:description", content: "Belgi nomlari, kalit so‘zlar va muhim raqamlar bo‘yicha test. Xatolaringiz ustida qayta ishlang." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TestPage,
});

const COUNTS = [10, 20, 40, 0] as const;
const AUTO_ADVANCE_DELAY_MS = 500;
const TEST_SESSION_KEY = "prava_dars_test_session_v1";
type Answer = { q: Question; picked: string };
type SavedTestSession = {
  topic: TopicChoice;
  questions: Question[];
  idx: number;
  picked: string | null;
  answers: Answer[];
  endedEarly: boolean;
};

function TestPage() {
  const topic = Route.useSearch().mavzu ?? "aralash";
  const pool = itemsFor(topic);
  const [count, setCount] = useState<number>(10);
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [endedEarly, setEndedEarly] = useState(false);
  const [autoAdvancing, setAutoAdvancing] = useState(false);
  const hydratedRef = useRef(false);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const clearAutoAdvance = () => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setAutoAdvancing(false);
  };

  useEffect(() => clearAutoAdvance, []);

  useEffect(() => {
    const saved = readSessionJson<SavedTestSession>(TEST_SESSION_KEY);
    if (saved && Array.isArray(saved.questions) && saved.questions.length > 0) {
      setQuestions(saved.questions);
      setIdx(Math.max(0, Math.min(saved.idx ?? 0, saved.questions.length)));
      setPicked(saved.picked ?? null);
      setAnswers(Array.isArray(saved.answers) ? saved.answers : []);
      setEndedEarly(Boolean(saved.endedEarly));
    }
    hydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    if (!questions) {
      removeSessionJson(TEST_SESSION_KEY);
      return;
    }
    writeSessionJson(TEST_SESSION_KEY, {
      topic,
      questions,
      idx,
      picked,
      answers,
      endedEarly,
    } satisfies SavedTestSession);
  }, [answers, endedEarly, idx, picked, questions, topic]);

  // Javob tanlangach izoh va «Keyingi savol» tugmasi ekranga chiqadi.
  useEffect(() => {
    if (picked) feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [picked]);

  const start = (items: Item[], n: number) => {
    clearAutoAdvance();
    setQuestions(makeSession(items, n === 0 ? items.length : Math.min(n, items.length)));
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setEndedEarly(false);
  };
  const quit = () => {
    clearAutoAdvance();
    removeSessionJson(TEST_SESSION_KEY);
    setQuestions(null);
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setEndedEarly(false);
  };
  const finishNow = () => {
    clearAutoAdvance();
    if (answers.length === 0) {
      quit();
      return;
    }
    setEndedEarly(true);
  };

  if (!questions) {
    const hint = TOPICS.find((t) => t.id === topic)?.hint ?? "";
    return (
      <div className="mx-auto max-w-2xl">
        <PageTitle title="Test" sub="Mavzu va savollar sonini tanlang." />
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">Mavzu</h2>
        <TopicChips to="/test" value={topic} />
        <p className="mt-2 text-sm text-muted-foreground">
          {hint} · jami {pool.length} ta savol
        </p>

        <h2 className="mt-6 mb-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">Savollar soni</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Savollar soni">
          {COUNTS.filter((c) => c === 0 || c < pool.length).map((c) => (
            <button key={c} type="button" aria-pressed={count === c} onClick={() => setCount(c)} className={chipClass(count === c)}>
              {c === 0 ? `Hammasi (${pool.length})` : c}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => start(pool, count)}
          className="mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-signal text-base font-bold text-signal-foreground transition-transform active:scale-[0.98]"
        >
          Boshlash <ArrowRight className="size-5" />
        </button>
      </div>
    );
  }

  const q = questions[idx];

  if (!q || endedEarly) {
    const wrong = answers.filter((a) => a.picked !== a.q.answer);
    const right = answers.length - wrong.length;
    const pct = answers.length > 0 ? Math.round((right / answers.length) * 100) : 0;
    return (
      <div className="mx-auto max-w-2xl">
        <div className="hero-road-surface relative overflow-hidden rounded-3xl bg-primary p-7 text-center text-primary-foreground shadow-sm">
          <PassConfettiBurst active={pct >= 80} />
          <p className="relative z-10 text-sm font-semibold text-primary-foreground/75">Natija</p>
          <div className="relative z-10 mt-4 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            <ScoreRing percent={pct} passed={pct >= 80} />
            <div className="text-center sm:text-left">
              <p className="font-display text-5xl font-extrabold tabular-nums">
                <span className="text-signal">{right}</span>{" "}
                <span className="text-primary-foreground/55">/ {answers.length}</span>
              </p>
              <p className="mt-2 font-semibold text-primary-foreground/90">
                {pct === 100
                  ? "A’lo! Bitta ham xato yo‘q."
                  : pct >= 80
                    ? "Yaxshi natija, oz qoldi."
                    : "Xatolarni yana bir bor takrorlang."}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          {wrong.length > 0 ? (
            <button
              type="button"
              onClick={() => start(wrong.map((a) => a.q), 0)}
              className="h-14 rounded-2xl bg-signal font-bold text-signal-foreground"
            >
              Xatolar ustida ishlash ({wrong.length})
            </button>
          ) : null}
          <button type="button" onClick={quit} className="h-14 rounded-2xl border border-border bg-card font-bold">
            Yangi test
          </button>
        </div>

        {wrong.length > 0 ? (
          <section className="mt-6 space-y-2">
            <h2 className="text-lg font-extrabold">Xatolaringiz</h2>
            {wrong.map((a) => (
              <div key={a.q.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-border bg-card p-3">
                {a.q.image ? (
                  <SignImage src={a.q.image} alt="" className="size-16" />
                ) : (
                  <span className="flex size-16 items-center justify-center rounded-xl bg-secondary font-display text-xl font-extrabold text-muted-foreground">
                    #
                  </span>
                )}
                <div className="min-w-0 text-sm leading-snug">
                  <p className="text-muted-foreground">{a.q.image ? a.q.prompt : `${a.q.eyebrow}: ${a.q.prompt}`}</p>
                  <p className="mt-1 font-bold text-success">{a.q.answer}</p>
                  <p className="text-sign-red line-through">{a.picked}</p>
                </div>
              </div>
            ))}
          </section>
        ) : null}
      </div>
    );
  }

  const next = () => {
    clearAutoAdvance();
    setIdx((i) => i + 1);
    setPicked(null);
    window.scrollTo({ top: 0 });
  };
  const pick = (o: string) => {
    if (picked) return;
    clearAutoAdvance();
    setPicked(o);
    setAnswers((a) => [...a, { q, picked: o }]);
    if (o !== q.answer) {
      recordQuizMistake(q, o);
      return;
    }
    setAutoAdvancing(true);
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      autoAdvanceTimerRef.current = null;
      setAutoAdvancing(false);
      setIdx((i) => i + 1);
      setPicked(null);
      window.scrollTo({ top: 0 });
    }, AUTO_ADVANCE_DELAY_MS);
  };
  const last = idx === questions.length - 1;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-2 flex items-center justify-between text-sm font-semibold">
        <span>
          Savol {idx + 1} / {questions.length}
        </span>
        <button
          type="button"
          onClick={finishNow}
          className="inline-flex h-8 items-center rounded-lg border border-border bg-card px-3 text-xs font-bold text-foreground transition-colors hover:border-primary"
        >
          Yakunlash
        </button>
      </div>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${((idx + (picked ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <div
        key={q.id}
        className="animate-question-in rounded-3xl border border-border bg-card p-5 text-center shadow-xs"
      >
        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          {q.eyebrow}
        </p>
        {q.image ? (
          <SignImage
            src={q.image}
            alt="Savoldagi rasm"
            eager
            {...(q.wide ? { wide: true } : {})}
            className={q.wide ? "mx-auto mt-3 w-full max-w-sm" : "mx-auto mt-3 size-36"}
          />
        ) : null}
        <h1 className="mt-3 font-sans text-lg leading-snug font-bold tracking-normal text-balance">{q.prompt}</h1>
      </div>

      <div className="mt-3 grid gap-2.5">
        {q.options.map((o) => {
          const isAnswer = o === q.answer;
          const state = !picked ? "idle" : isAnswer ? "right" : o === picked ? "wrong" : "dim";
          return (
            <button
              key={o}
              type="button"
              onClick={() => pick(o)}
              disabled={picked !== null}
              className={cn(
                "relative grid min-h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 overflow-hidden rounded-2xl border-2 px-4 py-3 text-left leading-snug font-semibold transition-[border-color,background-color,transform,opacity] duration-150",
                state === "idle" &&
                  "border-border bg-card hover:-translate-y-0.5 hover:border-primary hover:bg-signal/12 active:translate-y-0 active:scale-[0.99]",
                state === "right" && "animate-answer-pop border-success bg-success/12",
                state === "wrong" && "animate-answer-shake border-sign-red bg-sign-red/12",
                state === "dim" && "border-border bg-card opacity-50",
              )}
            >
              <span className="relative z-10 min-w-0">{o}</span>
              {state === "right" ? (
                <Check className="relative z-10 size-5 text-success" aria-label="To‘g‘ri javob" />
              ) : null}
              {state === "wrong" ? (
                <X className="relative z-10 size-5 text-sign-red" aria-label="Noto‘g‘ri" />
              ) : null}
              {autoAdvancing && state === "right" ? (
                <span
                  aria-hidden="true"
                  className="animate-auto-advance absolute inset-x-0 bottom-0 h-1 bg-success"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {picked ? (
        <div ref={feedbackRef} className="mt-3 scroll-mb-28 space-y-3 md:scroll-mb-6" aria-live="polite">
          <p className={cn("font-bold", picked === q.answer ? "text-success" : "text-sign-red")}>
            {picked === q.answer ? "To‘g‘ri!" : "Noto‘g‘ri."}
          </p>
          {q.note ? <p className="rounded-xl bg-signal/35 p-3 text-sm leading-snug">{q.note}</p> : null}
          <button
            type="button"
            onClick={next}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary font-bold text-primary-foreground"
          >
            {last ? "Natijani ko‘rish" : "Keyingi savol"} <ArrowRight className="size-5" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
