import { motion, useScroll, useSpring } from "motion/react";

/** Hairline reading-progress indicator. */
export function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[65] h-[1.5px] origin-left bg-gradient-to-r from-burnt via-warm to-ember/70"
      style={{ scaleX }}
    />
  );
}

/** Grain, editorial column rules, vignette — the atmosphere layer. */
export function Atmosphere() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <div className="scene-scrim" aria-hidden="true" />
      <div className="grid-rules" aria-hidden="true">
        <span style={{ left: "8.333%" }} />
        <span style={{ left: "25%" }} />
        <span style={{ left: "50%" }} />
        <span style={{ left: "75%" }} />
        <span style={{ left: "91.666%" }} />
      </div>
    </>
  );
}
