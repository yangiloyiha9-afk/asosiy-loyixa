import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Lightbulb,
  Search,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  CatalogSignImage,
  SIGN_TONE_BG,
  SignShapeIcon,
} from "@/components/sign-shape-icon";
import { PageTitle } from "@/components/study-ui";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ALL_ROAD_SIGNS,
  SIGN_CATEGORIES,
  TOTAL_ROAD_SIGNS,
  getCategoryBySlug,
  parseCategorySlug,
  type CatalogSign,
  type SignCategory,
  type SignCategorySlug,
} from "@/data/road-signs";
import { cn } from "@/lib/utils";

type SelectedGroup = SignCategorySlug | "barchasi";
type EnrichedSign = CatalogSign & { category: SignCategory };

export const Route = createFileRoute("/belgilar")({
  validateSearch: (search: Record<string, unknown>): { guruh?: SignCategorySlug } => {
    const slug = parseCategorySlug(search["guruh"]);
    return slug === "barchasi" ? {} : { guruh: slug };
  },
  head: () => ({
    meta: [
      { title: "Yo‘l belgilari — 7 guruh, 269 ta belgi | Prava Dars" },
      {
        name: "description",
        content:
          "YHQ bo‘yicha barcha 269 ta yo‘l belgisi 7 guruhda: ogohlantiruvchi, imtiyozli, taqiqlovchi, buyuruvchi, axborot-ishora, servis va qo‘shimcha axborot belgilari.",
      },
      { property: "og:title", content: "Yo‘l belgilari — 7 guruh, 269 ta belgi | Prava Dars" },
      {
        property: "og:description",
        content:
          "YHQ bo‘yicha barcha 269 ta yo‘l belgisi 7 guruhda: rasmlari, nomlari va har bir guruh qanday amal qilishi haqidagi tushuntirish.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RoadSignsCatalog,
});

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .replace(/[‘’'`]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function SignCard({
  sign,
  category,
  eager = false,
  onSelect,
}: {
  sign: CatalogSign;
  category: SignCategory;
  eager?: boolean;
  onSelect: (entry: EnrichedSign) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect({ ...sign, category })}
      className="cv-auto surface-interactive group flex h-full w-full flex-col rounded-2xl border border-border bg-card p-3 text-left hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <CatalogSignImage
        src={sign.image}
        alt={sign.num ? `${sign.num} ${sign.name}` : sign.name}
        num={sign.num}
        shape={category.shape}
        eager={eager}
        className="mx-auto w-full max-w-36 transition-transform duration-150 group-hover:scale-[1.04]"
      />
      <div className="mt-3 flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
          <span className="font-display font-extrabold text-foreground">
            {sign.num || "Belgi"}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{category.shortTitle}</span>
        </div>
        <p className="mt-1 line-clamp-3 text-sm leading-snug font-semibold text-foreground">
          {sign.name}
        </p>
      </div>
    </button>
  );
}

function CategoryOverviewCard({
  category,
  active,
}: {
  category: SignCategory;
  active: boolean;
}) {
  return (
    <Link
      to="/belgilar"
      search={{ guruh: category.slug }}
      replace
      aria-current={active ? "page" : undefined}
      className={cn(
        "surface-interactive flex min-h-[76px] items-center gap-3 rounded-2xl border p-3 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-sm"
          : "border-border bg-card text-foreground hover:border-primary/60",
      )}
    >
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors",
          active ? "bg-white/95" : SIGN_TONE_BG[category.tone],
        )}
      >
        <SignShapeIcon shape={category.shape} className="size-7.5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-sm font-extrabold whitespace-nowrap">
          {category.shortTitle}
        </span>
        <span
          className={cn(
            "mt-0.5 block text-xs tabular-nums",
            active ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {category.signs.length} ta · {category.range}
        </span>
      </span>
    </Link>
  );
}

function RoadSignsCatalog() {
  const activeSlug: SelectedGroup = Route.useSearch().guruh ?? "barchasi";
  const activeCategory =
    activeSlug === "barchasi" ? undefined : getCategoryBySlug(activeSlug);

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<EnrichedSign | null>(null);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const normalizedQuery = normalizeSearch(query);

  const filteredList = useMemo<EnrichedSign[]>(() => {
    const source = activeCategory
      ? activeCategory.signs.map((sign) => ({ ...sign, category: activeCategory }))
      : ALL_ROAD_SIGNS;

    if (!normalizedQuery) return source;

    return source.filter((item) => {
      const hay = normalizeSearch(`${item.num} ${item.name} ${item.category.title}`);
      return hay.includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  const totalMatchesAcrossAll = useMemo(() => {
    if (!normalizedQuery || !activeCategory) return filteredList.length;
    return ALL_ROAD_SIGNS.filter((item) =>
      normalizeSearch(`${item.num} ${item.name} ${item.category.title}`).includes(
        normalizedQuery,
      ),
    ).length;
  }, [activeCategory, filteredList.length, normalizedQuery]);

  const selectedIndex = useMemo(() => {
    if (!selected) return -1;
    return filteredList.findIndex((item) => item.id === selected.id);
  }, [filteredList, selected]);

  const showPrev = () => {
    if (selectedIndex > 0) {
      const prev = filteredList[selectedIndex - 1];
      if (prev) setSelected(prev);
    }
  };

  const showNext = () => {
    if (selectedIndex >= 0 && selectedIndex < filteredList.length - 1) {
      const next = filteredList[selectedIndex + 1];
      if (next) setSelected(next);
    }
  };

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setSelected(null);
    setRulesOpen(false);
  }, [activeSlug]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta > 48) showPrev();
    else if (delta < -48) showNext();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <PageTitle
            title="Yo‘l belgilari"
            sub={`7 guruh · ${TOTAL_ROAD_SIGNS} ta belgi · YHQ 1-ilovasi`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Raqam yoki nom..."
              aria-label="Belgi raqami yoki nomi bo‘yicha qidirish"
              className="h-11 w-full rounded-xl border border-border bg-card pr-10 pl-10 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Qidiruvni tozalash"
                className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>

          <Link
            to="/trenajor"
            search={activeCategory ? { guruh: activeCategory.slug } : {}}
            className="btn-press inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-signal px-4 text-sm font-extrabold whitespace-nowrap text-signal-foreground hover:opacity-95"
          >
            <Gamepad2 className="size-4" aria-hidden="true" />
            Trenajor
          </Link>
        </div>
      </div>

      {/* 7 guruh va "Barchasi" tugmalari */}
      <nav
        aria-label="Yo‘l belgilari guruhlari"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-3"
      >
        <Link
          to="/belgilar"
          search={{}}
          replace
          aria-current={activeSlug === "barchasi" ? "page" : undefined}
          className={cn(
            "surface-interactive flex min-h-[76px] items-center gap-3 rounded-2xl border p-3 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            activeSlug === "barchasi"
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-card text-foreground hover:border-primary/60",
          )}
        >
          <SignShapeIcon
            shape="all"
            className={cn(
              "size-11 rounded-xl",
              activeSlug === "barchasi" ? "bg-signal text-signal-foreground" : "bg-secondary text-foreground",
            )}
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-display text-sm font-extrabold whitespace-nowrap">
              Barchasi
            </span>
            <span
              className={cn(
                "mt-0.5 block text-xs tabular-nums",
                activeSlug === "barchasi" ? "text-primary-foreground/75" : "text-muted-foreground",
              )}
            >
              7 guruh · {TOTAL_ROAD_SIGNS} ta
            </span>
          </span>
        </Link>

        {SIGN_CATEGORIES.map((category) => (
          <CategoryOverviewCard
            key={category.slug}
            category={category}
            active={activeSlug === category.slug}
          />
        ))}
      </nav>

      {/* Qidiruv natijasi */}
      {normalizedQuery ? (
        <section className="animate-page-enter space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <p className="text-sm text-muted-foreground tabular-nums">
              «<span className="font-semibold text-foreground">{query.trim()}</span>» bo‘yicha{" "}
              <span className="font-bold text-foreground">{filteredList.length} ta</span> belgi topildi
              {activeCategory ? ` · ${activeCategory.title}` : ""}
            </p>
            <div className="flex items-center gap-3">
              {activeCategory && totalMatchesAcrossAll > filteredList.length ? (
                <Link
                  to="/belgilar"
                  search={{}}
                  replace
                  className="text-sm font-semibold whitespace-nowrap text-sign-blue hover:underline"
                >
                  Barcha guruhlardan izlash ({totalMatchesAcrossAll})
                </Link>
              ) : null}
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-sm font-semibold whitespace-nowrap text-muted-foreground hover:text-foreground"
              >
                Tozalash
              </button>
            </div>
          </div>

          {filteredList.length > 0 ? (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:gap-3 xl:grid-cols-5">
              {filteredList.map((item, idx) => (
                <SignCard
                  key={item.id}
                  sign={item}
                  category={item.category}
                  eager={idx < 10}
                  onSelect={setSelected}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-8 text-center">
              <p className="font-display text-lg font-extrabold">Hech narsa topilmadi</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Boshqa raqam yoki so‘z bilan qidirib ko‘ring.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {activeCategory && totalMatchesAcrossAll > 0 ? (
                  <Link
                    to="/belgilar"
                    search={{}}
                    replace
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-signal px-4 text-sm font-bold text-signal-foreground transition-transform active:scale-95"
                  >
                    Barcha guruhlardan izlash ({totalMatchesAcrossAll})
                  </Link>
                ) : null}
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-background px-4 text-sm font-semibold transition-colors hover:border-primary"
                >
                  Qidiruvni tozalash
                </button>
              </div>
            </div>
          )}
        </section>
      ) : activeCategory ? (
        /* Tanlangan bitta guruh */
        <section key={activeCategory.slug} className="animate-page-enter space-y-6">
          <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 lg:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-xl",
                    SIGN_TONE_BG[activeCategory.tone],
                  )}
                >
                  <SignShapeIcon shape={activeCategory.shape} className="size-8" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {activeCategory.groupNum}-guruh · {activeCategory.range} ·{" "}
                    {activeCategory.signs.length} ta belgi
                  </p>
                  <h2 className="truncate text-lg font-extrabold sm:text-2xl">
                    {activeCategory.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setRulesOpen((v) => !v)}
                aria-expanded={rulesOpen}
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary md:hidden"
              >
                {rulesOpen ? "Yopish" : "Qoidalar"}
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform duration-150",
                    rulesOpen && "rotate-180",
                  )}
                />
              </button>
            </div>

            <div className={cn("mt-4 space-y-4 md:block", rulesOpen ? "block" : "hidden")}>
              <div className="max-w-[70ch] space-y-3 text-sm leading-relaxed text-foreground/85 sm:text-[15px]">
                {activeCategory.heading !== activeCategory.title ? (
                  <h3 className="font-display text-base font-bold text-foreground">
                    {activeCategory.heading}
                  </h3>
                ) : null}
                {activeCategory.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {activeCategory.tips.length > 0 ? (
                <div className="space-y-2">
                  {activeCategory.tips.map((tip, i) => (
                    <p
                      key={i}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 rounded-xl bg-signal/30 p-3 text-sm leading-snug font-medium text-foreground"
                    >
                      <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <span>{tip}</span>
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:gap-3 xl:grid-cols-5">
            {activeCategory.signs.map((sign, idx) => (
              <SignCard
                key={sign.id}
                sign={sign}
                category={activeCategory}
                eager={idx < 10}
                onSelect={setSelected}
              />
            ))}
          </div>

          {/* Keyingi / oldingi guruh tugmalari */}
          <div className="grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2">
            {(() => {
              const idx = SIGN_CATEGORIES.findIndex((c) => c.slug === activeCategory.slug);
              const prev = idx > 0 ? SIGN_CATEGORIES[idx - 1] : undefined;
              const next = idx < SIGN_CATEGORIES.length - 1 ? SIGN_CATEGORIES[idx + 1] : undefined;
              return (
                <>
                  {prev ? (
                    <Link
                      to="/belgilar"
                      search={{ guruh: prev.slug }}
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className="surface-interactive flex items-center gap-3 rounded-2xl border border-border bg-card p-4 hover:border-primary/60"
                    >
                      <ChevronLeft className="size-5 shrink-0 text-muted-foreground" />
                      <span
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-xl",
                          SIGN_TONE_BG[prev.tone],
                        )}
                      >
                        <SignShapeIcon shape={prev.shape} className="size-7" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-muted-foreground">Oldingi guruh</span>
                        <span className="block truncate font-display text-sm font-extrabold">
                          {prev.title}
                        </span>
                      </span>
                    </Link>
                  ) : (
                    <div className="hidden sm:block" />
                  )}
                  {next ? (
                    <Link
                      to="/belgilar"
                      search={{ guruh: next.slug }}
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className="surface-interactive flex items-center justify-end gap-3 rounded-2xl border border-border bg-card p-4 text-right hover:border-primary/60"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-muted-foreground">Keyingi guruh</span>
                        <span className="block truncate font-display text-sm font-extrabold">
                          {next.title}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-xl",
                          SIGN_TONE_BG[next.tone],
                        )}
                      >
                        <SignShapeIcon shape={next.shape} className="size-7" />
                      </span>
                      <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
                    </Link>
                  ) : null}
                </>
              );
            })()}
          </div>
        </section>
      ) : (
        /* Barcha 7 guruh ketma-ket */
        <div className="space-y-10">
          <div
            aria-label="Tez o‘tish"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0"
          >
            {SIGN_CATEGORIES.map((c) => (
              <a
                key={c.slug}
                href={`#${c.slug}`}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-semibold whitespace-nowrap text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <span className="tabular-nums text-foreground">{c.groupNum}.</span>
                {c.shortTitle}
              </a>
            ))}
          </div>

          {SIGN_CATEGORIES.map((category, groupIdx) => (
            <section
              key={category.slug}
              id={category.slug}
              className="scroll-mt-20 space-y-4 lg:scroll-mt-24"
            >
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-xl",
                      SIGN_TONE_BG[category.tone],
                    )}
                  >
                    <SignShapeIcon shape={category.shape} className="size-7.5" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-lg font-extrabold sm:text-xl">{category.title}</h2>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {category.groupNum}-guruh · {category.signs.length} ta belgi · {category.range}
                    </p>
                  </div>
                </div>
                <Link
                  to="/belgilar"
                  search={{ guruh: category.slug }}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-semibold whitespace-nowrap text-foreground transition-colors hover:border-primary active:scale-95"
                >
                  Qoida va batafsil <ArrowRight className="size-4" />
                </Link>
              </div>

              <p className="max-w-[70ch] text-sm text-muted-foreground">{category.summary}</p>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:gap-3 xl:grid-cols-5">
                {category.signs.map((sign, signIdx) => (
                  <SignCard
                    key={sign.id}
                    sign={sign}
                    category={category}
                    eager={groupIdx === 0 && signIdx < 10}
                    onSelect={setSelected}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Yuqoriga qaytish tugmasi */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Sahifa boshiga qaytish"
        className={cn(
          "fixed right-4 bottom-24 z-20 flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground active:scale-95 md:right-6 md:bottom-6",
          showTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="size-5" />
      </button>

      {/* Kattalashtirilgan belgi oynasi (telefonda chap/o‘ng surish ishlaydi) */}
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="max-w-[calc(100%-1.5rem)] rounded-3xl p-5 sm:max-w-md sm:p-6"
        >
          {selected ? (
            <div key={selected.id} className="animate-modal-item">
              <DialogHeader className="text-left">
                <p className="text-xs text-muted-foreground tabular-nums">
                  {selected.category.groupNum}-guruh · {selected.category.title}
                </p>
                <DialogTitle className="mt-1 font-display text-xl leading-snug font-extrabold">
                  {selected.num ? (
                    <span className="mr-2 tabular-nums">{selected.num}.</span>
                  ) : null}
                  {selected.name}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {selected.category.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="my-4 flex justify-center">
                <CatalogSignImage
                  src={selected.image}
                  alt={selected.num ? `${selected.num} ${selected.name}` : selected.name}
                  num={selected.num}
                  shape={selected.category.shape}
                  eager
                  className="size-52 p-4 sm:size-64"
                />
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={showPrev}
                  disabled={selectedIndex <= 0}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-semibold whitespace-nowrap transition-colors hover:border-primary active:scale-95 disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" /> Oldingi
                </button>
                <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                  {selectedIndex + 1} / {filteredList.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  disabled={selectedIndex < 0 || selectedIndex >= filteredList.length - 1}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-semibold whitespace-nowrap transition-colors hover:border-primary active:scale-95 disabled:opacity-40"
                >
                  Keyingi <ChevronRight className="size-4" />
                </button>
              </div>
              <p className="mt-2.5 text-center text-[11px] text-muted-foreground sm:hidden">
                Keyingi belgi uchun chapga yoki o‘ngga suring
              </p>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
