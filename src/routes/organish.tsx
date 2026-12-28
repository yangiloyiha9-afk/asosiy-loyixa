import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Eye,
  EyeOff,
  Hash,
  KeyRound,
  Layers,
  Lightbulb,
  Search,
  Signpost,
  X,
  ZoomIn,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { CatBadge, PageTitle, SignImage } from "@/components/study-ui";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FIGURES,
  KEYWORD_SIGNS,
  LINES,
  SIGN_GROUPS,
  img,
  type Cat,
} from "@/data/content";
import { TOTAL_ROAD_SIGNS } from "@/data/road-signs";
import { cn } from "@/lib/utils";

type Tab = "belgilar" | "kalit" | "raqamlar";

const TOTAL_LEARN_SIGNS = SIGN_GROUPS.reduce((sum, g) => sum + g.signs.length, 0);
const TOTAL_KEYWORDS = KEYWORD_SIGNS.length + LINES.length;
const TOTAL_FIGURES = FIGURES.reduce((sum, sec) => sum + sec.rows.length, 0);

const LEARNED_STORAGE_KEY = "prava_dars_organish_learned_v1";

type DetailSign = {
  num: string;
  name: string;
  desc: string;
  image: string;
  cat?: Cat | undefined;
  keyword?: string | undefined;
  wide?: boolean | undefined;
  learnKey?: string | undefined;
};

const TABS: { id: Tab; label: string; count: number; icon: typeof Signpost }[] = [
  { id: "belgilar", label: "Belgilar", count: TOTAL_LEARN_SIGNS, icon: Signpost },
  { id: "kalit", label: "Kalit so‘zlar", count: TOTAL_KEYWORDS, icon: KeyRound },
  { id: "raqamlar", label: "Raqamlar", count: TOTAL_FIGURES, icon: Hash },
];

export const Route = createFileRoute("/organish")({
  validateSearch: (search: Record<string, unknown>): { bolim?: Tab } => {
    const v = search["bolim"];
    return v === "kalit" || v === "raqamlar" ? { bolim: v } : {};
  },
  head: () => ({
    meta: [
      { title: "O‘rganish — belgilar, kalit so‘zlar, raqamlar | Prava Dars" },
      {
        name: "description",
        content:
          "Yo‘l belgilarining nomlari, kalit so‘zlar va YHQdagi muhim raqamlar — qidiruv, yodlash rejimi va qoidalar bilan.",
      },
      { property: "og:title", content: "O‘rganish — belgilar, kalit so‘zlar, raqamlar | Prava Dars" },
      {
        property: "og:description",
        content:
          "Yo‘l belgilarining nomlari, kalit so‘zlar va YHQdagi muhim raqamlar — qidiruv, yodlash rejimi va qoidalar bilan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Learn,
});

function loadLearnedSet(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(LEARNED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((v): v is string => typeof v === "string"));
  } catch {
    return new Set();
  }
}

function saveLearnedSet(next: Set<string>): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LEARNED_STORAGE_KEY, JSON.stringify([...next]));
  } catch {
    // ignore storage errors
  }
}

function Tip({ children }: { children: string }) {
  return (
    <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 rounded-2xl border border-signal/40 bg-signal/22 p-3 text-sm leading-snug font-medium text-foreground">
      <Lightbulb className="mt-0.5 size-4 shrink-0 text-sign-amber" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
}) {
  return (
    <div className="relative flex-1">
      <Search
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-2xl border border-border bg-card pr-10 pl-10 text-sm font-medium text-foreground shadow-2xs transition-colors outline-none placeholder:text-muted-foreground/80 focus:border-primary focus:ring-2 focus:ring-ring/25"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Qidiruvni tozalash"
          className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

function PracticeFooter({
  title,
  topic,
  showCatalog = false,
}: {
  title: string;
  topic: "belgi" | "kalit" | "raqam";
  showCatalog?: boolean;
}) {
  return (
    <section className="hero-road-surface overflow-hidden rounded-3xl bg-primary p-5 text-primary-foreground shadow-sm sm:p-6">
      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold tracking-wider text-signal uppercase">
            Keyingi qadam
          </p>
          <h3 className="mt-1 font-display text-lg font-extrabold sm:text-xl">
            {title}
          </h3>
          <p className="mt-1 text-sm text-primary-foreground/75">
            O‘qiganlaringizni kartochka va tezkor test orqali mustahkamlang.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/kartochka"
            search={{ mavzu: topic }}
            className="cta-signal inline-flex h-11 items-center gap-2 rounded-2xl bg-signal px-4 text-sm font-extrabold whitespace-nowrap text-signal-foreground"
          >
            <Layers className="size-4" aria-hidden="true" />
            Kartochkalar
          </Link>
          <Link
            to="/test"
            search={{ mavzu: topic }}
            className="btn-press inline-flex h-11 items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 text-sm font-bold whitespace-nowrap text-white hover:bg-white/18"
          >
            <ClipboardCheck className="size-4" aria-hidden="true" />
            Test yechish
          </Link>
          {showCatalog ? (
            <Link
              to="/belgilar"
              className="btn-press inline-flex h-11 items-center gap-1.5 rounded-2xl border border-white/20 bg-white/10 px-4 text-sm font-bold whitespace-nowrap text-white hover:bg-white/18"
            >
              {TOTAL_ROAD_SIGNS} ta belgi
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function ProgressStrip({
  learned,
  total,
  label,
}: {
  learned: number;
  total: number;
  label: string;
}) {
  const pct = total > 0 ? Math.round((learned / total) * 100) : 0;
  return (
    <div className="rounded-2xl border border-border bg-card p-3.5 shadow-2xs">
      <div className="flex items-center justify-between gap-2 text-xs font-bold">
        <span className="text-foreground">{label}</span>
        <span className="text-muted-foreground tabular-nums">
          {learned}/{total} · <span className="text-success">{pct}%</span>
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-success transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function Signs({
  learnedSet,
  onToggleLearned,
  onOpenDetail,
}: {
  learnedSet: Set<string>;
  onToggleLearned: (key: string) => void;
  onOpenDetail: (sign: DetailSign) => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [onlyUnlearned, setOnlyUnlearned] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const learnedCount = useMemo(() => {
    let count = 0;
    for (const g of SIGN_GROUPS) {
      for (const s of g.signs) {
        if (learnedSet.has(`sign:${s.num}`)) count++;
      }
    }
    return count;
  }, [learnedSet]);

  const filteredGroups = useMemo(() => {
    return SIGN_GROUPS.filter((g) => selectedGroup === "all" || g.title === selectedGroup)
      .map((g) => {
        const signs = g.signs.filter((s) => {
          if (onlyUnlearned && learnedSet.has(`sign:${s.num}`)) return false;
          if (!normalizedQuery) return true;
          return (
            s.num.toLowerCase().includes(normalizedQuery) ||
            s.name.toLowerCase().includes(normalizedQuery) ||
            s.desc.toLowerCase().includes(normalizedQuery) ||
            g.title.toLowerCase().includes(normalizedQuery)
          );
        });
        return { ...g, signs };
      })
      .filter((g) => g.signs.length > 0);
  }, [learnedSet, normalizedQuery, onlyUnlearned, selectedGroup]);

  return (
    <div className="space-y-5">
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
        <span className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-signal px-4 text-sm font-bold whitespace-nowrap text-signal-foreground">
          Katalogni ochish <ArrowRight className="size-4" aria-hidden="true" />
        </span>
      </Link>

      <ProgressStrip
        learned={learnedCount}
        total={TOTAL_LEARN_SIGNS}
        label="O‘rganilgan belgilar"
      />

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Belgi raqami yoki nomini qidiring (masalan: 3.27, to‘xtash)"
        />
        <button
          type="button"
          onClick={() => setOnlyUnlearned((v) => !v)}
          aria-pressed={onlyUnlearned}
          className={cn(
            "btn-press inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-2xl border px-4 text-xs font-bold whitespace-nowrap",
            onlyUnlearned
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:border-primary/60",
          )}
        >
          <Check className="size-3.5" aria-hidden="true" />
          Faqat o‘rganilmagan
        </button>
      </div>

      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button
          type="button"
          onClick={() => setSelectedGroup("all")}
          className={cn(
            "btn-press shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold whitespace-nowrap",
            selectedGroup === "all"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground hover:text-foreground",
          )}
        >
          Barcha guruhlar ({SIGN_GROUPS.length})
        </button>
        {SIGN_GROUPS.map((g, i) => {
          const active = selectedGroup === g.title;
          return (
            <button
              key={g.title}
              type="button"
              onClick={() => setSelectedGroup(g.title)}
              className={cn(
                "btn-press shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {i + 1}. {g.title}
            </button>
          );
        })}
      </div>

      {filteredGroups.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-8 text-center">
          <p className="font-display text-base font-extrabold">Hech narsa topilmadi</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Qidiruv so‘zini yoki guruh filtrini o‘zgartirib ko‘ring.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedGroup("all");
              setOnlyUnlearned(false);
            }}
            className="btn-press mt-4 inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground"
          >
            Filtrni tozalash
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredGroups.map((g) => {
            const origIdx = SIGN_GROUPS.findIndex((item) => item.title === g.title);
            return (
              <section key={g.title} className="space-y-3">
                <h2 className="flex items-baseline gap-2 text-lg font-extrabold">
                  <span className="text-sm text-muted-foreground">{origIdx + 1}.</span>
                  {g.title}
                  <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                    ({g.signs.length})
                  </span>
                </h2>
                <Tip>{g.tip}</Tip>
                <ul className="grid gap-2.5 md:grid-cols-2 lg:gap-3 xl:grid-cols-3">
                  {g.signs.map((x) => {
                    const key = `sign:${x.num}`;
                    const learned = learnedSet.has(key);
                    return (
                      <li
                        key={x.num}
                        className={cn(
                          "cv-auto relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border bg-card p-3 transition-colors",
                          learned
                            ? "border-success/55 bg-success/[0.04]"
                            : "border-border hover:border-primary/45",
                        )}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            onOpenDetail({
                              num: x.num,
                              name: x.name,
                              desc: x.desc,
                              cat: x.cat,
                              image: img(x.img),
                              learnKey: key,
                            })
                          }
                          title="Kattalashtirib ko‘rish"
                          className="group relative rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        >
                          <SignImage
                            src={img(x.img)}
                            alt={x.name}
                            className="size-20"
                            eager={origIdx === 0}
                          />
                          <span
                            className="absolute right-1 bottom-1 flex size-6 items-center justify-center rounded-lg bg-background/90 text-foreground opacity-0 shadow-xs transition-opacity group-hover:opacity-100"
                            aria-hidden="true"
                          >
                            <ZoomIn className="size-3.5" />
                          </span>
                        </button>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="font-display text-sm font-extrabold">{x.num}</span>
                            <CatBadge cat={x.cat} />
                          </div>
                          <p className="mt-1 leading-snug font-bold">{x.name}</p>
                          <p className="mt-0.5 text-sm leading-snug text-muted-foreground">
                            {x.desc}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleLearned(key)}
                          aria-label={learned ? "O‘rganilgan belgisini olish" : "O‘rgandim deb belgilash"}
                          aria-pressed={learned}
                          title={learned ? "O‘rganilgan" : "O‘rgandim"}
                          className={cn(
                            "btn-press grid size-9 shrink-0 place-items-center self-start rounded-xl border transition-colors",
                            learned
                              ? "border-success bg-success text-white"
                              : "border-border bg-background text-muted-foreground hover:border-success/60 hover:text-success",
                          )}
                        >
                          <Check className="size-4 stroke-[2.5]" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      <PracticeFooter
        title="Belgilarni tez yodlab oling"
        topic="belgi"
        showCatalog
      />
    </div>
  );
}

function Keywords({
  learnedSet,
  onToggleLearned,
  onOpenDetail,
}: {
  learnedSet: Set<string>;
  onToggleLearned: (key: string) => void;
  onOpenDetail: (sign: DetailSign) => void;
}) {
  const [query, setQuery] = useState("");
  const [hideAnswers, setHideAnswers] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());
  const normalizedQuery = query.trim().toLowerCase();

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleHideMode = () => {
    setHideAnswers((v) => !v);
    setRevealedIds(new Set());
  };

  const learnedCount = useMemo(() => {
    let count = 0;
    for (const s of KEYWORD_SIGNS) {
      if (learnedSet.has(`kw:${s.num}`)) count++;
    }
    return count;
  }, [learnedSet]);

  const filteredSigns = useMemo(() => {
    if (!normalizedQuery) return KEYWORD_SIGNS;
    return KEYWORD_SIGNS.filter(
      (s) =>
        s.num.toLowerCase().includes(normalizedQuery) ||
        s.name.toLowerCase().includes(normalizedQuery) ||
        (s.keyword?.toLowerCase().includes(normalizedQuery) ?? false) ||
        (s.keywordNote?.toLowerCase().includes(normalizedQuery) ?? false),
    );
  }, [normalizedQuery]);

  const filteredLines = useMemo(() => {
    if (!normalizedQuery) return LINES;
    return LINES.filter(
      (l) =>
        l.question.toLowerCase().includes(normalizedQuery) ||
        l.keyword.toLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  return (
    <div className="space-y-6">
      <ProgressStrip
        learned={learnedCount}
        total={KEYWORD_SIGNS.length}
        label="O‘rganilgan kalit so‘zlar"
      />

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Kalit so‘z yoki belgi raqamini qidiring..."
        />
        <button
          type="button"
          onClick={toggleHideMode}
          aria-pressed={hideAnswers}
          className={cn(
            "btn-press inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-2xl border px-4 text-xs font-bold whitespace-nowrap",
            hideAnswers
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:border-primary/60",
          )}
        >
          {hideAnswers ? (
            <>
              <Eye className="size-4" aria-hidden="true" />
              Javoblarni ko‘rsatish
            </>
          ) : (
            <>
              <EyeOff className="size-4" aria-hidden="true" />
              O‘zingizni sinang
            </>
          )}
        </button>
      </div>

      {filteredSigns.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold">Belgilar va kalit so‘zlar</h2>
          <Tip>
            {hideAnswers
              ? "Har bir kartochkani bosib, kalit so‘zni tekshiring."
              : "Savolda shu belgi chiqsa, javoblar ichidan kalit so‘z qatnashgan variantni tanlang."}
          </Tip>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3">
            {filteredSigns.map((x) => {
              const learnKey = `kw:${x.num}`;
              const learned = learnedSet.has(learnKey);
              const hidden = hideAnswers && !revealedIds.has(learnKey);
              return (
                <li
                  key={x.num}
                  className={cn(
                    "relative flex flex-col rounded-2xl border bg-card p-3 transition-colors",
                    learned
                      ? "border-success/55 bg-success/[0.04]"
                      : "border-border hover:border-primary/45",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => onToggleLearned(learnKey)}
                    aria-label={learned ? "O‘rganilgan belgisini olish" : "O‘rgandim deb belgilash"}
                    aria-pressed={learned}
                    className={cn(
                      "btn-press absolute top-2 right-2 z-10 grid size-7 place-items-center rounded-lg border",
                      learned
                        ? "border-success bg-success text-white"
                        : "border-border bg-background/90 text-muted-foreground hover:text-success",
                    )}
                  >
                    <Check className="size-3.5 stroke-[2.5]" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      hideAnswers
                        ? toggleReveal(learnKey)
                        : onOpenDetail({
                            num: x.num,
                            name: x.name,
                            desc: x.keywordNote ?? x.desc,
                            cat: x.cat,
                            keyword: x.keyword,
                            image: img(x.img),
                            learnKey,
                          })
                    }
                    className="flex flex-1 flex-col text-left focus-visible:outline-none"
                  >
                    <SignImage
                      src={img(x.img)}
                      alt={x.name}
                      className="mx-auto w-full max-w-28"
                      eager
                    />
                    <p className="mt-2 text-center text-[11px] font-semibold text-muted-foreground">
                      {x.num}
                    </p>
                    {hidden ? (
                      <div className="mt-1 flex flex-1 items-center justify-center rounded-xl bg-secondary px-2 py-2 text-center text-xs font-bold text-muted-foreground">
                        Ko‘rish uchun bosing
                      </div>
                    ) : (
                      <>
                        <p className="mt-0.5 text-center font-display text-base leading-tight font-extrabold text-sign-red uppercase">
                          {x.keyword}
                        </p>
                        {x.keywordNote ? (
                          <p className="mt-1.5 text-center text-[11px] leading-snug text-muted-foreground">
                            {x.keywordNote}
                          </p>
                        ) : null}
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {filteredLines.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold">Tik chiziqlar</h2>
          <Tip>1-savol (chiziq tik holatda turibdi) → TIK. Qolgan barcha savollar → BOSHQA.</Tip>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3">
            {filteredLines.map((l, i) => {
              const id = `line:${l.img}`;
              const hidden = hideAnswers && !revealedIds.has(id);
              return (
                <li key={l.img} className="rounded-2xl border border-border bg-card p-3">
                  <button
                    type="button"
                    onClick={() =>
                      hideAnswers
                        ? toggleReveal(id)
                        : onOpenDetail({
                            num: `${i + 1}-holat`,
                            name: l.question,
                            desc:
                              l.keyword === "TIK"
                                ? "Chiziq tik holatda turibdi — javobda TIK so‘zini tanlang."
                                : "Qolgan barcha holatlarda — BOSHQA javobini tanlang.",
                            keyword: l.keyword,
                            image: img(l.img),
                            wide: true,
                          })
                    }
                    className="w-full text-left focus-visible:outline-none"
                  >
                    <SignImage src={img(l.img)} alt={l.question} wide className="w-full" />
                    <p className="mt-2 text-sm leading-snug text-muted-foreground">
                      {i + 1}. {l.question}
                    </p>
                    {hidden ? (
                      <span className="mt-2 inline-flex rounded-lg bg-secondary px-3 py-1 text-xs font-bold text-muted-foreground">
                        Ko‘rish uchun bosing
                      </span>
                    ) : (
                      <p
                        className={cn(
                          "mt-1 font-display text-xl font-extrabold",
                          l.keyword === "TIK" ? "text-success" : "text-sign-blue",
                        )}
                      >
                        {l.keyword}
                      </p>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {filteredSigns.length === 0 && filteredLines.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-8 text-center">
          <p className="font-display text-base font-extrabold">Kalit so‘z topilmadi</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="btn-press mt-3 inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground"
          >
            Tozalash
          </button>
        </div>
      ) : null}

      <PracticeFooter title="Kalit so‘zlarni mustahkamlang" topic="kalit" />
    </div>
  );
}

function Figures() {
  const [query, setQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState<string>("all");
  const [hideValues, setHideValues] = useState(false);
  const [revealedRows, setRevealedRows] = useState<Set<string>>(() => new Set());

  const normalizedQuery = query.trim().toLowerCase();

  const toggleReveal = (rowKey: string) => {
    setRevealedRows((prev) => {
      const next = new Set(prev);
      if (next.has(rowKey)) next.delete(rowKey);
      else next.add(rowKey);
      return next;
    });
  };

  const toggleHideMode = () => {
    setHideValues((v) => !v);
    setRevealedRows(new Set());
  };

  const filteredSections = useMemo(() => {
    return FIGURES.filter((sec) => selectedSection === "all" || sec.title === selectedSection)
      .map((sec) => {
        const rows = sec.rows.filter((r) => {
          if (!normalizedQuery) return true;
          return (
            r.label.toLowerCase().includes(normalizedQuery) ||
            r.value.toLowerCase().includes(normalizedQuery) ||
            (r.note?.toLowerCase().includes(normalizedQuery) ?? false) ||
            sec.title.toLowerCase().includes(normalizedQuery)
          );
        });
        return { ...sec, rows };
      })
      .filter((sec) => sec.rows.length > 0);
  }, [normalizedQuery, selectedSection]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Tezlik, masofa yoki qoidani qidiring (masalan: 60, 25 m)"
        />
        <button
          type="button"
          onClick={toggleHideMode}
          aria-pressed={hideValues}
          className={cn(
            "btn-press inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-2xl border px-4 text-xs font-bold whitespace-nowrap",
            hideValues
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:border-primary/60",
          )}
        >
          {hideValues ? (
            <>
              <Eye className="size-4" aria-hidden="true" />
              Qiymatlarni ko‘rsatish
            </>
          ) : (
            <>
              <EyeOff className="size-4" aria-hidden="true" />
              O‘zingizni sinang
            </>
          )}
        </button>
      </div>

      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button
          type="button"
          onClick={() => setSelectedSection("all")}
          className={cn(
            "btn-press shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold whitespace-nowrap",
            selectedSection === "all"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground hover:text-foreground",
          )}
        >
          Hammasi ({TOTAL_FIGURES})
        </button>
        {FIGURES.map((sec) => {
          const active = selectedSection === sec.title;
          return (
            <button
              key={sec.title}
              type="button"
              onClick={() => setSelectedSection(sec.title)}
              className={cn(
                "btn-press shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {sec.title}
            </button>
          );
        })}
      </div>

      {hideValues ? (
        <Tip>Qatorni bosib, yashirilgan raqam yoki javobni tekshiring.</Tip>
      ) : null}

      {filteredSections.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-8 text-center">
          <p className="font-display text-base font-extrabold">Hech narsa topilmadi</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedSection("all");
            }}
            className="btn-press mt-3 inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground"
          >
            Filtrni tozalash
          </button>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2 lg:items-start lg:gap-5">
          {filteredSections.map((sec) => (
            <section
              key={sec.title}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2 border-b border-border bg-secondary/75 px-4 py-3">
                <div>
                  <h2 className="text-base font-extrabold">{sec.title}</h2>
                  {sec.sub ? <p className="text-xs text-muted-foreground">{sec.sub}</p> : null}
                </div>
                <span className="text-xs font-bold text-muted-foreground tabular-nums">
                  {sec.rows.length} ta
                </span>
              </div>
              <dl className="divide-y divide-border/80">
                {sec.rows.map((r) => {
                  const rowKey = `${sec.title}:${r.label}`;
                  const hidden = hideValues && !revealedRows.has(rowKey);
                  return (
                    <button
                      key={rowKey}
                      type="button"
                      onClick={() => hideValues && toggleReveal(rowKey)}
                      className={cn(
                        "grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 text-left transition-colors",
                        hideValues ? "cursor-pointer hover:bg-secondary/50" : "cursor-default",
                      )}
                    >
                      <dt className="min-w-0 text-sm leading-snug text-foreground">
                        {r.label}
                        {r.note ? (
                          <span className="mt-0.5 block text-xs text-muted-foreground">
                            {r.note}
                          </span>
                        ) : null}
                      </dt>
                      <dd className="max-w-44 text-right font-display text-sm leading-tight font-extrabold">
                        {hidden ? (
                          <span className="inline-flex rounded-lg bg-secondary px-2.5 py-1 text-xs font-bold text-muted-foreground">
                            Ko‘rish
                          </span>
                        ) : (
                          <span className="text-sign-blue">{r.value}</span>
                        )}
                      </dd>
                    </button>
                  );
                })}
              </dl>
            </section>
          ))}
        </div>
      )}

      <PracticeFooter title="Raqamlarni yodda saqlang" topic="raqam" />
    </div>
  );
}

function Learn() {
  const tab = Route.useSearch().bolim ?? "belgilar";
  const [learnedSet, setLearnedSet] = useState<Set<string>>(() => new Set());
  const [detailSign, setDetailSign] = useState<DetailSign | null>(null);

  useEffect(() => {
    setLearnedSet(loadLearnedSet());
  }, []);

  const toggleLearned = (key: string) => {
    setLearnedSet((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      saveLearnedSet(next);
      return next;
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <PageTitle
          title="O‘rganish"
          sub="Belgilar, kalit so‘zlar va muhim YHQ raqamlari — qidirish va o‘zini sinash bilan."
        />
        <span className="mb-4 hidden items-center gap-1.5 rounded-full bg-signal/25 px-3 py-1.5 text-xs font-bold text-foreground sm:inline-flex">
          <BookOpen className="size-3.5" aria-hidden="true" />
          3 ta bo‘lim
        </span>
      </div>

      <div className="sticky top-14 z-20 -mx-4 border-b border-border/60 bg-background/92 px-4 py-2.5 backdrop-blur-sm lg:top-16 lg:mx-0 lg:rounded-2xl lg:border lg:bg-card/90 lg:px-2 lg:py-2">
        <div className="grid grid-cols-3 gap-2">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <Link
                key={t.id}
                to="/organish"
                search={t.id === "belgilar" ? {} : { bolim: t.id }}
                replace
                aria-current={active ? "page" : undefined}
                className={cn(
                  "btn-press flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-bold transition-colors sm:gap-2 sm:text-sm",
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-xs"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground lg:border-transparent lg:bg-transparent lg:hover:bg-secondary/70",
                )}
              >
                <t.icon className="size-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{t.label}</span>
                <span
                  className={cn(
                    "hidden text-[11px] font-semibold tabular-nums sm:inline",
                    active ? "text-primary-foreground/75" : "text-muted-foreground",
                  )}
                >
                  {t.count}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {tab === "belgilar" ? (
        <Signs
          learnedSet={learnedSet}
          onToggleLearned={toggleLearned}
          onOpenDetail={setDetailSign}
        />
      ) : tab === "kalit" ? (
        <Keywords
          learnedSet={learnedSet}
          onToggleLearned={toggleLearned}
          onOpenDetail={setDetailSign}
        />
      ) : (
        <Figures />
      )}

      <Dialog open={detailSign !== null} onOpenChange={(open) => !open && setDetailSign(null)}>
        <DialogContent className="max-w-[calc(100%-1.5rem)] rounded-3xl p-5 sm:max-w-md">
          {detailSign ? (
            <div className="space-y-4">
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-extrabold text-muted-foreground">
                    {detailSign.num}
                  </span>
                  {detailSign.cat ? <CatBadge cat={detailSign.cat} /> : null}
                </div>
                <DialogTitle className="font-display text-left text-xl leading-snug font-extrabold">
                  {detailSign.name}
                </DialogTitle>
              </DialogHeader>
              <SignImage
                src={detailSign.image}
                alt={detailSign.name}
                wide={Boolean(detailSign.wide)}
                eager
                className={cn("mx-auto", detailSign.wide ? "w-full" : "size-48")}
              />
              {detailSign.keyword ? (
                <p className="rounded-xl bg-signal/25 px-3 py-2 text-center font-display text-lg font-extrabold text-sign-red uppercase">
                  Kalit so‘z: {detailSign.keyword}
                </p>
              ) : null}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {detailSign.desc}
              </p>
              {detailSign.learnKey ? (
                <button
                  type="button"
                  onClick={() => toggleLearned(detailSign.learnKey!)}
                  className={cn(
                    "btn-press flex h-11 w-full items-center justify-center gap-2 rounded-2xl text-sm font-extrabold",
                    learnedSet.has(detailSign.learnKey)
                      ? "bg-success text-white"
                      : "bg-primary text-primary-foreground",
                  )}
                >
                  <Check className="size-4 stroke-[2.5]" aria-hidden="true" />
                  {learnedSet.has(detailSign.learnKey)
                    ? "O‘rganilgan"
                    : "O‘rgandim deb belgilash"}
                </button>
              ) : null}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
