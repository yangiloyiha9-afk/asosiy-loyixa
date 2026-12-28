import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Lightbulb } from "lucide-react";

import { CatBadge, PageTitle, SignImage, chipClass } from "@/components/study-ui";
import { FIGURES, KEYWORD_SIGNS, LINES, SIGN_GROUPS, img } from "@/data/content";
import { TOTAL_ROAD_SIGNS } from "@/data/road-signs";

type Tab = "belgilar" | "kalit" | "raqamlar";
const TABS: { id: Tab; label: string }[] = [
  { id: "belgilar", label: "Belgilar" },
  { id: "kalit", label: "Kalit so‘zlar" },
  { id: "raqamlar", label: "Raqamlar" },
];

export const Route = createFileRoute("/organish")({
  validateSearch: (search: Record<string, unknown>): { bolim?: Tab } => {
    const v = search["bolim"];
    return v === "kalit" || v === "raqamlar" ? { bolim: v } : {};
  },
  head: () => ({
    meta: [
      { title: "O‘rganish — belgilar, kalit so‘zlar, raqamlar | Prava Dars" },
      { name: "description", content: "Yo‘l belgilarining nomlari, kalit so‘zlar va YHQdagi muhim raqamlar — yodlash qoidalari bilan." },
      { property: "og:title", content: "O‘rganish — belgilar, kalit so‘zlar, raqamlar | Prava Dars" },
      { property: "og:description", content: "Yo‘l belgilarining nomlari, kalit so‘zlar va YHQdagi muhim raqamlar — yodlash qoidalari bilan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Learn,
});

function Tip({ children }: { children: string }) {
  return (
    <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 rounded-xl bg-signal/35 p-3 text-sm leading-snug font-medium">
      <Lightbulb className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

function Signs() {
  return (
    <div className="space-y-8">
      <Link
        to="/belgilar"
        className="surface-interactive flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 hover:border-primary/60"
      >
        <div className="min-w-0">
          <p className="font-display text-base font-extrabold">
            Barcha {TOTAL_ROAD_SIGNS} ta yo‘l belgisi katalogi
          </p>
          <p className="text-sm text-muted-foreground">
            7 ta guruh, to‘liq qoidalar va raqam bo‘yicha qidiruv bilan.
          </p>
        </div>
        <span className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-signal px-4 text-sm font-bold text-signal-foreground whitespace-nowrap shrink-0">
          Katalogni ochish <ArrowRight className="size-4" />
        </span>
      </Link>

      {SIGN_GROUPS.map((g, i) => (
        <section key={g.title} className="space-y-3">
          <h2 className="flex items-baseline gap-2 text-lg font-extrabold">
            <span className="text-sm text-muted-foreground">{i + 1}.</span>
            {g.title}
          </h2>
          <Tip>{g.tip}</Tip>
          <ul className="grid gap-2 md:grid-cols-2 lg:gap-3 xl:grid-cols-3">
            {g.signs.map((x) => (
              <li
                key={x.num}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-border bg-card p-3"
              >
                <SignImage src={img(x.img)} alt={x.name} className="size-20" eager={i === 0} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-display text-sm font-extrabold">{x.num}</span>
                    <CatBadge cat={x.cat} />
                  </div>
                  <p className="mt-1 leading-snug font-bold">{x.name}</p>
                  <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{x.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Keywords() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Belgilar va kalit so‘zlar</h2>
        <Tip>Savolda shu belgi chiqsa, javoblar ichidan kalit so‘z qatnashgan variantni tanlang.</Tip>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3">
          {KEYWORD_SIGNS.map((x) => (
            <li key={x.num} className="flex flex-col rounded-2xl border border-border bg-card p-3">
              <SignImage src={img(x.img)} alt={x.name} className="mx-auto w-full max-w-28" eager />
              <p className="mt-2 text-center text-[11px] font-semibold text-muted-foreground">{x.num}</p>
              <p className="text-center font-display text-base leading-tight font-extrabold text-sign-red uppercase">
                {x.keyword}
              </p>
              {x.keywordNote ? (
                <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{x.keywordNote}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-extrabold">Tik chiziqlar</h2>
        <Tip>1-savol (chiziq tik holatda turibdi) → TIK. Qolgan barcha savollar → BOSHQA.</Tip>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3">
          {LINES.map((l, i) => (
            <li key={l.img} className="rounded-2xl border border-border bg-card p-3">
              <SignImage src={img(l.img)} alt={l.question} wide className="w-full" />
              <p className="mt-2 text-sm leading-snug text-muted-foreground">
                {i + 1}. {l.question}
              </p>
              <p className={`font-display text-xl font-extrabold ${l.keyword === "TIK" ? "text-success" : "text-sign-blue"}`}>
                {l.keyword}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Figures() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
      {FIGURES.map((sec) => (
        <section key={sec.title} className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="border-b border-border bg-secondary px-4 py-3">
            <h2 className="text-base font-extrabold">{sec.title}</h2>
            {sec.sub ? <p className="text-xs text-muted-foreground">{sec.sub}</p> : null}
          </div>
          <dl className="divide-y divide-border">
            {sec.rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5">
                <dt className="min-w-0 text-sm leading-snug">
                  {r.label}
                  {r.note ? <span className="block text-xs text-muted-foreground">{r.note}</span> : null}
                </dt>
                <dd className="max-w-40 text-right font-display text-sm leading-tight font-extrabold text-sign-blue">
                  {r.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

function Learn() {
  const tab = Route.useSearch().bolim ?? "belgilar";
  return (
    <div>
      <PageTitle title="O‘rganish" sub="Avval o‘qib chiqing, keyin kartochka va testga o‘ting." />
      <div className="sticky top-14 z-20 -mx-4 mb-5 flex gap-2 overflow-x-auto bg-background/95 px-4 py-2 backdrop-blur-md lg:top-16">
        {TABS.map((t) => (
          <Link
            key={t.id}
            to="/organish"
            search={t.id === "belgilar" ? {} : { bolim: t.id }}
            replace
            aria-current={tab === t.id ? "page" : undefined}
            className={chipClass(tab === t.id)}
          >
            {t.label}
          </Link>
        ))}
      </div>
      {tab === "belgilar" ? <Signs /> : tab === "kalit" ? <Keywords /> : <Figures />}
    </div>
  );
}
