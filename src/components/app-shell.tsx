import { Link, useRouterState } from "@tanstack/react-router";
import {
  AlertCircle,
  BookOpen,
  CalendarDays,
  Check,
  ClipboardCheck,
  FileText,
  Flower2,
  Gamepad2,
  Home,
  Layers,
  Leaf,
  Moon,
  ShieldCheck,
  Signpost,
  Snowflake,
  Sparkles,
  Sun,
  SunMedium,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { GlobalButtonEffects } from "@/components/motion-ui";
import { SeasonalAtmosphere } from "@/components/seasonal-atmosphere";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useMistakes } from "@/lib/mistakes";
import {
  SEASON_META,
  SEASON_ORDER,
  useSeason,
  type SeasonId,
  type SeasonPreference,
} from "@/lib/season";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const DESKTOP_NAV = [
  { to: "/", label: "Bosh sahifa", icon: Home },
  { to: "/organish", label: "O‘rganish", icon: BookOpen, featured: true },
  { to: "/biletlar", label: "Biletlar", icon: FileText },
  { to: "/real-imtihon", label: "Real imtihon", icon: ShieldCheck },
  { to: "/belgilar", label: "Belgilar", icon: Signpost },
  { to: "/trenajor", label: "Trenajor", icon: Gamepad2 },
  { to: "/kartochka", label: "Kartochkalar", icon: Layers },
  { to: "/test", label: "Test", icon: ClipboardCheck },
  { to: "/xatolar", label: "Xatolar", icon: AlertCircle },
] as const;

const MOBILE_NAV = [
  { to: "/", short: "Asosiy", icon: Home },
  { to: "/biletlar", short: "Biletlar", icon: FileText },
  { to: "/organish", short: "O‘rganish", icon: BookOpen, featured: true },
  { to: "/real-imtihon", short: "Imtihon", icon: ShieldCheck },
  { to: "/belgilar", short: "Belgilar", icon: Signpost },
] as const;

function SeasonIcon({ season, className = "size-4" }: { season: SeasonId | null; className?: string }) {
  if (season === "winter") return <Snowflake className={className} aria-hidden="true" />;
  if (season === "spring") return <Flower2 className={className} aria-hidden="true" />;
  if (season === "summer") return <SunMedium className={className} aria-hidden="true" />;
  if (season === "autumn") return <Leaf className={className} aria-hidden="true" />;
  return <Sparkles className={className} aria-hidden="true" />;
}

export function BrandMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <rect x="15" y="15" width="34" height="34" rx="5" transform="rotate(45 32 32)" className="fill-tile" />
      <rect x="20.5" y="20.5" width="23" height="23" rx="3" transform="rotate(45 32 32)" className="fill-signal" />
    </svg>
  );
}

function SeasonToggleButton() {
  const { preference, detectedSeason, activeSeason, setPreference } = useSeason();
  const [open, setOpen] = useState(false);

  const activeMeta = activeSeason ? SEASON_META[activeSeason] : null;
  const detectedMeta = SEASON_META[detectedSeason];

  const handleSelect = (next: SeasonPreference) => {
    setPreference(next);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`Fasl effekti: ${activeMeta ? activeMeta.label : "O‘chirilgan"}`}
          title={`Fasl: ${activeMeta ? activeMeta.label : "O‘chirilgan"}`}
          className={cn(
            "btn-press group relative inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-card shadow-xs hover:border-primary/70 hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            activeMeta ? activeMeta.accentClass : "text-muted-foreground",
          )}
        >
          <SeasonIcon
            season={activeSeason}
            className={cn(
              "size-4 transition-transform duration-300",
              activeSeason === "winter"
                ? "group-hover:rotate-45"
                : activeSeason === "spring"
                  ? "group-hover:scale-110 group-hover:-rotate-12"
                  : activeSeason === "summer"
                    ? "group-hover:rotate-45"
                    : "group-hover:-rotate-12",
            )}
          />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="w-64 rounded-2xl border border-border bg-popover/95 p-2 shadow-xl backdrop-blur-md">
        <div className="mb-1.5 flex items-center justify-between px-2.5 pt-1.5 pb-1">
          <div>
            <p className="font-display text-sm font-extrabold leading-none">Fasllar atmosferasi</p>
            <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
              <CalendarDays className="size-3" aria-hidden="true" />
              O‘zbekiston taqvimi
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleSelect("auto")}
          className={cn(
            "btn-press flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors",
            preference === "auto"
              ? "bg-primary text-primary-foreground"
              : "text-foreground hover:bg-secondary",
          )}
        >
          <span className="flex items-center gap-2">
            <Sparkles className="size-3.5" aria-hidden="true" />
            <span>
              Avtomatik
              <span
                className={cn(
                  "ml-1.5 font-normal",
                  preference === "auto" ? "text-primary-foreground/75" : "text-muted-foreground",
                )}
              >
                ({detectedMeta.label})
              </span>
            </span>
          </span>
          {preference === "auto" ? <Check className="size-3.5" aria-hidden="true" /> : null}
        </button>

        <div className="my-1.5 border-t border-border/70" />

        <div className="grid grid-cols-1 gap-0.5">
          {SEASON_ORDER.map((id) => {
            const meta = SEASON_META[id];
            const selected = preference === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={cn(
                  "btn-press flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors",
                  selected
                    ? "bg-secondary text-foreground ring-1 ring-primary/30"
                    : "text-foreground hover:bg-secondary/70",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "inline-flex size-6 items-center justify-center rounded-lg bg-background shadow-2xs",
                      meta.accentClass,
                    )}
                  >
                    <SeasonIcon season={id} className="size-3.5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="leading-tight">{meta.label}</span>
                    <span className="text-[10px] font-normal text-muted-foreground">
                      {meta.monthsLabel} · {meta.atmosphereLabel}
                    </span>
                  </span>
                </span>
                {selected ? <Check className="size-3.5 text-primary" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>

        <div className="mt-1.5 border-t border-border/70 pt-1.5">
          <button
            type="button"
            onClick={() => handleSelect("off")}
            className={cn(
              "btn-press flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
              preference === "off"
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
            )}
          >
            <span>Effektlarni o‘chirish</span>
            {preference === "off" ? <Check className="size-3.5 text-primary" aria-hidden="true" /> : null}
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function ThemeToggleButton() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Yorug‘ rejimga o‘tish" : "Qorong‘u rejimga o‘tish"}
      title={isDark ? "Yorug‘ rejim" : "Qorong‘u rejim"}
      className="btn-press group relative inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-card text-foreground shadow-xs hover:border-primary/70 hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <Moon
        className="size-4 transition-transform duration-200 group-hover:-rotate-12 dark:hidden"
        aria-hidden="true"
      />
      <Sun
        className="hidden size-4 text-signal transition-transform duration-200 group-hover:rotate-45 dark:block"
        aria-hidden="true"
      />
    </button>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isLoading = useRouterState({ select: (s) => s.isLoading });
  const { count: mistakesCount } = useMistakes();
  const { activeSeason } = useSeason();

  return (
    <div className="relative flex min-h-dvh flex-col bg-background transition-colors duration-500">
      <SeasonalAtmosphere season={activeSeason} />
      <GlobalButtonEffects />

      {isLoading ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] overflow-hidden bg-transparent"
        >
          <div className="animate-nav-progress h-full w-2/5 rounded-r-full bg-signal" />
        </div>
      ) : null}

      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/92 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-2 px-4 lg:h-16 lg:max-w-6xl lg:gap-3 lg:px-6 xl:px-8">
          <Link to="/" className="btn-press group flex min-w-0 shrink-0 items-center gap-2.5">
            <BrandMark className="size-8 shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3" />
            <span className="truncate font-display text-lg font-extrabold tracking-tight whitespace-nowrap">
              Prava Dars
            </span>
          </Link>

          <div className="flex items-center gap-1.5 lg:hidden">
            <Link
              to="/xatolar"
              activeOptions={{ exact: true, includeSearch: false }}
              className="btn-press inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 text-xs font-bold whitespace-nowrap text-foreground shadow-xs hover:border-primary"
              activeProps={{
                className: "border-primary bg-primary text-primary-foreground",
              }}
            >
              <AlertCircle className="size-4" aria-hidden="true" />
              <span>Xatolar</span>
              {mistakesCount > 0 ? (
                <span
                  key={mistakesCount}
                  className="animate-badge-bump inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[11px] font-extrabold text-destructive-foreground tabular-nums"
                >
                  {mistakesCount}
                </span>
              ) : null}
            </Link>
            <SeasonToggleButton />
            <ThemeToggleButton />
          </div>

          <nav aria-label="Asosiy menyu" className="hidden min-w-0 items-center gap-1 lg:flex">
            {DESKTOP_NAV.map((n) => {
              const isFeatured = "featured" in n && n.featured;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  activeOptions={{ exact: true, includeSearch: false }}
                  className={cn(
                    "btn-press inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors xl:px-3 xl:text-sm",
                    isFeatured
                      ? "border border-signal/65 bg-signal/20 font-bold text-foreground hover:bg-signal/35"
                      : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
                  )}
                  activeProps={{
                    className:
                      "border-transparent bg-primary text-primary-foreground shadow-sm hover:bg-primary hover:text-primary-foreground",
                  }}
                >
                  {isFeatured ? <n.icon className="size-4 shrink-0" aria-hidden="true" /> : null}
                  <span>{n.label}</span>
                  {n.to === "/xatolar" && mistakesCount > 0 ? (
                    <span
                      key={mistakesCount}
                      className="animate-badge-bump inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[11px] font-extrabold text-destructive-foreground tabular-nums"
                    >
                      {mistakesCount}
                    </span>
                  ) : null}
                </Link>
              );
            })}
            <span className="ml-1 inline-flex shrink-0 items-center gap-1.5 border-l border-border pl-2">
              <SeasonToggleButton />
              <ThemeToggleButton />
            </span>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 pt-5 pb-28 lg:max-w-6xl lg:px-8 lg:pt-8 lg:pb-12">
        <div key={pathname} className="animate-page-enter">
          {children}
        </div>
      </main>

      <footer className="relative z-10 hidden border-t border-border/70 bg-background/92 lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-8 py-5 text-xs text-muted-foreground">
          <span>Prava Dars · YHQ yo‘l belgilari va imtihonga tayyorgarlik</span>
          <div className="flex items-center gap-4">
            <Link to="/biletlar" className="transition-colors hover:text-foreground">
              Biletlar
            </Link>
            <Link to="/real-imtihon" className="transition-colors hover:text-foreground">
              Real imtihon
            </Link>
            <Link to="/xatolar" className="transition-colors hover:text-foreground">
              Xatolar{mistakesCount > 0 ? ` (${mistakesCount})` : ""}
            </Link>
            <Link to="/belgilar" className="transition-colors hover:text-foreground">
              Belgilar
            </Link>
            <Link to="/trenajor" className="transition-colors hover:text-foreground">
              Trenajor
            </Link>
            <Link to="/organish" className="transition-colors hover:text-foreground">
              O‘rganish
            </Link>
            <Link to="/kartochka" className="transition-colors hover:text-foreground">
              Kartochkalar
            </Link>
            <Link to="/test" className="transition-colors hover:text-foreground">
              Test
            </Link>
          </div>
        </div>
      </footer>

      <nav
        aria-label="Pastki menyu"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border/80 bg-card/94 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden"
      >
        <div className="mx-auto grid max-w-3xl grid-cols-5 px-1">
          {MOBILE_NAV.map((n) => {
            const isFeatured = "featured" in n && n.featured;
            return (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true, includeSearch: false }}
                className={cn(
                  "btn-press group flex min-w-0 flex-col items-center gap-1 py-2 text-[11px] font-semibold",
                  isFeatured ? "text-foreground" : "text-muted-foreground",
                )}
                activeProps={{ className: "text-foreground font-bold" }}
              >
                <span
                  className={cn(
                    "flex h-8 w-12 items-center justify-center rounded-full transition-[background-color,color,transform,box-shadow] duration-200 group-data-[status=active]:scale-105 group-data-[status=active]:bg-signal group-data-[status=active]:text-signal-foreground group-data-[status=active]:shadow-sm",
                    isFeatured && "border border-signal/70 bg-signal/22 text-foreground group-data-[status=active]:border-transparent",
                  )}
                >
                  <n.icon className="size-5 transition-transform duration-150 group-active:scale-90" />
                </span>
                <span className="w-full truncate text-center">{n.short}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
