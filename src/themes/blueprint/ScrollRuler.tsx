import React, { useEffect, useMemo, useRef, useState } from "react";
import { scrollToTarget } from "@/hooks/useLenis";
import portfolioData from "@/data/portfolioData.json";
import { cn } from "@/lib/utils";

const TICK_COUNT = 21;
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const OdometerDigits: React.FC<{ value: number }> = ({ value }) => {
  const padded = String(Math.max(0, Math.min(100, Math.round(value)))).padStart(3, "0");
  return (
    <span className="ruler-digits" aria-hidden="true">
      {padded.split("").map((ch, idx) => (
        <span
          key={idx}
          className="ruler-digit-col"
          style={{ transform: `translateY(-${Number(ch)}em)` }}
        >
          {DIGITS.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </span>
      ))}
      <span>%</span>
    </span>
  );
};

interface RulerItem {
  id: string;
  label: string;
  href: string;
}

export const BlueprintScrollRuler: React.FC = () => {
  const items: RulerItem[] = useMemo(
    () => [
      { id: "hero", label: "BIMAL", href: "#hero" },
      ...portfolioData.navigation.links.map((l) => ({
        id: l.id,
        label: l.rulerLabel,
        href: l.href,
      })),
    ],
    [],
  );

  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const labelRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-ruler", "on");

    let rafId = 0;

    const layoutLabels = () => {
      const vh = window.innerHeight;
      const topPad = 76;
      const bottomPad = 24;
      const docHeight = Math.max(1, html.scrollHeight - vh);
      const scrollY = window.scrollY;
      const pct = Math.max(0, Math.min(100, (scrollY / docHeight) * 100));

      setProgress(pct);

      // Compute continuous active index from section midpoints / tops
      const probe = scrollY + vh * 0.36;
      const tops = items.map((item) => {
        if (item.id === "hero") return 0;
        const el = document.getElementById(item.id);
        return el ? el.offsetTop : 0;
      });

      let currentIdx = 0;
      for (let i = tops.length - 1; i >= 0; i--) {
        if (probe >= tops[i]) {
          currentIdx = i;
          break;
        }
      }
      setActiveIndex(currentIdx);

      // Compute continuous fractional transition progress for smooth upward gliding
      let frac = 0;
      if (currentIdx < tops.length - 1) {
        const span = Math.max(1, tops[currentIdx + 1] - tops[currentIdx]);
        frac = Math.max(0, Math.min(1, (probe - tops[currentIdx]) / span));
      }
      // Keep active label clearly anchored while moving smoothly toward top stack near the end of its section
      const travelEase = frac < 0.7 ? 0 : (frac - 0.7) / 0.3;

      const compactRow = 18;
      const activeRow = 34;

      // Exact y position for each item along the right rail:
      // passed items stack at top; active item enlarges cleanly right below top stack;
      // upcoming items wait cleanly at bottom and glide upward smoothly as active progresses.
      const bottomStart = vh - bottomPad - (items.length - 1 - currentIdx) * compactRow;

      items.forEach((_, idx) => {
        const el = labelRefs.current[idx];
        if (!el) return;

        let targetY = 0;
        let scale = 0.56;
        let isProminent = 0;

        if (idx < currentIdx) {
          targetY = topPad + idx * compactRow;
          scale = 0.56;
          isProminent = 0;
        } else if (idx === currentIdx) {
          const restY = topPad + currentIdx * compactRow + 8;
          targetY = restY - travelEase * 6;
          scale = 1 - travelEase * 0.25;
          isProminent = 1 - travelEase * 0.4;
        } else if (idx === currentIdx + 1) {
          const waitingY = bottomStart + (idx - (currentIdx + 1)) * compactRow;
          const nextRestY = topPad + (currentIdx + 1) * compactRow + 8;
          targetY = waitingY + (nextRestY - waitingY) * travelEase;
          scale = 0.56 + travelEase * 0.44;
          isProminent = travelEase;
        } else {
          const waitOffset = (idx - (currentIdx + 1)) * compactRow;
          const nextWaitOffset = (idx - (currentIdx + 2)) * compactRow;
          targetY =
            bottomStart +
            waitOffset +
            (vh - bottomPad - (items.length - 1 - (currentIdx + 1)) * compactRow + nextWaitOffset - (bottomStart + waitOffset)) *
              travelEase;
          scale = 0.56;
          isProminent = 0;
        }

        // Guard against overlapping passed items when viewport is short
        const minActiveY = topPad + currentIdx * compactRow;
        if (idx === currentIdx) {
          targetY = Math.max(minActiveY + 4, Math.min(targetY, vh - bottomPad - activeRow));
        }

        el.style.transform = `translate3d(0, ${targetY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = `${(0.46 + isProminent * 0.54).toFixed(3)}`;
      });
    };

    const schedule = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(layoutLabels);
    };

    layoutLabels();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      html.removeAttribute("data-ruler");
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  const pctTop = 64 + (progress / 100) * Math.max(200, (typeof window !== "undefined" ? window.innerHeight : 900) - 104);

  return (
    <aside
      ref={railRef}
      aria-label="Scroll ruler and section navigation"
      className="hidden xl:block fixed right-0 top-0 bottom-0 z-30 w-56 pointer-events-none select-none"
    >
      {/* Vertical Tick Track */}
      <div className="absolute right-0 top-[62px] bottom-8 w-8 flex flex-col justify-between items-end">
        {Array.from({ length: TICK_COUNT }).map((_, i) => {
          const isMajor = i % 5 === 0;
          const tickVal = i * 5;
          return (
            <div key={i} className="flex items-center gap-1.5">
              {isMajor && (
                <span className="font-mono text-[9px] leading-none text-ink-faint tabular-nums">
                  {tickVal}
                </span>
              )}
              <span
                className={cn(
                  "block h-px",
                  isMajor
                    ? "w-3.5 bg-[var(--line-strong-color)]"
                    : "w-1.5 bg-[var(--line-color)]",
                )}
              />
            </div>
          );
        })}
      </div>

      {/* Moving Odometer % Indicator */}
      <div
        className="absolute right-0 flex items-center gap-1.5"
        style={{
          top: 0,
          transform: `translate3d(0, ${(pctTop - 9).toFixed(1)}px, 0)`,
        }}
      >
        <span className="px-1.5 py-0.5 bg-background/95 border border-primary/70 font-mono text-[9px] leading-none font-bold text-primary-ink">
          <OdometerDigits value={progress} />
        </span>
        <span className="block w-4 h-[2px] bg-primary" />
      </div>

      {/* Traveling Section Labels (glide smoothly upward from bottom -> active -> top) */}
      <nav aria-label="Section quick jump" className="absolute inset-y-0 left-0 right-14">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <a
              key={item.id}
              ref={(el) => {
                labelRefs.current[idx] = el;
              }}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(item.href);
                window.history.replaceState(null, "", item.href);
              }}
              className={cn(
                "pointer-events-auto absolute right-0 top-0 origin-right whitespace-nowrap font-display text-[20px] font-bold leading-none uppercase tracking-[-0.02em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                isActive ? "text-ink-strong" : "text-ink-muted hover:text-ink-strong",
              )}
              style={{
                willChange: "transform, opacity",
              }}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
};

export default BlueprintScrollRuler;
