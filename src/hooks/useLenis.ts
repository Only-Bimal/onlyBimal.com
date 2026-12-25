import { useEffect } from "react";
import Lenis from "lenis";

const NAVBAR_OFFSET = -52;

let activeLenis: Lenis | null = null;
let pauseCount = 0;

export function pauseLenis(): void {
  pauseCount += 1;
  activeLenis?.stop();
}

export function resumeLenis(): void {
  pauseCount = Math.max(0, pauseCount - 1);
  if (pauseCount === 0) {
    activeLenis?.start();
  }
}

export function scrollToTarget(target: string | HTMLElement): void {
  const el =
    typeof target === "string"
      ? (document.querySelector(target) as HTMLElement | null)
      : target;
  if (!el) return;

  if (activeLenis) {
    activeLenis.scrollTo(el, { offset: NAVBAR_OFFSET });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + NAVBAR_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function useLenis(enabled: boolean): void {
  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.4,
      prevent: (node) =>
        Boolean(node.closest("[data-lenis-prevent], [role='dialog']")),
    });

    activeLenis = lenis;
    if (pauseCount > 0) {
      lenis.stop();
    }

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event: MouseEvent) => {
      if (pauseCount > 0) return;
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const dest = document.querySelector(hash) as HTMLElement | null;
      if (!dest) return;
      event.preventDefault();
      lenis.scrollTo(dest, { offset: NAVBAR_OFFSET });
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, [enabled]);
}
