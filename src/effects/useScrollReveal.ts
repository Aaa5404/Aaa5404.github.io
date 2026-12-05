import { useLayoutEffect } from "react";

/**
 * Marks every element matching `selector` as "reveal", then adds "in" when it
 * scrolls into view (the CSS does the animating). Runs before first paint so
 * there is no flash, and does nothing if the visitor prefers reduced motion,
 * leaving all content visible.
 */
export function useScrollReveal(selector: string) {
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    els.forEach((el) => el.classList.add("reveal"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector]);
}
