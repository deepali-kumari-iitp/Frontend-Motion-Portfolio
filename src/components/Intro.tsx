import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const EASE = [0.76, 0, 0.24, 1] as [number, number, number, number];

/**
 * Opening sequence:
 * 1. Deep obsidian canvas (#090909) with warm copper radial bloom
 * 2. True SVG stroke-dashoffset handwriting/editorial outline draw for "Deepali Kumari"
 *    followed by smooth warm-cream fill crystallization
 * 3. "Aspiring Software Engineer" subtitle reveal
 * 4. Smooth curtain exit after ~2.6s with Skip control & reduced-motion support
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const hold = reduce ? 600 : 2700;
    const timer = window.setTimeout(() => setLeaving(true), hold);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  useEffect(() => {
    if (reduce) {
      setCount(100);
      return;
    }
    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / 2250);
      setCount(Math.round(t * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col justify-between overflow-hidden bg-ink px-5 pb-8 pt-6 sm:px-10 sm:pb-10"
      initial={{ opacity: 1, y: 0 }}
      animate={leaving ? { opacity: 0, y: "-100%" } : { opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0.35 : 0.9, ease: EASE }}
      onAnimationComplete={() => {
        if (leaving) onDone();
      }}
      role="presentation"
    >
      {/* ambient obsidian-copper studio glow */}
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className="absolute left-1/2 top-1/2 h-[72vh] w-[72vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,92,39,0.22),rgba(41,26,19,0.12)_45%,transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(245,237,228,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,237,228,0.6) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      {/* top metadata strip */}
      <div className="relative flex items-start justify-between">
        <span className="mono-label text-[0.55rem] text-cream/75">
          Deepali Kumari · Spatial Portfolio
        </span>
        <span className="mono-label hidden text-[0.55rem] text-cream/70 sm:block">
          IIT Patna · 25.5941° N, 85.1376° E
        </span>
      </div>

      {/* center SVG stroke-drawn signature + role */}
      <div className="relative flex flex-1 flex-col items-center justify-center">
        <svg
          viewBox="0 0 980 220"
          className="w-[min(94vw,920px)] overflow-visible"
          aria-label="Deepali Kumari"
        >
          <defs>
            <linearGradient id="introStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F5EDE4" />
              <stop offset="55%" stopColor="#D98242" />
              <stop offset="100%" stopColor="#F0A76D" />
            </linearGradient>
          </defs>

          {/* Architectural hairline calibration box */}
          <motion.path
            d="M40 34 H940 M40 174 H940"
            stroke="#F5EDE4"
            strokeOpacity="0.1"
            strokeWidth="0.7"
            fill="none"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: EASE }}
          />

          {/* "Deepali" in Instrument Serif italic stroke draw -> fill */}
          <motion.text
            x="490"
            y="124"
            textAnchor="middle"
            className="font-display italic"
            fontSize="118"
            letterSpacing="-2"
            stroke="url(#introStrokeGrad)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#F5EDE4"
            initial={
              reduce
                ? { fillOpacity: 1, strokeDashoffset: 0, strokeDasharray: 1200 }
                : { strokeDasharray: 1200, strokeDashoffset: 1200, fillOpacity: 0 }
            }
            animate={{
              strokeDashoffset: 0,
              fillOpacity: 1,
            }}
            transition={{
              strokeDashoffset: { duration: 1.55, delay: 0.1, ease: "easeInOut" },
              fillOpacity: { duration: 0.75, delay: 1.15, ease: "easeOut" },
            }}
          >
            Deepali Kumari
          </motion.text>

          {/* Calligraphic copper signature stroke flourish */}
          <motion.path
            d="M190 162 C 310 144, 470 148, 610 156 C 690 160, 750 154, 792 146"
            stroke="#D98242"
            strokeWidth="1.75"
            strokeLinecap="round"
            fill="none"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.05, delay: 1.0, ease: "easeInOut" }}
          />

          {/* Diamond calibration accent at stroke end */}
          <motion.path
            d="M792 146 l6 -6 l6 6 l-6 6 z"
            stroke="#F0A76D"
            strokeWidth="1.2"
            fill="#D98242"
            fillOpacity="0.35"
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 1.9, ease: "easeOut" }}
          />
        </svg>

        <motion.div
          className="mt-4 flex flex-col items-center gap-2 text-center"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: reduce ? 0 : 1.35, ease: EASE }}
        >
          <p className="text-[0.95rem] font-normal tracking-[0.04em] text-cream/88 sm:text-[1.05rem]">
            Aspiring Software Engineer
          </p>
          <p className="mono-label text-[0.56rem] text-warm/80">
            B.Sc. CS &amp; Data Analytics · IIT Patna
          </p>
        </motion.div>
      </div>

      {/* bottom progress & skip */}
      <div className="relative flex items-end justify-between gap-6">
        <div className="flex items-end gap-4">
          <span className="font-mono text-[0.65rem] tabular-nums text-cream/80">
            {String(count).padStart(2, "0")}%
          </span>
          <div className="mb-1.5 h-px w-[28vw] max-w-[240px] bg-cream/20">
            <div
              className="h-px bg-gradient-to-r from-burnt via-warm to-ember transition-[width] duration-100 ease-linear"
              style={{ width: `${count}%` }}
            />
          </div>
          <span className="mono-label hidden text-[0.5rem] text-cream/65 sm:inline">
            Initializing 3D WebGL chambers
          </span>
        </div>

        <button
          type="button"
          onClick={() => setLeaving(true)}
          className="group flex items-center gap-2 rounded-full border border-cream/15 px-3.5 py-1.5 text-[0.7rem] text-cream/65 transition-colors hover:border-warm/50 hover:text-cream"
        >
          <span className="mono-label text-[0.55rem]">Skip intro</span>
          <ArrowRight
            size={13}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
      </div>
    </motion.div>
  );
}
