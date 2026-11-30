import { useRef, type MouseEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

/**
 * Art-directed portrait container calibrated specifically for Deepali's photo (532x1024):
 * - Crops to 4:5 centered at (42%, 15%) to keep face/eyes/hair in the golden upper third
 *   while trimming away distracting lower floor tiles and table edges.
 * - Places top badge in the natural dark upper-left shadow zone so her face stays unobstructed.
 * - Anchors bottom caption inside a deep #090909 scrim for 100% text contrast.
 */
export function PortraitFrame({
  ready = true,
  onPulse,
  className = "",
}: {
  ready?: boolean;
  onPulse?: () => void;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - ny) * 10;
    const ry = (nx - 0.5) * 12;

    cardRef.current.style.transform = `perspective(1100px) rotateX(${rx.toFixed(
      2,
    )}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;

    if (sheenRef.current) {
      sheenRef.current.style.opacity = "1";
      sheenRef.current.style.background = `radial-gradient(280px circle at ${(nx * 100).toFixed(
        1,
      )}% ${(ny * 100).toFixed(1)}%, rgba(240, 167, 109, 0.22), transparent 65%)`;
    }
  };

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0)";
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1.05, delay: 0.35, ease: EASE }}
      className={`relative select-none ${className}`}
    >
      {/* Ambient copper aura matched to photo's golden venetian backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_55%_35%,rgba(217,130,66,0.28),rgba(184,92,39,0.08)_55%,transparent_75%)] blur-2xl"
      />

      {/* Precision offset architectural frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 inset-0 rounded-2xl border border-warm/30"
      />

      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        data-cursor="PORTRAIT"
        style={{ transition: "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)" }}
        className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-warm/35 bg-espresso shadow-[0_28px_70px_-20px_rgba(0,0,0,0.9)] will-change-transform"
      >
        <img
          src="/images/deepali-portrait.jpg"
          alt="Deepali Kumari — Software Engineer and IIT Patna undergraduate"
          width={532}
          height={1024}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[42%_15%] contrast-[1.03] saturate-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Specular warm-copper sweep on hover */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 mix-blend-screen"
        />

        {/* Subtle warm-obsidian edge vignette (keeps center face bright & natural) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_48px_rgba(9,9,9,0.55)]"
        />

        {/* Top-left tag placed cleanly inside the dark background zone */}
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2 rounded-full border border-cream/20 bg-ink/85 px-3 py-1 backdrop-blur-md">
          <span className="dot-pulse" />
          <span className="mono-label text-[0.61rem] text-cream/90">IIT PATNA · CS &amp; DA</span>
        </div>

        {/* Bottom-right interactive pulse button */}
        {onPulse && (
          <button
            type="button"
            onClick={onPulse}
            title="Send pulse wave through 3D astrolabe core"
            className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-warm/40 bg-ink/80 text-warm backdrop-blur-md transition-all hover:scale-105 hover:bg-warm hover:text-ink"
            aria-label="Pulse 3D Core"
          >
            <Sparkles size={13} />
          </button>
        )}

        {/* Bottom high-contrast caption zone (covers only lower ~22%) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090909] via-[#090909]/85 to-transparent px-4 pb-4 pt-12">
          <p className="font-display text-[1.25rem] leading-none tracking-tight text-cream">
            Deepali Kumari
          </p>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span className="mono-label text-[0.60rem] text-ember">
              Aspiring Software Engineer
            </span>
            <span className="mono-label text-[0.60rem] text-cream/80">9.0 CPI</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

