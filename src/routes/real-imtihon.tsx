import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Play, RotateCcw, ShieldCheck, Shuffle } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { PageTitle } from "@/components/study-ui";
import { TicketExamView } from "@/components/ticket-exam";
import {
  PASS_THRESHOLD_PCT,
  TOTAL_TICKETS,
  isValidTicketNumber,
  loadRealExamUsedTickets,
  pickNextRealExamTicket,
  resetRealExamHistory,
  saveRealExamUsedTickets,
  saveTicketResult,
} from "@/data/biletlar-meta";
import { readSessionJson, removeSessionJson, writeSessionJson } from "@/lib/session-state";

const REAL_ACTIVE_KEY = "prava_dars_real_active_v1";

type SavedRealActive = {
  activeTicket: number;
  sessionSeq: number;
};

export const Route = createFileRoute("/real-imtihon")({
  head: () => ({
    meta: [
      { title: "Real imtihon — tasodifiy bilet | Prava Dars" },
      {
        name: "description",
        content:
          "Haqiqiy nazorat imtihoni: 64 ta bilet orasidan tasodifiy va takrorlanmas bilet tanlanadi. 25 daqiqa va 90% o‘tish chegarasi.",
      },
      { property: "og:title", content: "Real imtihon — tasodifiy bilet | Prava Dars" },
      {
        property: "og:description",
        content:
          "Har safar takrorlanmaydigan yangi tasodifiy bilet bilan o‘zingizni haqiqiy imtihon kabi sinang.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RealExamPage,
});

function RealExamPage() {
  const [usedTickets, setUsedTickets] = useState<number[]>([]);
  const [activeTicket, setActiveTicket] = useState<number | null>(null);
  const [sessionSeq, setSessionSeq] = useState(0);

  useEffect(() => {
    setUsedTickets(loadRealExamUsedTickets());
    const saved = readSessionJson<SavedRealActive>(REAL_ACTIVE_KEY);
    if (saved && isValidTicketNumber(saved.activeTicket)) {
      setActiveTicket(saved.activeTicket);
      setSessionSeq(typeof saved.sessionSeq === "number" ? saved.sessionSeq : 0);
    }
  }, []);

  const startRandomExam = useCallback((excludeCurrent?: number) => {
    if (excludeCurrent !== undefined) {
      removeSessionJson(`prava_dars_exam_session_v1:real-imtihon:${excludeCurrent}`);
    }
    const currentUsed = loadRealExamUsedTickets();
    const { ticket, nextUsed } = pickNextRealExamTicket(currentUsed, excludeCurrent);
    removeSessionJson(`prava_dars_exam_session_v1:real-imtihon:${ticket}`);
    saveRealExamUsedTickets(nextUsed);
    setUsedTickets(nextUsed);
    setActiveTicket(ticket);
    setSessionSeq((n) => {
      const next = n + 1;
      writeSessionJson(REAL_ACTIVE_KEY, { activeTicket: ticket, sessionSeq: next });
      return next;
    });
  }, []);

  const exitRealExam = useCallback(() => {
    if (activeTicket !== null) {
      removeSessionJson(`prava_dars_exam_session_v1:real-imtihon:${activeTicket}`);
    }
    removeSessionJson(REAL_ACTIVE_KEY);
    setActiveTicket(null);
  }, [activeTicket]);

  const handleFinishSaved = useCallback(
    (
      ticket: number,
      score: number,
      total: number,
      details?: { answered?: number; wrongCount?: number; wrongQuestionIds?: string[] },
    ) => {
      saveTicketResult(ticket, score, total, details);
    },
    [],
  );

  const handleResetHistory = () => {
    resetRealExamHistory();
    setUsedTickets([]);
  };

  if (activeTicket !== null) {
    return (
      <TicketExamView
        key={`real-${activeTicket}-${sessionSeq}`}
        ticketNum={activeTicket}
        variant="real-imtihon"
        onFinishSaved={handleFinishSaved}
        onNextRandom={() => startRandomExam(activeTicket)}
        onExitReal={exitRealExam}
        realProgress={{ used: usedTickets.length, total: TOTAL_TICKETS }}
      />
    );
  }

  const remaining = Math.max(0, TOTAL_TICKETS - usedTickets.length);
  const pct = Math.round((usedTickets.length / TOTAL_TICKETS) * 100);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageTitle
        title="Real imtihon"
        sub="Haqiqiy nazorat rejimi: har safar takrorlanmaydigan tasodifiy bilet"
      />

      <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
        <div className="hero-road-surface bg-primary px-6 py-8 text-primary-foreground sm:px-8">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-signal text-signal-foreground shadow-md">
            <ShieldCheck className="size-7.5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-balance sm:text-3xl">
            O‘zingizni haqiqiy imtihonda sinang
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-primary-foreground/80">
            Tizim 64 ta rasmiy bilet orasidan bittasini tasodifiy tanlaydi. 3 ta xato qilsangiz
            imtihon avtomatik tugaydi. Qayta yechishni bosganingizda ham oldin tushgan biletlar
            takrorlanmaydi.
          </p>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          <dl className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="surface-interactive rounded-2xl border border-border bg-background p-3.5 text-center">
              <Clock className="mx-auto size-5 text-sign-blue" aria-hidden="true" />
              <dd className="mt-1.5 font-display text-lg font-extrabold tabular-nums">25 daq</dd>
              <dt className="text-xs text-muted-foreground">vaqt</dt>
            </div>
            <div className="surface-interactive rounded-2xl border border-border bg-background p-3.5 text-center">
              <CheckCircle2 className="mx-auto size-5 text-success" aria-hidden="true" />
              <dd className="mt-1.5 font-display text-lg font-extrabold tabular-nums">
                {PASS_THRESHOLD_PCT}%
              </dd>
              <dt className="text-xs text-muted-foreground">o‘tish bali</dt>
            </div>
            <div className="surface-interactive rounded-2xl border border-border bg-background p-3.5 text-center">
              <Shuffle className="mx-auto size-5 text-sign-amber" aria-hidden="true" />
              <dd className="mt-1.5 font-display text-lg font-extrabold tabular-nums">
                {remaining}
              </dd>
              <dt className="text-xs text-muted-foreground">qolgan bilet</dt>
            </div>
          </dl>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground tabular-nums">
              <span>Ishlangan biletlar</span>
              <span>
                {usedTickets.length} / {TOTAL_TICKETS} ({pct}%)
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-success transition-[width] duration-700 ease-out"
                style={{ width: `${pct}%` }}
              />
            </div>
            {remaining === 0 ? (
              <p className="text-xs font-semibold text-success">
                Barcha 64 ta bilet ishlab chiqildi! Keyingi boshlashda yangi davr boshlanadi.
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => startRandomExam()}
            className="cta-signal group flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-signal text-base font-extrabold text-signal-foreground"
          >
            <Play className="size-4.5 fill-current transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            Imtihonni boshlash
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <Link
              to="/biletlar"
              search={{}}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sign-blue hover:underline"
            >
              Biletlar ro‘yxatini ochish
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>

            {usedTickets.length > 0 ? (
              <button
                type="button"
                onClick={handleResetHistory}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Tarixni yangilash
              </button>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
