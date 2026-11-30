import { lenisRef } from "../hooks/useSmoothScroll";

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  if (lenisRef.current) {
    lenisRef.current.scrollTo(el, { offset: -70, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
