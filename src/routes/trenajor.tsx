import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check,
  ChevronRight,
  Play,
  RotateCcw,
  Star,
  X,
  ZoomIn,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { PassConfettiBurst, ScoreRing } from "@/components/motion-ui";
import {
  CatalogSignImage,
  SIGN_TONE_BG,
  SignShapeIcon,
} from "@/components/sign-shape-icon";
import { PageTitle } from "@/components/study-ui";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  SIGN_CATEGORIES,
  TOTAL_ROAD_SIGNS,
  parseCategorySlug,
  type SignCategorySlug,
} from "@/data/road-signs";
import {
  buildRetrySession,
  buildTrainerSession,
  countUniqueTrainerSigns,
  isCorrectTrainerAnswer,
  type TrainerQuestion,
} from "@/lib/trainer";
import { recordTrainerMistake } from "@/lib/mistakes";
import { readSessionJson, removeSessionJson, writeSessionJson } from "@/lib/session-state";
import { cn } from "@/lib/utils";

type GroupChoice = SignCategorySlug | "barchasi";
type AnswerRecord = {
  question: TrainerQuestion;
  pickedId: string;
  correct: boolean;
};

type SavedTrainerSession = {
  group: GroupChoice;
  session: TrainerQuestion[];
  idx: number;
  pickedId: string | null;
  records: AnswerRecord[];
  endedEarly: boolean;
};

const TRENAJOR_SESSION_KEY = "prava_dars_trenajor_session_v1";
const AUTO_ADVANCE_DELAY_MS = 500;
const PRESETS = [10, 25, 50] as const;

export const Route = createFileRoute("/trenajor")({
  validateSearch: (search: Record<string, unknown>): { guruh?: SignCategorySlug } => {
    const slug = parseCategorySlug(search["guruh"]);
    return slug === "barchasi" ? {} : { guruh: slug };
  },
  head: () => ({
    meta: [
      { title: "Belgilar trenajori — o‘yin tarzida yodlash | Prava Dars" },
      {
        name: "description",
        content:
          "O‘zbekiston yo‘l belgilari bo‘yicha bepul trenajor: 269 ta belgi, 194 ta noyob nom. Belgi ko‘rsatiladi — to‘g‘ri nomini toping va natijangizni ko‘ring.",
      },
      { property: "og:title", content: "Belgilar trenajori — o‘yin tarzida yodlash | Prava Dars" },
      {
        property: "og:description",
        content:
          "Yo‘l belgilarini o‘yin tarzida yodlang: 10, 25, 50 ta yoki barcha noyob belgilar bo‘yicha mashq qiling.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TrainerPage,
});

function CarGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 32" className={className} aria-hidden="true">
      <rect x="6" y="14" width="66" height="12" rx="4" fill="#f5c518" />
      <path d="M18 14 27 5h25l10 9z" fill="#f5c518" />
      <path d="M26 7.5h12v6.5H20.5zM41 7.5h9l7 6.5H41z" fill="#1d2433" opacity="0.88" />
      <rect x="67" y="16" width="5" height="3.5" rx="1" fill="#fff7d6" />
      <rect x="6" y="16" width="4" height="3.5" rx="1" fill="#d93832" />
      <circle cx="21" cy="26" r="5" fill="#181c24" />
      <circle cx="21" cy="26" r="2.2" fill="#9aa3ad" />
      <circle cx="57" cy="26" r="5" fill="#181c24" />
      <circle cx="57" cy="26" r="2.2" fill="#9aa3ad" />
    </svg>
  );
}

function TrainerPage() {
  const initialSlug: GroupChoice = Route.useSearch().guruh ?? "barchasi";
  const [group, setGroup] = useState<GroupChoice>(initialSlug);

  useEffect(() => {
    setGroup(initialSlug);
  }, [initialSlug]);

  const maxCount = useMemo(() => countUniqueTrainerSigns(group), [group]);
  const [count, setCount] = useState<number>(() => Math.min(10, maxCount));
  const [customInput, setCustomInput] = useState("");

  useEffect(() => {
    setCount((prev) => Math.max(1, Math.min(prev, maxCount)));
    setCustomInput("");
  }, [maxCount]);

  const [session, setSession] = useState<TrainerQuestion[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [endedEarly, setEndedEarly] = useState(false);
  const [autoAdvancing, setAutoAdvancing] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const hydratedRef = useRef(false);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  const clearAutoAdvance = () => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setAutoAdvancing(false);
  };

  useEffect(() => clearAutoAdvance, []);

  useEffect(() => {
    const saved = readSessionJson<SavedTrainerSession>(TRENAJOR_SESSION_KEY);
    if (saved && Array.isArray(saved.session) && saved.session.length > 0) {
      setGroup(saved.group ?? initialSlug);
      setSession(saved.session);
      setIdx(Math.max(0, Math.min(saved.idx ?? 0, saved.session.length)));
      setPickedId(saved.pickedId ?? null);
      setRecords(Array.isArray(saved.records) ? saved.records : []);
      setEndedEarly(Boolean(saved.endedEarly));
    }
    hydratedRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    if (!session) {
      removeSessionJson(TRENAJOR_SESSION_KEY);
      return;
    }
    writeSessionJson(TRENAJOR_SESSION_KEY, {
      group,
      session,
      idx,
      pickedId,
      records,
      endedEarly,
    } satisfies SavedTrainerSession);
  }, [endedEarly, group, idx, pickedId, records, session]);

  const score = useMemo(() => records.filter((r) => r.correct).length, [records]);
  const total = session?.length ?? 0;
  const finished = session !== null && (endedEarly || idx >= total);
  const resultTotal = endedEarly ? records.length : total;
  const current = session && !finished ? session[idx] : undefined;
  const answered = pickedId !== null;

  const startSession = (selectedGroup: GroupChoice = group, selectedCount: number = count) => {
    clearAutoAdvance();
    setSession(buildTrainerSession(selectedGroup, selectedCount));
    setIdx(0);
    setPickedId(null);
    setRecords([]);
    setEndedEarly(false);
    setZoomOpen(false);
    setTimeout(() => stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
  };

  const startRetry = () => {
    clearAutoAdvance();
    const missed = records.filter((r) => !r.correct).map((r) => r.question.sign);
    if (missed.length === 0) return;
    setSession(buildRetrySession(missed));
    setIdx(0);
    setPickedId(null);
    setRecords([]);
    setEndedEarly(false);
    setZoomOpen(false);
  };

  const resetToSetup = () => {
    clearAutoAdvance();
    removeSessionJson(TRENAJOR_SESSION_KEY);
    setSession(null);
    setIdx(0);
    setPickedId(null);
    setRecords([]);
    setEndedEarly(false);
    setZoomOpen(false);
  };

  const handleFinishEarly = () => {
    clearAutoAdvance();
    if (records.length === 0) {
      resetToSetup();
      return;
    }
    setEndedEarly(true);
  };

  const handlePick = (optionId: string) => {
    if (answered || !current) return;
    clearAutoAdvance();
    const correct = isCorrectTrainerAnswer(current, optionId);
    setPickedId(optionId);
    setRecords((prev) => [...prev, { question: current, pickedId: optionId, correct }]);
    if (!correct) {
      const pickedOpt = current.options.find((o) => o.id === optionId);
      recordTrainerMistake(current.sign, pickedOpt?.name);
      return;
    }
    setAutoAdvancing(true);
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      autoAdvanceTimerRef.current = null;
      setAutoAdvancing(false);
      setPickedId(null);
      setIdx((prev) => prev + 1);
    }, AUTO_ADVANCE_DELAY_MS);
  };

  const handleNext = () => {
    if (!answered) return;
    clearAutoAdvance();
    setPickedId(null);
    setIdx((prev) => prev + 1);
  };

  useEffect(() => {
    if (answered) {
      nextBtnRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [answered]);

  // Noutbuk uchun klaviatura: 1–4 javob tanlash, Enter keyingi savolga o‘tish.
  useEffect(() => {
    if (!session || finished || !current || zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

      if (/^[1-4]$/.test(e.key) && pickedId === null) {
        const option = current.options[Number(e.key) - 1];
        if (option) {
          e.preventDefault();
          handlePick(option.id);
        }
      } else if (e.key === "Enter" && pickedId !== null && !target?.closest("button, a")) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // 1) Boshlash / Sozlash ekrani
  if (!session) {
    const visiblePresets = PRESETS.filter((p) => p < maxCount);
    const activeCat =
      group === "barchasi" ? undefined : SIGN_CATEGORIES.find((c) => c.slug === group);

    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <PageTitle
            title="Belgilar trenajori"
            sub={`Yo‘l belgilarini o‘yin tarzida yodlang · ${TOTAL_ROAD_SIGNS} ta belgi`}
          />
        </div>

        {/* Guruh tanlash */}
        <section className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Guruhni tanlang
          </p>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            <Link
              to="/trenajor"
              search={{}}
              replace
              onClick={() => setGroup("barchasi")}
              className={cn(
                "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors",
                group === "barchasi"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground",
              )}
            >
              Barchasi ({countUniqueTrainerSigns("barchasi")})
            </Link>
            {SIGN_CATEGORIES.map((cat) => {
              const active = group === cat.slug;
              return (
                <Link
                  key={cat.slug}
                  to="/trenajor"
                  search={{ guruh: cat.slug }}
                  replace
                  onClick={() => setGroup(cat.slug)}
                  className={cn(
                    "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold whitespace-nowrap transition-colors",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground",
                  )}
                >
                  <SignShapeIcon shape={cat.shape} className="size-4.5" />
                  <span>{cat.shortTitle}</span>
                  <span className={cn("text-xs tabular-nums", active ? "text-primary-foreground/75" : "text-muted-foreground")}>
                    {countUniqueTrainerSigns(cat.slug)}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Asosiy sozlash kartasi */}
        <section className="rounded-3xl border border-border bg-card p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label
              htmlFor="trainer-custom-count"
              className="font-display text-lg font-extrabold text-foreground"
            >
              Belgilar soni
            </label>
            <span className="text-sm text-muted-foreground tabular-nums">
              maksimal: <strong className="text-foreground">{maxCount}</strong>
              {activeCat ? ` · ${activeCat.shortTitle}` : ""}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Belgilar soni">
            {visiblePresets.map((preset) => {
              const isSelected = count === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setCustomInput("");
                    setCount(preset);
                  }}
                  className={cn(
                    "h-12 rounded-xl border font-display text-lg font-extrabold tabular-nums transition-colors active:scale-95",
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary/60",
                  )}
                >
                  {preset}
                </button>
              );
            })}
            <button
              type="button"
              aria-pressed={count === maxCount}
              onClick={() => {
                setCustomInput("");
                setCount(maxCount);
              }}
              className={cn(
                "h-12 rounded-xl border font-display text-sm font-extrabold transition-colors active:scale-95 sm:text-base",
                count === maxCount
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary/60",
              )}
            >
              Hammasi
            </button>
          </div>

          <input
            id="trainer-custom-count"
            type="text"
            inputMode="numeric"
            value={customInput}
            onChange={(e) => {
              const raw = e.target.value;
              setCustomInput(raw);
              const parsed = Number(raw.replace(/\D/g, ""));
              if (parsed >= 1) setCount(Math.min(parsed, maxCount));
            }}
            placeholder={`Boshqa son kiriting (1 – ${maxCount})`}
            className="mt-3 h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />

          <div className="mt-3 space-y-1 text-sm text-muted-foreground">
            <p className="tabular-nums">
              Tanlangan: <strong className="text-foreground">{count} ta</strong>
            </p>
            <p className="text-xs leading-snug">
              Bir xil nomli belgilar (masalan 1.4.1–1.4.6) bitta savol deb sanaladi. Noutbukda{" "}
              <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-sans text-[11px] font-semibold text-foreground">
                1–4
              </kbd>{" "}
              va{" "}
              <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-sans text-[11px] font-semibold text-foreground">
                Enter
              </kbd>{" "}
              tugmalari ishlaydi.
            </p>
          </div>

          <button
            type="button"
            onClick={() => startSession(group, count)}
            className="cta-signal group mt-5 flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-signal text-base font-extrabold text-signal-foreground"
          >
            <Play className="size-4.5 fill-current transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            Mashqni boshlash
          </button>
        </section>
      </div>
    );
  }

  // 2) Natija ekrani
  if (finished) {
    const pct = resultTotal > 0 ? Math.round((score / resultTotal) * 100) : 0;
    const missed = records.filter((r) => !r.correct);

    return (
      <div className="animate-page-enter mx-auto max-w-2xl space-y-5">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="hero-road-surface relative overflow-hidden bg-primary px-6 pt-8 pb-9 text-center text-primary-foreground">
            <PassConfettiBurst active={pct >= 80} />
            <p className="relative z-10 font-display text-sm font-semibold text-primary-foreground/75">
              Natija
            </p>
            <div className="relative z-10 mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
              <ScoreRing percent={pct} passed={pct >= 80} />
              <div className="text-center sm:text-left">
                <p className="font-display leading-none font-extrabold tabular-nums">
                  <span className="text-6xl text-signal sm:text-7xl">{score}</span>
                  <span className="text-3xl text-primary-foreground/55 sm:text-4xl">
                    /{resultTotal}
                  </span>
                </p>
                <p className="mt-3 max-w-xs text-sm font-medium text-primary-foreground/90">
                  {pct === 100
                    ? "A’lo natija! Barcha belgilarni xatosiz topdingiz."
                    : pct >= 80
                      ? "Yaxshi natija! Yana ozgina takrorlasangiz mukammal bo‘ladi."
                      : pct >= 50
                        ? "Yomon emas, xatolaringizni qayta ishlab mustahkamlang."
                        : "Boshlanishi yaxshi! Avval katalogdan belgilarni ko‘rib chiqing."}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-2.5 p-4 sm:p-5">
            {missed.length > 0 ? (
              <button
                type="button"
                onClick={startRetry}
                className="surface-interactive flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-signal text-base font-bold text-signal-foreground"
              >
                <RotateCcw className="size-4.5" aria-hidden="true" />
                Xatolar ustida ishlash ({missed.length})
              </button>
            ) : null}

            <button
              type="button"
              onClick={resetToSetup}
              className={cn(
                "surface-interactive flex h-13 w-full items-center justify-center gap-2 rounded-2xl font-bold",
                missed.length > 0
                  ? "border border-border bg-background text-foreground hover:border-primary"
                  : "bg-signal text-signal-foreground",
              )}
            >
              <RotateCcw className="size-4.5" aria-hidden="true" />
              Qayta urinish
            </button>

            <Link
              to="/belgilar"
              search={group === "barchasi" ? {} : { guruh: group }}
              className="flex h-12 w-full items-center justify-center gap-1.5 rounded-2xl border border-border bg-card text-sm font-bold text-foreground transition-colors hover:border-primary"
            >
              Yo‘l belgilari <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {missed.length > 0 ? (
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold">Xatolaringiz ({missed.length})</h2>
            <ul className="space-y-2.5">
              {missed.map((rec) => {
                const picked = rec.question.options.find((o) => o.id === rec.pickedId);
                return (
                  <li
                    key={rec.question.sign.id}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3.5 rounded-2xl border border-border bg-card p-3.5"
                  >
                    <CatalogSignImage
                      src={rec.question.sign.image}
                      alt={rec.question.sign.name}
                      num={rec.question.sign.num}
                      shape={rec.question.sign.category.shape}
                      className="size-18 p-1.5"
                    />
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {rec.question.sign.num ? `${rec.question.sign.num} · ` : ""}
                        {rec.question.sign.category.title}
                      </p>
                      <p className="text-sm leading-snug font-bold text-success">
                        {rec.question.sign.name}
                      </p>
                      {picked ? (
                        <p className="text-xs leading-snug text-destructive line-through opacity-85">
                          Siz tanlagan: {picked.name}
                        </p>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </div>
    );
  }

  // 3) Faol mashq ekrani (ustun + asfalt yo‘l + yuradigan mashina!)
  if (!current) return null;
  const progressRatio = total > 0 ? (idx + (answered ? 1 : 0)) / total : 0;

  return (
    <div ref={stageRef} className="mx-auto max-w-2xl scroll-mt-20 space-y-4">
      {/* Yuqori qator: Chiqish, raqam, ball */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={resetToSetup}
          className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          Chiqish
        </button>

        <span className="font-display text-base font-extrabold text-muted-foreground tabular-nums">
          {idx + 1} / {total}
        </span>

        <div className="flex items-center gap-2">
          <span
            key={score}
            className="animate-badge-bump inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 font-display text-sm font-extrabold text-signal tabular-nums"
            aria-label={`To‘g‘ri javoblar: ${score}`}
          >
            <Star className="size-4 fill-current" aria-hidden="true" />
            {score}
          </span>
          <button
            type="button"
            onClick={handleFinishEarly}
            className="inline-flex h-8 items-center rounded-lg border border-border bg-card px-3 text-xs font-bold text-foreground transition-colors hover:border-primary"
          >
            Yakunlash
          </button>
        </div>
      </div>

      {/* Belgi sahnasi: ustun + asfalt yo‘l + yuradigan mashina */}
      <div className="overflow-hidden rounded-3xl border border-border bg-card">
        <div className="flex flex-col items-center px-4 pt-6">
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            title="Kattalashtirish uchun bosing"
            className="group relative flex flex-col items-center focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <div
              key={current.sign.id}
              className="animate-modal-item relative z-[1] flex size-40 items-center justify-center rounded-2xl border border-border bg-tile p-3 shadow-md transition-transform duration-150 group-hover:scale-[1.03] sm:size-48"
            >
              <img
                src={current.sign.image}
                alt="Yo‘l belgisi"
                className="h-full w-full object-contain"
              />
              <span
                className="absolute right-2 bottom-2 flex size-7 items-center justify-center rounded-lg bg-background/85 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              >
                <ZoomIn className="size-4" />
              </span>
            </div>
            {/* Metall ustun */}
            <span
              className="-mt-0.5 h-9 w-2.5 bg-[linear-gradient(90deg,#5b636d,#a5aeb8_45%,#5b636d)]"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Asfalt progress yo‘li */}
        <div
          className="relative h-10 bg-[#232833] [background-image:linear-gradient(90deg,rgba(255,255,255,0.68)_0_18px,transparent_18px)] [background-position:0_50%] [background-repeat:repeat-x] [background-size:32px_2px]"
          aria-hidden="true"
        >
          {/* Finish katak chizig‘i */}
          <span className="absolute inset-y-0 right-0 w-4 [background-image:conic-gradient(#161a22_25%,#ffffff_0_50%,#161a22_0_75%,#ffffff_0)] [background-size:8px_8px]" />
          {/* Mashina */}
          <span
            className="absolute top-[5px] transition-[left] duration-500 ease-out"
            style={{ left: `calc((100% - 96px) * ${progressRatio})` }}
          >
            <CarGlyph className="h-[30px] w-[78px]" />
          </span>
        </div>
      </div>

      {/* Savol matni */}
      <p className="text-center text-sm font-semibold text-muted-foreground">
        Bu belgi nima deb ataladi?
      </p>

      {/* 4 ta javob varianti */}
      <div className="grid gap-2.5" role="group" aria-label="Javob variantlari">
        {current.options.map((option, optionIdx) => {
          const isRight = isCorrectTrainerAnswer(current, option.id);
          const isPicked = pickedId === option.id;

          return (
            <button
              key={option.id}
              type="button"
              disabled={answered}
              onClick={() => handlePick(option.id)}
              className={cn(
                "group relative flex min-h-14 w-full items-center gap-3 overflow-hidden rounded-2xl border p-2.5 pr-4 text-left text-sm leading-snug font-semibold transition-[border-color,background-color,transform,box-shadow] duration-150 sm:text-[15px]",
                !answered &&
                  "border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-primary hover:bg-signal/15 hover:shadow-xs active:translate-y-0 active:scale-[0.99]",
                answered && isRight && "border-success bg-success text-white",
                answered && isRight && isPicked && "animate-answer-pop shadow-sm",
                answered &&
                  isPicked &&
                  !isRight &&
                  "animate-answer-shake border-destructive bg-destructive text-destructive-foreground",
                answered &&
                  !isRight &&
                  !isPicked &&
                  "border-border bg-secondary/60 text-muted-foreground opacity-75",
              )}
            >
              <span
                className={cn(
                  "relative z-10 grid size-9 shrink-0 place-items-center rounded-xl font-display text-sm font-extrabold tabular-nums transition-transform duration-150",
                  !answered && "group-hover:scale-105",
                  answered && (isRight || isPicked)
                    ? "bg-white/20 text-white"
                    : "bg-primary text-primary-foreground",
                )}
                aria-hidden="true"
              >
                {answered && isRight ? (
                  <Check className="size-4.5 stroke-[3]" />
                ) : answered && isPicked ? (
                  <X className="size-4.5 stroke-[3]" />
                ) : (
                  optionIdx + 1
                )}
              </span>

              <span className="relative z-10 min-w-0 flex-1">
                {answered && isRight && option.num ? (
                  <span className="mr-1.5 inline-block rounded bg-white/20 px-1.5 py-0.5 font-display text-xs font-extrabold tabular-nums">
                    {option.num}
                  </span>
                ) : null}
                <span>{option.name}</span>
              </span>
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

      {/* Javobdan keyingi izoh va Keyingi tugma */}
      {answered ? (
        <div className="animate-page-enter space-y-3 pt-1">
          <div className="flex items-center gap-3 rounded-2xl bg-signal/30 p-3 text-sm">
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-xl",
                SIGN_TONE_BG[current.sign.category.tone],
              )}
            >
              <SignShapeIcon shape={current.sign.category.shape} className="size-6" />
            </span>
            <p className="min-w-0 text-sm leading-snug text-foreground">
              <strong className="tabular-nums">
                {current.sign.num ? `${current.sign.num} · ` : ""}
                {current.sign.category.title}
              </strong>
              <span className="block text-xs text-foreground/75">
                {current.sign.category.summary}
              </span>
            </p>
          </div>

          <button
            ref={nextBtnRef}
            type="button"
            onClick={handleNext}
            className="surface-interactive flex h-13 w-full scroll-mb-28 items-center justify-center gap-1.5 rounded-2xl bg-primary text-base font-extrabold text-primary-foreground md:scroll-mb-6"
          >
            {idx + 1 < total ? "Keyingi" : "Yakunlash"}
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      {/* Kattalashtirib ko‘rish oynasi */}
      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-[calc(100%-1.5rem)] rounded-3xl p-5 sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-extrabold">
              Belgi rasmi
            </DialogTitle>
          </DialogHeader>
          <div className="my-2 flex justify-center">
            <div className="flex size-64 items-center justify-center rounded-2xl border border-border bg-tile p-4">
              <img
                src={current.sign.image}
                alt="Yo‘l belgisi kattalashtirilgan ko‘rinishda"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
