import React, { useEffect, useMemo, useRef, useState } from "react";
import { Download, ArrowDownRight } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import portfolioData from "@/data/portfolioData.json";

interface SpiralTechItem {
  label: string;
  shortCode: string;
  accentKey: string;
  logo: string;
  url: string;
  brandColor: string;
}

/**
 * Archimedean / logarithmic spiral coordinates starting strictly at center (cx, cy).
 * t in [0, 1] maps from center -> beyond outer edge of the hero section.
 */
function spiralPoint(
  t: number,
  armIndex: number,
  armCount: number,
  cx: number,
  cy: number,
  maxRx: number,
  maxRy: number,
  spinAngle: number,
): { x: number; y: number } {
  const baseAngle = (armIndex / armCount) * Math.PI * 2;
  const totalTurns = 0.72; // graceful outward spiral strictly originating from center
  const theta = baseAngle + Math.pow(t, 0.9) * totalTurns * Math.PI * 2 + spinAngle;
  const radial = Math.pow(t, 0.92);
  return {
    x: cx + Math.cos(theta) * (12 + radial * maxRx),
    y: cy + Math.sin(theta) * (12 + radial * maxRy),
  };
}

const BlueprintHeroSection: React.FC = () => {
  const { hero } = portfolioData;
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const nodeRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hoveredIdxRef = useRef<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const items: SpiralTechItem[] = useMemo(
    () => hero.orbitalBadges ?? [],
    [hero.orbitalBadges],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isDark = theme === "dark";

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    let elapsed = 0;

    // Spread initial phases evenly so ~6 icons stay visibly orbiting from frame 0
    const phases = items.map((_, i) => (0.28 + i * 0.105) % 0.92);
    const speeds = items.map((_, i) => 0.036 + (i % 3) * 0.006);
    const spinSpeeds = items.map((_, i) => (i % 2 === 0 ? 0.09 : 0.068));

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(520, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const maxRx = Math.min(width * 0.56, 780);
      const maxRy = Math.min(height * 0.56, 480);
      const baseRingRadius = Math.min(width, height) * 0.42;
      const isNarrow = width < 768;

      // Subtle compass backdrop rings + radial ticks (drafting blueprint bed)
      const ringColor = isDark
        ? "rgba(242, 241, 238, 0.065)"
        : "rgba(16, 16, 20, 0.075)";
      [0.52, 0.82, 1.15].forEach((factor, idx) => {
        ctx.save();
        ctx.beginPath();
        if (idx % 2 === 0) ctx.setLineDash([4, 8]);
        ctx.strokeStyle = ringColor;
        ctx.lineWidth = 1;
        ctx.arc(cx, cy, baseRingRadius * factor, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      const tickCount = 60;
      ctx.save();
      ctx.strokeStyle = isDark
        ? "rgba(242, 241, 238, 0.11)"
        : "rgba(16, 16, 20, 0.12)";
      ctx.lineWidth = 1;
      for (let i = 0; i < tickCount; i++) {
        const a = (i / tickCount) * Math.PI * 2 + elapsed * 0.015;
        const rIn = baseRingRadius * (i % 5 === 0 ? 0.78 : 0.805);
        const rOut = baseRingRadius * 0.835;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
        ctx.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
        ctx.stroke();
      }
      ctx.restore();

      // One glowing spiral arm per technology, strictly starting from center
      items.forEach((item, i) => {
        const spinAngle = elapsed * spinSpeeds[i];
        const tRaw = (phases[i] + elapsed * speeds[i]) % 1;
        const t = prefersReducedMotion
          ? 0.42 + (i % 3) * 0.16
          : tRaw;

        const isHovered = hoveredIdxRef.current === i;
        const steps = 90;

        // Draw faint full spiral arm from center -> edge
        ctx.save();
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const st = s / steps;
          const p = spiralPoint(st, i, items.length, cx, cy, maxRx, maxRy, spinAngle);
          if (s === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = item.brandColor;
        ctx.globalAlpha = isHovered ? (isDark ? 0.55 : 0.48) : (isDark ? 0.2 : 0.16);
        ctx.lineWidth = isHovered ? 2.2 : 1.1;
        ctx.stroke();
        ctx.restore();

        // Draw bright glowing spiral tail from center -> current logo position
        const tailSteps = 42;
        const tailStart = Math.max(0, t - 0.58);
        const pTailStart = spiralPoint(
          tailStart,
          i,
          items.length,
          cx,
          cy,
          maxRx,
          maxRy,
          spinAngle,
        );
        const pHead = spiralPoint(t, i, items.length, cx, cy, maxRx, maxRy, spinAngle);
        const grad = ctx.createLinearGradient(
          pTailStart.x,
          pTailStart.y,
          pHead.x,
          pHead.y,
        );
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.55, `${item.brandColor}66`);
        grad.addColorStop(1, item.brandColor);

        ctx.save();
        ctx.beginPath();
        for (let s = 0; s <= tailSteps; s++) {
          const st = tailStart + (s / tailSteps) * (t - tailStart);
          const p = spiralPoint(st, i, items.length, cx, cy, maxRx, maxRy, spinAngle);
          if (s === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = grad;
        ctx.globalAlpha = isHovered ? 0.95 : isDark ? 0.78 : 0.6;
        ctx.lineWidth = isHovered ? 3 : 2;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();

        // Sync interactive HTML logo link element to spiral head
        const node = nodeRefs.current[i];
        if (!node) return;

        // Depth scaling & crispness as item travels outward from center
        const edgeFade = t > 0.9 ? (1 - t) / 0.1 : 1;
        const growScale = 0.5 + Math.min(1, t * 1.1) * 0.56;
        const blurPx = isHovered ? 0 : Math.max(0, (0.36 - t) * 6.5);
        const baseOpacity = Math.min(1, t * 2.5) * edgeFade;

        // Keep center reading zone clear & clickable
        const dx = Math.abs(pHead.x - cx);
        const dy = Math.abs(pHead.y - cy);
        const inCenterZone = isNarrow
          ? dx < width * 0.42 && dy < 185
          : dx < 260 && dy < 160;
        const opacity = isHovered
          ? 1
          : inCenterZone
            ? Math.min(baseOpacity, 0.15)
            : baseOpacity;

        const size = isNarrow ? 50 : 64;
        const half = size / 2;
        const finalScale = isHovered ? Math.max(1.12, growScale * 1.14) : growScale;

        node.style.width = `${size}px`;
        node.style.height = `${size}px`;
        node.style.transform = `translate3d(${(pHead.x - half).toFixed(1)}px, ${(pHead.y - half).toFixed(1)}px, 0) scale(${finalScale.toFixed(3)})`;
        node.style.opacity = `${opacity.toFixed(3)}`;
        node.style.filter = blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : "none";
        node.style.pointerEvents =
          opacity > 0.22 && !inCenterZone ? "auto" : "none";
        node.style.zIndex = isHovered ? "25" : "5";
      });
    };

    const tick = (now: number) => {
      if (!isVisible) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      // Slow gently when hovering a logo so clicking is effortless
      const speedMul = hoveredIdxRef.current !== null ? 0.12 : 1;
      elapsed += dt * speedMul;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReducedMotion) {
          lastTime = performance.now();
          window.cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(tick);
        } else {
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(section);

    const onResize = () => {
      resize();
      drawFrame();
    };
    window.addEventListener("resize", onResize);

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(rafId);
    };
  }, [items, theme]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[calc(100vh-49px)] flex flex-col justify-between overflow-hidden hairline-b bg-background transition-colors duration-200"
    >
      {/* Spiral arms canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Interactive official logo links traveling each spiral arm */}
      <div className="absolute inset-0 overflow-hidden" aria-label="Core technologies">
        {items.map((item, i) => {
          const isHovered = hoveredIdx === i;
          return (
            <a
              key={item.label}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${item.label} official website`}
              onMouseEnter={() => {
                hoveredIdxRef.current = i;
                setHoveredIdx(i);
              }}
              onMouseLeave={() => {
                hoveredIdxRef.current = null;
                setHoveredIdx(null);
              }}
              onFocus={() => {
                hoveredIdxRef.current = i;
                setHoveredIdx(i);
              }}
              onBlur={() => {
                hoveredIdxRef.current = null;
                setHoveredIdx(null);
              }}
              className="group absolute left-0 top-0 flex items-center justify-center rounded-[12px] bg-[#faf9f7] dark:bg-[#f6f5f2] p-2.5 transition-[box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{
                border: `1.5px solid ${item.brandColor}`,
                boxShadow: isHovered
                  ? `0 0 28px ${item.brandColor}aa, 0 8px 24px rgba(0,0,0,0.35)`
                  : `0 0 18px ${item.brandColor}55, 0 4px 14px rgba(0,0,0,0.22)`,
                willChange: "transform, opacity, filter",
              }}
            >
              <img
                src={item.logo}
                alt={`${item.label} logo`}
                draggable={false}
                className="h-full w-full object-contain select-none"
              />
              {/* Name revealed strictly below the logo on hover / focus */}
              <span
                className="pointer-events-none absolute left-1/2 top-[calc(100%+7px)] -translate-x-1/2 whitespace-nowrap px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] bg-invert text-invert-foreground shadow-md transition-opacity duration-150 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </div>

      {/* Soft radial readability backdrop behind center copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[10]"
        style={{
          background:
            "radial-gradient(ellipse 42% 38% at 50% 50%, hsl(var(--background) / 0.92) 0%, hsl(var(--background) / 0.45) 68%, transparent 100%)",
        }}
      />

      {/* Spacer for optical vertical centering */}
      <div className="h-8 shrink-0" aria-hidden="true" />

      {/* Centered Identity Block — Name ONLY (no logo in spiral center) */}
      <div className="relative z-[15] pointer-events-none container mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col items-center text-center animate-fade-up">
        <div className="font-display text-6xl sm:text-7xl md:text-8xl font-bold tracking-[-0.045em] leading-none uppercase text-ink-strong mb-5">
          {hero.name}
        </div>

        <h1 className="max-w-3xl text-2xl sm:text-4xl md:text-[2.6rem] leading-[1.08] mb-5 text-ink-strong">
          {hero.title}
        </h1>

        <p className="max-w-xl text-sm sm:text-base leading-relaxed text-ink-muted mb-8">
          {hero.description}
        </p>

        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 mb-5">
          <a href={hero.primaryCta.href} className="hud-btn-primary">
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{hero.primaryCta.text}</span>
          </a>
          <a href={hero.secondaryCta.href} download className="hud-btn-outline">
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{hero.secondaryCta.text}</span>
          </a>
        </div>

        <p className="pointer-events-auto hud-label text-ink-faint">
          <a
            href="#highlights"
            className="underline underline-offset-4 hover:text-foreground transition-colors"
          >
            Explore core capabilities
          </a>
        </p>
      </div>

      {/* Bottom Mono Metadata Strip */}
      <div className="relative z-[15] pointer-events-none container mx-auto px-4 sm:px-6 lg:px-8 pb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {(hero.metaStrip ?? []).map((item, idx) => (
          <span
            key={idx}
            className="hud-label text-[10px] text-ink-faint flex items-center gap-2"
          >
            {idx === 0 && (
              <span
                className="inline-block h-1.5 w-1.5 bg-primary"
                aria-hidden="true"
              />
            )}
            <span>{item}</span>
          </span>
        ))}
      </div>
    </section>
  );
};

export default BlueprintHeroSection;
