import { ArrowUp } from "lucide-react";
import { Container } from "./ui/primitives";
import { profile } from "../data/content";
import { scrollToId } from "../lib/scroll-to";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-cream/10">
      <Container className="py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <button
              onClick={() => scrollToId("hero")}
              className="group flex items-baseline gap-2"
              aria-label="Back to top"
            >
              <span className="font-display text-[1.6rem] leading-none tracking-tight text-cream">
                DK<span className="text-warm">.</span>
              </span>
              <span className="mono-label text-[0.48rem] text-cream/65 transition-colors group-hover:text-cream">
                {profile.firstName} {profile.lastName}
              </span>
            </button>
            <p className="mt-3 max-w-[38ch] text-[0.76rem] leading-relaxed text-cream/65">
              Designed and built from scratch — WebGL scene, type system and all. {profile.location}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {profile.socials.slice(0, 3).map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline mono-label text-[0.5rem] text-cream/70 transition-colors hover:text-warm"
              >
                {social.label}
              </a>
            ))}
            <a
              href={`mailto:${profile.email}`}
              className="link-underline mono-label text-[0.5rem] text-cream/70 transition-colors hover:text-warm"
            >
              Email
            </a>
          </div>

          <div className="flex items-center gap-5">
            <p className="mono-label text-[0.48rem] text-cream/60">© 2026</p>
            <button
              onClick={() => scrollToId("hero")}
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 text-cream/75 transition-colors hover:border-warm/60 hover:text-cream"
              aria-label="Back to top"
            >
              <ArrowUp
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
