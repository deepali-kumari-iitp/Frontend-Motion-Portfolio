import { marqueeWords } from "../../data/content";

export function Marquee() {
  const items = [...marqueeWords, ...marqueeWords];

  return (
    <div className="relative z-10 overflow-hidden border-y border-cream/10 bg-ink/40 py-4 backdrop-blur-[2px]">
      <div className="marquee items-center">
        {items.map((word, i) => (
          <span
            key={`${word}-${i}`}
            aria-hidden={i >= marqueeWords.length ? "true" : undefined}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            <span className="mono-label text-[0.68rem] text-cream/75">{word}</span>
            <span className="text-[0.68rem] text-warm/80">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
