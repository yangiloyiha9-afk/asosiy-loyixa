import { Link } from "@tanstack/react-router";

import { CATS, type Cat } from "@/data/content";
import { TOPICS, type TopicChoice } from "@/lib/quiz";
import { cn } from "@/lib/utils";

const TONE = {
  red: "bg-sign-red/10 text-sign-red",
  amber: "bg-sign-amber/15 text-sign-amber",
  blue: "bg-sign-blue/10 text-sign-blue",
  gray: "bg-muted text-muted-foreground",
} as const;

export function CatBadge({ cat }: { cat: Cat }) {
  const c = CATS[cat];
  return (
    <span className={cn("inline-block rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide", TONE[c.tone])}>
      {c.label}
    </span>
  );
}

export function SignImage({
  src,
  alt,
  wide = false,
  eager = false,
  className,
}: {
  src: string;
  alt: string;
  wide?: boolean;
  eager?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-tile p-1.5",
        wide ? "aspect-[16/9]" : "aspect-square",
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export const chipClass = (active: boolean) =>
  cn(
    "btn-press shrink-0 rounded-full border px-4 py-2 text-sm font-semibold",
    active
      ? "border-primary bg-primary text-primary-foreground"
      : "border-border bg-card text-muted-foreground hover:text-foreground",
  );

export function TopicChips({ to, value }: { to: "/test" | "/kartochka"; value: TopicChoice }) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Mavzu">
      {TOPICS.map((t) => (
        <Link
          key={t.id}
          to={to}
          search={t.id === "aralash" ? {} : { mavzu: t.id }}
          replace
          aria-current={value === t.id ? "true" : undefined}
          className={chipClass(value === t.id)}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}

export function PageTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-4">
      <h1 className="text-2xl font-extrabold sm:text-3xl">{title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
    </div>
  );
}
