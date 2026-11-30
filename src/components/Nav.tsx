import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useActiveSection } from "../hooks/useActiveSection";
import { scrollToId } from "../lib/scroll-to";
import { sceneState, type SectionId } from "../lib/scene-state";
import { profile } from "../data/content";

const NAV = [
  { id: "about", label: "About", index: "01" },
  { id: "skills", label: "Skills", index: "02" },
  { id: "work", label: "Projects", index: "03" },
  { id: "experience", label: "Experience", index: "04" },
  { id: "recognition", label: "Achievements", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
];

export function Nav({ hidden = false }: { hidden?: boolean }) {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    sceneState.section = active as SectionId;
  }, [active]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 220 : 0);
  };

  if (hidden) return null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`mx-auto max-w-[1440px] px-4 transition-all duration-500 sm:px-6 lg:px-10 ${scrolled ? "py-2.5" : "py-4 sm:py-6"
            }`}
        >
          <div
            className={`flex items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 sm:px-5 ${scrolled
              ? "border-cream/15 bg-ink/85 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-cream/10 bg-ink/55 backdrop-blur-md"
              }`}
          >
            {/* monogram */}
            <button
              onClick={() => go("hero")}
              className="group flex items-center gap-2.5"
              aria-label="Back to top"
            >
              <span className="font-display text-[1.45rem] leading-none tracking-tight text-cream">
                DK<span className="text-warm">.</span>
              </span>
              <span className="hidden h-3 w-px bg-cream/25 sm:block" />
              <span className="mono-label hidden text-[0.55rem] text-cream/75 sm:block">
                IIT Patna · 2026
              </span>
            </button>

            {/* desktop horizontal nav */}
            <nav className="hidden lg:block" aria-label="Primary">
              <ul className="flex items-center gap-7">
                {NAV.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => go(item.id)}
                      data-active={active === item.id}
                      aria-current={active === item.id ? "true" : undefined}
                      className={`link-underline mono-label text-[0.58rem] transition-colors duration-300 ${active === item.id ? "text-cream" : "text-cream/75 hover:text-cream"
                        }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 xl:flex">
                <span className="dot-pulse" />
                <span className="mono-label text-[0.52rem] text-cream/78">SDE · 2027</span>
              </div>

              <button
                onClick={() => go("contact")}
                className="hidden items-center gap-1.5 rounded-full bg-cream px-4 py-2 text-[0.72rem] font-medium tracking-tight text-ink transition-colors duration-300 hover:bg-warm sm:flex"
              >
                Let&rsquo;s talk
                <ArrowUpRight size={13} strokeWidth={2} />
              </button>

              <button
                onClick={() => setOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-warm/50 hover:text-cream lg:hidden"
                aria-label="Open menu"
                aria-expanded={open}
              >
                <Menu size={16} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] bg-ink/97 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex h-full flex-col overflow-y-auto px-6 pb-8 pt-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl text-cream">
                  DK<span className="text-warm">.</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream"
                  aria-label="Close menu"
                >
                  <X size={17} strokeWidth={1.6} />
                </button>
              </div>

              <nav className="mt-14 flex-1" aria-label="Mobile">
                <ul className="space-y-1">
                  {NAV.map((item, i) => (
                    <motion.li
                      key={item.id}
                      initial={reduce ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * i + 0.05, duration: 0.5 }}
                      className="border-b border-cream/8"
                    >
                      <button
                        onClick={() => go(item.id)}
                        className="flex w-full items-baseline justify-between py-4 text-left"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="mono-label text-[0.55rem] text-warm">{item.index}</span>
                          <span className="font-display text-[2.1rem] leading-none text-cream">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight size={16} className="text-cream/30" />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="space-y-3">
                <p className="mono-label text-[0.55rem] text-cream/40">Elsewhere</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      className="link-underline text-sm text-cream/70"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-2 block font-mono text-xs text-warm/90"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
