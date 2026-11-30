import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/scene-state";

/**
 * Architectural hairline cursor reticle for fine pointer devices.
 * Reads `data-cursor="DRAG 3D" | "PULSE" | "OPEN" | "COPY"` from hovered elements.
 */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || prefersReducedMotion()) return;

    setEnabled(true);

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      setLabel(target?.dataset.cursor ?? "");
    };

    const onLeave = () => {
      tx = -100;
      ty = -100;
      setLabel("");
    };

    const tick = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  const hasLabel = label.length > 0;

  return (
    <div className="pointer-events-none fixed inset-0 z-[85] hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color] duration-200 ${
          hasLabel
            ? "flex h-16 w-16 items-center justify-center border-warm/70 bg-ink/75 backdrop-blur-sm"
            : "h-7 w-7 border-cream/25 bg-transparent"
        }`}
      >
        {hasLabel && (
          <span className="mono-label text-[0.60rem] tracking-[0.14em] text-ember">{label}</span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-warm transition-opacity duration-150 ${
          hasLabel ? "opacity-0" : "opacity-90"
        }`}
      />
    </div>
  );
}

