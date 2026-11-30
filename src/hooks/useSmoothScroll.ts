import { useEffect, useState } from "react";
import Lenis from "lenis";
import { clamp, prefersReducedMotion, sceneState } from "../lib/scene-state";

export const lenisRef: { current: Lenis | null } = { current: null };

/**
 * Momentum scrolling + global scroll progress. Skipped entirely when the
 * visitor asks for reduced motion — native scrolling stays untouched.
 */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      sceneState.reducedMotion = true;
      return;
    }
    if (!enabled) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.6,
    });
    lenisRef.current = lenis;

    const onScroll = () => {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      sceneState.progress = limit > 0 ? clamp(window.scrollY / limit) : 0;
    };

    lenis.on("scroll", onScroll);
    onScroll();

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);
}

export function useScrollDirection() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 620 && y > last + 6);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return hidden;
}
