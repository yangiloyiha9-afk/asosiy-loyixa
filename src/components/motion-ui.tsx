import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

/**
 * Smooth animated circular score ring for exam and quiz result screens.
 */
export function ScoreRing({
  percent,
  passed,
  failedLabel,
  size = 132,
  strokeWidth = 10,
  className,
}: {
  percent: number;
  passed: boolean;
  failedLabel?: string | undefined;
  size?: number;
  strokeWidth?: number;
  className?: string | undefined;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const [drawn, setDrawn] = useState(0);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setDrawn(clamped);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [clamped]);

  const dashOffset = circumference * (1 - drawn / 100);

  return (
    <div
      className={cn("relative mx-auto inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-white/15"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className={cn(
            "transition-[stroke-dashoffset] duration-700 ease-out",
            failedLabel ? "text-destructive" : passed ? "text-signal" : "text-destructive",
          )}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-3xl leading-none font-extrabold tabular-nums text-white">
          {clamped}%
        </span>
        {failedLabel ? (
          <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/75">
            {failedLabel}
          </span>
        ) : null}
      </div>
    </div>
  );
}

const CONFETTI_COLORS = [
  "var(--signal)",
  "var(--success)",
  "#ffffff",
  "var(--sign-blue)",
  "#fbbf24",
] as const;

type Piece = {
  id: number;
  left: string;
  delay: string;
  duration: string;
  dx: string;
  rot: string;
  color: string;
  size: string;
};

/**
 * Lightweight, compositor-only celebratory burst shown once when passing an exam or finishing a deck.
 */
export function PassConfettiBurst({ active }: { active: boolean }) {
  const pieces = useMemo<Piece[]>(() => {
    const out: Piece[] = [];
    for (let i = 0; i < 26; i++) {
      const spread = (i / 25) * 100;
      const drift = ((i % 7) - 3) * 28;
      const rot = (i % 2 === 0 ? 1 : -1) * (180 + (i * 37) % 240);
      out.push({
        id: i,
        left: `${6 + spread * 0.88}%`,
        delay: `${(i % 6) * 55}ms`,
        duration: `${950 + (i % 5) * 160}ms`,
        dx: `${drift}px`,
        rot: `${rot}deg`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length] ?? "var(--signal)",
        size: i % 3 === 0 ? "8px" : "6px",
      });
    }
    return out;
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="confetti-layer pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animationDelay: p.delay,
              animationDuration: p.duration,
              "--dx": p.dx,
              "--rot": p.rot,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/**
 * Global non-invasive tactile ripple overlay for every button & interactive link.
 * Uses the compositor-backed Web Animations API and caps concurrent ripples to prevent lag on rapid taps.
 */
export function GlobalButtonEffects() {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const target = event.target as Element | null;
      const interactive = target?.closest(
        'button:not(:disabled), [role="button"]:not([aria-disabled="true"]), a.btn-press, a.cta-signal, a.surface-interactive',
      );
      if (!interactive) return;

      const host = layerRef.current;
      if (!host) return;

      while (host.childElementCount >= 4) {
        host.firstElementChild?.remove();
      }

      const rect = interactive.getBoundingClientRect();
      const size = Math.max(40, Math.min(92, Math.max(rect.width, rect.height) * 0.65));
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;

      const ring = document.createElement("span");
      ring.className = "global-btn-ring";
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;

      host.appendChild(ring);

      if (typeof ring.animate === "function") {
        const anim = ring.animate(
          [
            { opacity: 0.48, transform: "translate3d(-50%, -50%, 0) scale(0.32)" },
            { opacity: 0, transform: "translate3d(-50%, -50%, 0) scale(1.38)" },
          ],
          {
            duration: 380,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "forwards",
          },
        );
        anim.onfinish = () => ring.remove();
        anim.oncancel = () => ring.remove();
      } else {
        window.setTimeout(() => ring.remove(), 400);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="global-ripple-layer pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    />
  );
}
