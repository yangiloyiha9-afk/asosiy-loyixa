import { useEffect, useRef } from "react";

import type { SeasonId } from "@/lib/season";

interface Particle {
  x: number;
  y: number;
  size: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rot: number;
  rotSpeed: number;
  alpha: number;
  variant: number;
}

const SEASON_PARTICLE_COUNT: Record<SeasonId, number> = {
  winter: 38,
  spring: 22,
  summer: 20,
  autumn: 20,
};

function createParticle(width: number, height: number, season: SeasonId, randomY: boolean): Particle {
  const depth = Math.random(); // 0 = far, 1 = near
  const isSummer = season === "summer";
  const baseSize =
    season === "winter"
      ? 2.2 + depth * 5.4
      : season === "summer"
        ? 2.5 + depth * 6.5
        : 5 + depth * 6.5;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : isSummer ? height + 16 : -18 - Math.random() * 40,
    size: baseSize,
    vy: isSummer ? -(10 + depth * 18) : season === "winter" ? 22 + depth * 42 : 28 + depth * 38,
    swayAmp: 12 + depth * 28,
    swayFreq: 0.45 + Math.random() * 0.85,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 1.4,
    alpha: season === "winter" ? 0.35 + depth * 0.55 : season === "summer" ? 0.25 + depth * 0.48 : 0.48 + depth * 0.42,
    variant: Math.floor(Math.random() * 3),
  };
}

function drawSnowflake(ctx: CanvasRenderingContext2D, p: Particle, isDark: boolean) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.globalAlpha = p.alpha;
  const color = isDark ? "#e6f3ff" : "#5ea8dc";

  if (p.variant === 0) {
    // Soft dot flake — cheapest and looks silky at depth
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Crisp 6-point crystal
    ctx.rotate(p.rot);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(0.9, p.size * 0.16);
    ctx.lineCap = "round";
    const r = p.size;
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3;
      const dx = Math.cos(a) * r;
      const dy = Math.sin(a) * r;
      ctx.moveTo(-dx, -dy);
      ctx.lineTo(dx, dy);
    }
    ctx.stroke();

    if (p.variant === 2 && p.size > 4.2) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const bx = Math.cos(a) * (r * 0.6);
        const by = Math.sin(a) * (r * 0.6);
        const left = a - 0.55;
        const right = a + 0.55;
        const tip = r * 0.34;
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(left) * tip, by + Math.sin(left) * tip);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(right) * tip, by + Math.sin(right) * tip);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Particle) {
  const colors = ["#f9a8d4", "#fbcfe8", "#f472b6"];
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = colors[p.variant % colors.length]!;
  const s = p.size;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.85, -s * 0.45, s * 0.85, s * 0.65, 0, s);
  ctx.bezierCurveTo(-s * 0.85, s * 0.65, -s * 0.85, -s * 0.45, 0, -s);
  ctx.fill();
  ctx.restore();
}

function drawLeaf(ctx: CanvasRenderingContext2D, p: Particle) {
  const colors = ["#ea580c", "#f59e0b", "#dc2626"];
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = colors[p.variant % colors.length]!;
  const s = p.size;
  ctx.beginPath();
  ctx.moveTo(0, -s * 1.15);
  ctx.quadraticCurveTo(s * 0.95, -s * 0.25, s * 0.55, s * 0.72);
  ctx.lineTo(0, s);
  ctx.lineTo(-s * 0.55, s * 0.72);
  ctx.quadraticCurveTo(-s * 0.95, -s * 0.25, 0, -s * 1.15);
  ctx.fill();
  // Tiny stem
  ctx.strokeStyle = "rgba(120, 53, 15, 0.55)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.4);
  ctx.lineTo(0, s * 1.25);
  ctx.stroke();
  ctx.restore();
}

function drawMote(ctx: CanvasRenderingContext2D, p: Particle, isDark: boolean) {
  ctx.save();
  ctx.globalAlpha = p.alpha;
  const x = p.x;
  const y = p.y;
  const r = p.size * 1.5;
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  if (isDark) {
    grad.addColorStop(0, "rgba(254, 240, 138, 0.9)");
    grad.addColorStop(0.45, "rgba(251, 191, 36, 0.35)");
    grad.addColorStop(1, "rgba(251, 191, 36, 0)");
  } else {
    grad.addColorStop(0, "rgba(245, 158, 11, 0.75)");
    grad.addColorStop(0.5, "rgba(251, 191, 36, 0.25)");
    grad.addColorStop(1, "rgba(251, 191, 36, 0)");
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Single ultra-lightweight DPR-capped Canvas2D seasonal atmosphere.
 * Replaces multi-node SVG DOM layers for zero layout/compositing jank at 60fps.
 */
export function SeasonalAtmosphere({ season }: { season: SeasonId | null }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!season) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep fewer particles on narrow mobile screens for silky battery-friendly performance
      const count = width < 640 ? Math.round(SEASON_PARTICLE_COUNT[season] * 0.65) : SEASON_PARTICLE_COUNT[season];
      if (particles.length === 0) {
        particles = Array.from({ length: count }, () => createParticle(width, height, season, true));
      } else if (particles.length > count) {
        particles.length = count;
      } else {
        while (particles.length < count) {
          particles.push(createParticle(width, height, season, true));
        }
      }
    };

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;
        p.y += p.vy * dt;
        p.x += Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp * dt * 0.9;
        p.rot += p.rotSpeed * dt;

        // Wrap around viewport
        if (season === "summer") {
          if (p.y < -20) {
            particles[i] = createParticle(width, height, season, false);
            continue;
          }
        } else if (p.y > height + 24) {
          particles[i] = createParticle(width, height, season, false);
          continue;
        }
        if (p.x < -30) p.x = width + 20;
        else if (p.x > width + 30) p.x = -20;

        if (season === "winter") drawSnowflake(ctx, p, isDark);
        else if (season === "spring") drawPetal(ctx, p);
        else if (season === "autumn") drawLeaf(ctx, p);
        else drawMote(ctx, p, isDark);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId || document.hidden) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        start();
      }
    };

    resize();
    start();

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [season]);

  if (!season) return null;

  return (
    <div
      aria-hidden="true"
      data-season-layer={season}
      className="seasonal-layer pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
    >
      {season === "winter" ? (
        <div className="seasonal-glow seasonal-glow-winter" />
      ) : season === "spring" ? (
        <div className="seasonal-glow seasonal-glow-spring" />
      ) : season === "summer" ? (
        <>
          <div className="seasonal-glow seasonal-glow-summer" />
          <div className="seasonal-sunbeam" />
        </>
      ) : (
        <div className="seasonal-glow seasonal-glow-autumn" />
      )}
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
