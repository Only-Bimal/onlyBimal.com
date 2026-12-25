import { useEffect } from "react";

export function useScrollReveal(active: boolean): void {
  useEffect(() => {
    if (!active || typeof window === "undefined") {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(".bp-reveal, .bp-reveal-heading"),
    );

    if (targets.length === 0) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [active]);
}
