import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  FileText,
  Gamepad2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";

import { SIGN_TONE_BG, SignShapeIcon } from "@/components/sign-shape-icon";
import {
  TICKETS_META,
  TOTAL_TICKET_QUESTIONS,
  TOTAL_TICKETS,
  loadTicketProgress,
} from "@/data/biletlar-meta";
import { img } from "@/data/content";
import { SIGN_CATEGORIES, TOTAL_ROAD_SIGNS } from "@/data/road-signs";
import { useMistakes } from "@/lib/mistakes";
import { itemsFor } from "@/lib/quiz";
import { countUniqueTrainerSigns } from "@/lib/trainer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prava Dars — yo‘l belgilari va YHQ raqamlarini yodlash" },
      {
        name: "description",
        content: "48 ta yo‘l belgisi, kalit so‘zlar va muhim raqamlar: o‘rganing, kartochkalar bilan takrorlang va test ishlang.",
      },
      { property: "og:title", content: "Prava Dars — yo‘l belgilari va YHQ raqamlarini yodlash" },
      {
        property: "og:description",
        content: "48 ta yo‘l belgisi, kalit so‘zlar va muhim raqamlar: o‘rganing, kartochkalar bilan takrorlang va test ishlang.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const STEPS = [
  {
    to: "/organish",
    step: "1-qadam",
    title: "O‘rganish",
    text: "Belgilar mavzularga bo‘lingan, har birida oson yodlash qoidasi bor.",
    icon: BookOpen,
  },
  {
    to: "/kartochka",
    step: "2-qadam",
    title: "Kartochkalar",
    text: "Kartochkani bosing — javob ochiladi. Bilmaganlaringiz qayta chiqadi.",
    icon: Layers,
  },
  {
    to: "/test",
    step: "3-qadam",
    title: "Test",
    text: "O‘zingizni sinang va xatolaringiz ustida qayta ishlang.",
    icon: ClipboardCheck,
  },
] as const;

const PREVIEW = ["b1-1", "b2-1", "b3-20", "b4-3", "b5-16-1", "b1-22"];

function Index() {
  const { count: mistakesCount } = useMistakes();
  const [ticketStats, setTicketStats] = useState<{ passed: number; nextUnsolved: number } | null>(
    null,
  );

  useEffect(() => {
    const progress = loadTicketProgress();
    let passed = 0;
    for (const meta of TICKETS_META) {
      if (progress[meta.ticket]?.passed) passed++;
    }
    const next = TICKETS_META.find((m) => !progress[m.ticket]?.passed)?.ticket ?? 1;
    setTicketStats({ passed, nextUnsolved: next });
  }, []);

  const stats = [
    { n: TOTAL_ROAD_SIGNS, label: "yo‘l belgisi" },
    { n: SIGN_CATEGORIES.length, label: "guruh" },
    { n: itemsFor("kalit").length, label: "kalit so‘z" },
    { n: itemsFor("raqam").length, label: "raqam" },
  ];

  const hasProgress = (ticketStats?.passed ?? 0) > 0 || mistakesCount > 0;
  const passedPct = ticketStats ? Math.round((ticketStats.passed / TOTAL_TICKETS) * 100) : 0;

  return (
    <div className="space-y-6 lg:space-y-8">
      <section className="hero-road-surface overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground shadow-sm sm:p-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-10 lg:p-12">
        <div className="relative z-10 min-w-0">
          <p className="text-xs font-semibold tracking-wider text-signal uppercase">
            Imtihonga tayyorgarlik · {TOTAL_TICKETS} ta rasmiy bilet
          </p>
          <h1 className="mt-3 text-3xl leading-[1.08] font-extrabold text-balance sm:text-4xl lg:text-5xl">
            Yo‘l belgilari va raqamlarni oson yodlang
          </h1>
          <p className="mt-3.5 max-w-md text-sm leading-relaxed text-primary-foreground/78 lg:text-base">
            Dars videolari va qo‘llanmalardagi barcha ma’lumot bir joyda: avval o‘qing, keyin takrorlang, so‘ng o‘zingizni tekshiring.
          </p>
          <div className="mt-6 hidden flex-wrap items-center gap-3 lg:flex">
            <Link
              to="/biletlar"
              className="cta-signal group inline-flex h-13 items-center justify-center gap-2 rounded-2xl bg-signal px-8 text-base font-extrabold text-signal-foreground"
            >
              Testni boshlash
              <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/real-imtihon"
              className="btn-press inline-flex h-13 items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-xs hover:bg-white/18"
            >
              <ShieldCheck className="size-4.5 text-signal" aria-hidden="true" />
              Real imtihon
            </Link>
          </div>
        </div>

        <div className="relative z-10 mt-6 flex gap-2 lg:mt-0 lg:grid lg:grid-cols-3 lg:gap-3">
          {PREVIEW.map((p, i) => (
            <div
              key={p}
              style={{
                animationDelay: `${i * 55}ms`,
              }}
              className="animate-tile-enter flex aspect-square min-w-0 flex-1 items-center justify-center rounded-2xl bg-tile p-1.5 shadow-md transition-transform duration-200 hover:-translate-y-1.5 hover:scale-[1.05] hover:rotate-1"
            >
              <div
                className="animate-float-gentle flex h-full w-full items-center justify-center"
                style={{ animationDelay: `${i * 0.45}s` }}
              >
                <img src={img(p)} alt="" className="h-full w-full object-contain" />
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:hidden">
          <Link
            to="/biletlar"
            className="cta-signal group flex h-13 items-center justify-center gap-2 rounded-2xl bg-signal px-5 text-base font-extrabold text-signal-foreground"
          >
            Testni boshlash
            <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/real-imtihon"
            className="btn-press flex h-13 items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 text-sm font-bold text-white backdrop-blur-xs hover:bg-white/18"
          >
            <ShieldCheck className="size-4.5 text-signal" aria-hidden="true" />
            Real imtihon
          </Link>
        </div>
      </section>

      {hasProgress && ticketStats ? (
        <section className="animate-tile-enter flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-card p-4 sm:p-5">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-base font-extrabold text-foreground">
                Sizning jarayoningiz
              </p>
              <p className="text-xs font-semibold text-muted-foreground tabular-nums">
                {ticketStats.passed} / {TOTAL_TICKETS} bilet ({passedPct}%)
              </p>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-success transition-[width] duration-700 ease-out"
                style={{ width: `${passedPct}%` }}
              />
            </div>
          </div>

          <div className="flex w-full flex-wrap gap-2 sm:w-auto">
            {mistakesCount > 0 ? (
              <Link
                to="/xatolar"
                className="btn-press inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl border border-destructive/35 bg-destructive/10 px-4 text-sm font-bold whitespace-nowrap text-destructive hover:bg-destructive/15 sm:flex-none"
              >
                <AlertCircle className="size-4" aria-hidden="true" />
                Xatolar ({mistakesCount})
              </Link>
            ) : null}
            <Link
              to="/biletlar"
              search={{ bilet: ticketStats.nextUnsolved, rejim: "test" }}
              className="surface-interactive inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-2xl bg-primary px-4 text-sm font-extrabold whitespace-nowrap text-primary-foreground sm:flex-none"
            >
              {ticketStats.nextUnsolved}-bilet
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            style={{ animationDelay: `${60 + i * 45}ms` }}
            className="animate-tile-enter surface-interactive rounded-2xl border border-border bg-card p-3.5 text-center sm:p-4"
          >
            <dd className="font-display text-3xl font-extrabold tabular-nums text-foreground">
              {s.n}
            </dd>
            <dt className="mt-0.5 text-xs font-semibold text-muted-foreground">{s.label}</dt>
          </div>
        ))}
      </dl>

      <div className="grid gap-3 lg:grid-cols-3 lg:gap-4">
        <Link
          to="/biletlar"
          className="surface-interactive group flex flex-col justify-between gap-4 rounded-3xl border border-primary/20 bg-card p-5 hover:border-primary/70 sm:p-6"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-signal text-signal-foreground shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
              <FileText className="size-7" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-extrabold sm:text-xl">Biletlar</h2>
              <p className="text-sm text-muted-foreground tabular-nums">
                {TOTAL_TICKETS} ta bilet · {TOTAL_TICKET_QUESTIONS.toLocaleString("ru-RU")} ta savol · 25 daqiqa
              </p>
            </div>
          </div>
          <span className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 text-sm font-extrabold whitespace-nowrap text-primary-foreground transition-colors group-hover:opacity-95">
            Biletlarga o‘tish
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>

        <Link
          to="/real-imtihon"
          className="surface-interactive group flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-5 hover:border-primary/70 sm:p-6"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3">
              <ShieldCheck className="size-7 text-signal" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-extrabold sm:text-xl">Real imtihon</h2>
              <p className="text-sm text-muted-foreground tabular-nums">
                Tasodifiy bilet · 3 ta xato = yiqilish · 25 daqiqa
              </p>
            </div>
          </div>
          <span className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-signal px-5 text-sm font-extrabold whitespace-nowrap text-signal-foreground">
            Imtihonni boshlash
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>

        <Link
          to="/trenajor"
          className="surface-interactive group flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-5 hover:border-primary/60 sm:p-6"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-primary text-signal shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
              <Gamepad2 className="size-7" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-extrabold sm:text-xl">Belgilar trenajori</h2>
              <p className="text-sm text-muted-foreground tabular-nums">
                {countUniqueTrainerSigns("barchasi")} ta noyob belgi · o‘yin tarzida yodlang
              </p>
            </div>
          </div>
          <span className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background px-5 text-sm font-extrabold whitespace-nowrap text-foreground transition-colors group-hover:border-primary/60">
            Mashqni boshlash
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      </div>

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold lg:text-xl">Yo‘l belgilari guruhlari</h2>
            <p className="text-sm text-muted-foreground">
              YHQ 1-ilovasi bo‘yicha 7 ta guruh va barcha {TOTAL_ROAD_SIGNS} ta belgi
            </p>
          </div>
          <Link
            to="/belgilar"
            className="group hidden items-center gap-1 text-sm font-semibold whitespace-nowrap text-sign-blue hover:underline sm:inline-flex"
          >
            Barchasi
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
          {SIGN_CATEGORIES.map((category, i) => (
            <Link
              key={category.slug}
              to="/belgilar"
              search={{ guruh: category.slug }}
              style={{ animationDelay: `${i * 38}ms` }}
              className="surface-interactive animate-tile-enter group flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 hover:border-primary/60"
            >
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-108",
                  SIGN_TONE_BG[category.tone],
                )}
              >
                <SignShapeIcon shape={category.shape} className="size-7.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-display text-sm font-extrabold">
                  {category.title}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">
                  {category.groupNum}-guruh · {category.signs.length} ta · {category.range}
                </span>
              </span>
            </Link>
          ))}

          <Link
            to="/belgilar"
            className="surface-interactive group flex items-center gap-3 rounded-2xl border border-primary bg-primary p-3.5 text-primary-foreground hover:opacity-95"
          >
            <SignShapeIcon
              shape="all"
              className="size-11 rounded-xl bg-signal text-signal-foreground transition-transform duration-200 group-hover:scale-108 group-hover:rotate-3"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-display text-sm font-extrabold">
                Barcha belgilar
              </span>
              <span className="mt-0.5 block text-xs text-primary-foreground/75 tabular-nums">
                7 guruh · {TOTAL_ROAD_SIGNS} ta · qidiruv bilan
              </span>
            </span>
          </Link>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-extrabold lg:text-xl">Qanday yodlash kerak</h2>
        <div className="grid gap-3 lg:grid-cols-3 lg:gap-4">
          {STEPS.map((s, i) => (
            <Link
              key={s.to}
              to={s.to}
              style={{ animationDelay: `${i * 55}ms` }}
              className="surface-interactive animate-tile-enter group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-4 hover:border-primary/60"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-signal text-signal-foreground transition-transform duration-200 group-hover:scale-108 group-hover:-rotate-3">
                <s.icon className="size-6" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-muted-foreground">{s.step}</span>
                <span className="block font-display text-lg font-extrabold">{s.title}</span>
                <span className="block text-sm text-muted-foreground">{s.text}</span>
              </span>
              <ArrowRight className="size-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
