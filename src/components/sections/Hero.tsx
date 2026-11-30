import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Compass, Download, Sparkles } from "lucide-react";
import { Container, Magnetic } from "../ui/primitives";
import { PortraitFrame } from "../ui/PortraitFrame";
import { profile, stats } from "../../data/content";
import { sceneState } from "../../lib/scene-state";
import { scrollToId } from "../../lib/scroll-to";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export function Hero({
  ready,
  onExplore3D,
}: {
  ready: boolean;
  onExplore3D: () => void;
}) {
  const reduce = useReducedMotion();

  const triggerCorePulse = () => {
    sceneState.pulseTimestamp = performance.now() * 0.001;
  };

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-6 pt-28 sm:pb-8 sm:pt-32"
    >
      <Container className="relative">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column: High-contrast editorial typography & actions */}
          <div className="relative z-20 lg:col-span-7">
            {/* Soft dark protective halo behind headline so 3D particles never hurt text legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -inset-y-6 -z-10 rounded-3xl bg-[radial-gradient(85%_80%_at_35%_50%,rgba(9,9,9,0.72),rgba(9,9,9,0.35)_65%,transparent_100%)]"
            />

            {/* eyebrow */}
            <motion.div
              className="mb-6 flex items-center gap-3 sm:mb-8"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <span className="dot-pulse" />
              <span className="mono-label text-[0.58rem] text-cream/85">
                {profile.availability}
              </span>
            </motion.div>

            {/* name */}
            <h1 className="hero-name" aria-label={`${profile.firstName} ${profile.lastName}`}>
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  className="font-display block italic text-cream drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]"
                  initial={reduce ? false : { y: "112%" }}
                  animate={ready ? { y: 0 } : { y: "112%" }}
                  transition={{ duration: 1.15, delay: 0.05, ease: EASE }}
                >
                  {profile.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className="block font-light tracking-[-0.055em] text-cream drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]"
                  initial={reduce ? false : { y: "112%" }}
                  animate={ready ? { y: 0 } : { y: "112%" }}
                  transition={{ duration: 1.15, delay: 0.14, ease: EASE }}
                >
                  {profile.lastName}
                  <span className="text-warm">.</span>
                </motion.span>
              </span>
            </h1>

            {/* role row */}
            <motion.div
              className="mt-6 flex flex-col gap-2 border-t border-cream/18 pt-5 sm:flex-row sm:items-center sm:justify-between"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
            >
              <p className="text-[0.98rem] tracking-tight text-cream/95 sm:text-base">
                {profile.title} <span className="text-warm">/</span> B.Sc. CS &amp; Data
                Analytics, IIT Patna
              </p>
              <p className="mono-label text-[0.56rem] text-cream/70">{profile.location}</p>
            </motion.div>

            <motion.p
              className="mt-5 max-w-[50ch] text-[0.98rem] leading-[1.7] text-cream/82 sm:text-[1.04rem]"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.52, ease: EASE }}
            >
              {profile.intro}
            </motion.p>

            {/* actions */}
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.62, ease: EASE }}
            >
              <Magnetic strength={5}>
                <button onClick={() => scrollToId("work")} className="btn-primary">
                  View Projects
                  <ArrowUpRight size={15} strokeWidth={2} />
                </button>
              </Magnetic>
              <Magnetic strength={5}>
                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="btn-ghost bg-ink/60 backdrop-blur-md"
                >
                  Download Resume
                  <Download size={14} strokeWidth={1.8} />
                </a>
              </Magnetic>
            </motion.div>

            {/* socials */}
            <motion.ul
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2"
              initial={reduce ? false : { opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.78 }}
            >
              {profile.socials
                .filter((s) => s.label !== "Email")
                .map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      data-cursor="OPEN"
                      className="group inline-flex items-center gap-1.5 text-[0.82rem] text-cream/78 transition-colors hover:text-warm"
                    >
                      {social.label}
                      <ArrowUpRight
                        size={12}
                        className="text-cream/55 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-warm"
                      />
                    </a>
                  </li>
                ))}
            </motion.ul>
          </div>

          {/* Right column: Art-directed 3D Portrait Frame framed inside orbital WebGL rings */}
          <div className="relative z-20 flex flex-col items-center lg:col-span-5 lg:items-end">
            <PortraitFrame
              ready={ready}
              onPulse={triggerCorePulse}
              className="w-full max-w-[270px] sm:max-w-[300px] lg:max-w-[330px] xl:max-w-[355px]"
            />

            <motion.div
              className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-end"
              initial={reduce ? false : { opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 1.1, delay: 0.9 }}
            >
              <button
                type="button"
                onClick={triggerCorePulse}
                data-cursor="PULSE"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 bg-ink/85 px-3 py-1.5 font-mono text-[10px] text-cream/85 backdrop-blur-md transition-colors hover:border-warm/65 hover:text-cream"
              >
                <Sparkles size={11} className="text-warm" />
                Pulse 3D Core
              </button>
              <button
                type="button"
                onClick={onExplore3D}
                data-cursor="3D VIEW"
                className="inline-flex items-center gap-1.5 rounded-full border border-warm/50 bg-warm/15 px-3 py-1.5 font-mono text-[10px] text-cream backdrop-blur-md transition-colors hover:bg-warm hover:text-ink"
              >
                <Compass size={11} />
                Enter Free 3D
              </button>
            </motion.div>
          </div>
        </div>

        {/* stats strip */}
        <motion.div
          className="mt-12 grid grid-cols-2 gap-y-6 border-t border-cream/15 bg-ink/45 px-2 pt-6 backdrop-blur-[2px] sm:grid-cols-4 sm:gap-0 sm:bg-transparent sm:px-0"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.9, ease: EASE }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="sm:border-l sm:border-cream/15 sm:px-5 sm:first:border-l-0 sm:first:pl-0"
            >
              <p className="font-display text-[2rem] leading-none tracking-tight text-cream">
                {stat.prefix}
                {stat.value.toFixed(stat.decimals ?? 0)}
                {stat.suffix}
              </p>
              <p className="mt-2 text-[0.76rem] leading-snug text-cream/78">{stat.label}</p>
              <p className="mono-label mt-1 text-[0.52rem] text-warm/85">{stat.note}</p>
            </div>
          ))}
        </motion.div>

        {/* scroll cue */}
        <div className="mt-7 flex items-center justify-between">
          <button
            onClick={() => scrollToId("about")}
            className="group flex items-center gap-2.5 text-cream/65 transition-colors hover:text-cream"
            aria-label="Scroll to about section"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cream/25 transition-colors group-hover:border-warm/60">
              <ArrowDown size={11} className="animate-bounce [animation-duration:2.4s]" />
            </span>
            <span className="mono-label text-[0.52rem]">Scroll to fly through 7 WebGL chambers</span>
          </button>
          <span className="mono-label hidden text-[0.52rem] text-cream/55 sm:block">
            {profile.coordinates}
          </span>
        </div>
      </Container>
    </section>
  );
}
