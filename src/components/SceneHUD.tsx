import { useEffect, useState } from "react";
import { Compass, Eye, Sparkles, X } from "lucide-react";
import { CHAMBERS, sceneState } from "../lib/scene-state";
import { scrollToId } from "../lib/scroll-to";

/**
 * Floating bottom-right spatial telemetry pill + full-screen 3D Explore Mode HUD.
 * Never a fixed left sidebar — stays compact in the bottom-right corner and lets
 * visitors inspect all 7 WebGL chambers freely via OrbitControls.
 */
export function SceneHUD({
  exploreMode,
  onToggleExplore,
}: {
  exploreMode: boolean;
  onToggleExplore: (next: boolean) => void;
}) {
  const [chamberIndex, setChamberIndex] = useState(0);
  const [depthZ, setDepthZ] = useState(0);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      if (exploreMode) {
        setChamberIndex(sceneState.exploreChamberIndex);
        setDepthZ(CHAMBERS[sceneState.exploreChamberIndex]?.z ?? 0);
      } else {
        const idx = CHAMBERS.findIndex((c) => c.id === sceneState.section);
        setChamberIndex(idx >= 0 ? idx : 0);
        setDepthZ(-(sceneState.progress * 59));
      }
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, [exploreMode]);

  useEffect(() => {
    if (!exploreMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onToggleExplore(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exploreMode, onToggleExplore]);

  const currentChamber = CHAMBERS[chamberIndex] ?? CHAMBERS[0];

  const triggerPulse = () => {
    sceneState.pulseTimestamp = performance.now() * 0.001;
  };

  return (
    <>
      {/* Compact bottom-right spatial telemetry pill (normal scroll mode) */}
      {!exploreMode && (
        <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 sm:bottom-6 sm:right-6">
          <button
            type="button"
            onClick={triggerPulse}
            title="Send pulse wave through 3D WebGL core"
            data-cursor="PULSE"
            className="hidden items-center gap-1.5 rounded-full border border-cream/12 bg-ink/80 px-3 py-2 text-[0.7rem] text-cream/65 backdrop-blur-xl transition-colors hover:border-warm/50 hover:text-cream sm:inline-flex"
          >
            <Sparkles size={12} className="text-warm" />
            <span className="mono-label text-[0.62rem]">
              {currentChamber.index} · {currentChamber.label}
            </span>
            <span className="font-mono text-[0.64rem] tabular-nums text-cream/35">
              Z{depthZ.toFixed(0)}m
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              sceneState.exploreChamberIndex = chamberIndex;
              onToggleExplore(true);
            }}
            data-cursor="3D VIEW"
            className="inline-flex items-center gap-2 rounded-full border border-warm/40 bg-espresso/90 px-3.5 py-2 text-[0.68rem] font-medium text-cream shadow-[0_12px_35px_-12px_rgba(184,92,39,0.55)] backdrop-blur-xl transition-all hover:border-ember hover:bg-burnt/30"
          >
            <Compass size={13} className="text-warm" />
            <span className="mono-label text-[0.63rem] text-cream">Explore 3D</span>
          </button>
        </div>
      )}

      {/* Fullscreen 3D Chamber Explorer HUD */}
      {exploreMode && (
        <div className="pointer-events-none fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="pointer-events-auto rounded-2xl border border-cream/12 bg-ink/80 px-4 py-3 backdrop-blur-xl">
              <div className="flex items-center gap-2.5">
                <span className="dot-pulse" />
                <span className="mono-label text-[0.63rem] text-warm">
                  Interactive 3D Stage · Drag to Orbit · Scroll to Zoom
                </span>
              </div>
              <p className="mt-1 font-display text-xl text-cream">
                {currentChamber.index} — {currentChamber.label}
              </p>
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={triggerPulse}
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-ink/85 px-3.5 py-2 text-[0.68rem] text-cream/80 backdrop-blur-xl transition-colors hover:border-warm/50 hover:text-cream"
              >
                <Sparkles size={13} className="text-warm" />
                <span className="mono-label text-[0.62rem]">Pulse Core</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const target = CHAMBERS[sceneState.exploreChamberIndex]?.id;
                  onToggleExplore(false);
                  if (target) {
                    window.setTimeout(() => scrollToId(target), 60);
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-[0.72rem] font-medium text-ink transition-colors hover:bg-warm"
              >
                <Eye size={13} />
                <span>Jump to Section</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleExplore(false)}
                aria-label="Exit 3D exploration mode"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 bg-ink/85 text-cream/80 backdrop-blur-xl transition-colors hover:border-warm hover:text-cream"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* 7-Chamber Teleport Waypoints */}
          <div className="pointer-events-auto mx-auto flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-cream/12 bg-ink/85 p-2 backdrop-blur-xl sm:rounded-full">
            {CHAMBERS.map((chamber, idx) => {
              const active = idx === chamberIndex;
              return (
                <button
                  key={chamber.id}
                  type="button"
                  onClick={() => {
                    sceneState.exploreChamberIndex = idx;
                    setChamberIndex(idx);
                  }}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-all ${
                    active
                      ? "bg-warm text-ink"
                      : "text-cream/60 hover:bg-cream/8 hover:text-cream"
                  }`}
                >
                  <span
                    className={`font-mono text-[0.64rem] ${
                      active ? "text-ink/80" : "text-warm/75"
                    }`}
                  >
                    {chamber.index}
                  </span>
                  <span className="mono-label text-[0.62rem]">{chamber.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

