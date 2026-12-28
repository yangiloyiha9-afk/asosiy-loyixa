import { LayoutGrid } from "lucide-react";
import { useState } from "react";

import type { SignShape, SignTone } from "@/data/road-signs";
import { cn } from "@/lib/utils";

export const SIGN_TONE_BG: Record<SignTone, string> = {
  red: "bg-sign-red/10",
  amber: "bg-sign-amber/15",
  blue: "bg-sign-blue/10",
  green: "bg-success/12",
  gray: "bg-secondary",
};

export function SignShapeIcon({
  shape,
  className = "size-8",
}: {
  shape: SignShape | "all";
  className?: string;
}) {
  if (shape === "all") {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground",
          className,
        )}
        aria-hidden="true"
      >
        <LayoutGrid className="size-4.5" />
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      {shape === "triangle" && (
        <>
          <path
            d="M20 5.5 35.5 33.5h-31z"
            fill="#ffffff"
            stroke="#d93832"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <rect x="18.6" y="15.5" width="2.8" height="9" rx="1.4" fill="#1d2433" />
          <circle cx="20" cy="28" r="1.6" fill="#1d2433" />
        </>
      )}
      {shape === "diamond" && (
        <>
          <rect
            x="8"
            y="8"
            width="24"
            height="24"
            rx="3.5"
            transform="rotate(45 20 20)"
            fill="#ffffff"
            stroke="#1d2433"
            strokeWidth="1.8"
          />
          <rect
            x="12"
            y="12"
            width="16"
            height="16"
            rx="2"
            transform="rotate(45 20 20)"
            fill="#f5c518"
          />
        </>
      )}
      {shape === "ring" && (
        <>
          <circle cx="20" cy="20" r="14.5" fill="#ffffff" stroke="#d93832" strokeWidth="4.2" />
          <line x1="11.5" y1="20" x2="28.5" y2="20" stroke="#1d2433" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}
      {shape === "circle" && (
        <>
          <circle cx="20" cy="20" r="15.5" fill="#1f63c6" />
          <path
            d="M20 11.5v17M20 11.5l-5.5 5.5M20 11.5l5.5 5.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {shape === "square" && (
        <>
          <rect x="5" y="5" width="30" height="30" rx="5" fill="#1f63c6" />
          <circle cx="20" cy="13.5" r="2.1" fill="#ffffff" />
          <rect x="18.2" y="18" width="3.6" height="10.5" rx="1.6" fill="#ffffff" />
        </>
      )}
      {shape === "service" && (
        <>
          <rect x="5" y="5" width="30" height="30" rx="5" fill="#1f63c6" />
          <rect x="9.5" y="9.5" width="21" height="21" rx="2.2" fill="#ffffff" />
          <path
            d="M20 13.8v12.4M13.8 20h12.4"
            stroke="#1e874b"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </>
      )}
      {shape === "plate" && (
        <>
          <rect
            x="4"
            y="10"
            width="32"
            height="20"
            rx="3.5"
            fill="#ffffff"
            stroke="#1d2433"
            strokeWidth="2.4"
          />
          <path
            d="M11 20h18M11 20l4-3.8M11 20l4 3.8M29 20l-4-3.8M29 20l-4 3.8"
            fill="none"
            stroke="#1d2433"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

export function CatalogSignImage({
  src,
  alt,
  num,
  shape,
  eager = false,
  className,
}: {
  src: string;
  alt: string;
  num: string;
  shape: SignShape;
  eager?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        "flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-tile p-2",
        className,
      )}
    >
      {failed ? (
        <div className="flex flex-col items-center justify-center gap-1 text-center">
          <SignShapeIcon shape={shape} className="size-10" />
          {num ? (
            <span className="font-display text-xs font-extrabold text-muted-foreground tabular-nums">
              {num}
            </span>
          ) : null}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}
