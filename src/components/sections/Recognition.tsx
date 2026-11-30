import { Award, ShieldCheck } from "lucide-react";
import { Container, Counter, Reveal, SectionHead } from "../ui/primitives";
import { achievements, stats } from "../../data/content";

const KIND_LABEL: Record<string, string> = {
  competition: "Competition",
  "open-source": "Open source",
  community: "Community",
};

export function Recognition() {
  return (
    <section id="recognition" className="relative z-10 py-24 sm:py-32 lg:py-40">
      <Container>
        <SectionHead
          index="05"
          label="Recognition"
          title={
            <>
              Measured in <span className="serif-italic text-warm">merged</span> code, not noise.
            </>
          }
          note="National competitions, open-source leaderboards, and merged production pull requests. Every milestone below reflects verified work."
        />

        {/* stats band */}
        <Reveal delay={0.06}>
          <div className="mt-14 grid grid-cols-2 border border-cream/15 bg-ink/82 backdrop-blur-md sm:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`px-5 py-7 sm:px-6 sm:py-8 ${i % 2 === 1 ? "border-l border-cream/12" : ""
                  } ${i > 1 ? "border-t border-cream/12 sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""
                  }`}
              >
                <p className="font-display text-[2.4rem] leading-none tracking-[-0.03em] text-cream sm:text-[2.9rem]">
                  <Counter
                    value={stat.value}
                    decimals={stat.decimals ?? 0}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-3 text-[0.76rem] leading-snug text-cream/80">{stat.label}</p>
                <p className="mono-label mt-1.5 text-[0.48rem] text-warm/85">{stat.note}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* achievement cards */}
        <div className="mt-3 grid gap-3 lg:grid-cols-12">
          {achievements.map((item, i) => {
            const span =
              i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : "lg:col-span-4";

            return (
              <Reveal key={item.index} delay={0.04 * i} className={span}>
                <article className="panel panel-hover group relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="mono-label text-[0.48rem] text-warm">{item.index}</span>
                      <span className="h-px w-4 bg-cream/25" />
                      <span className="mono-label text-[0.48rem] text-cream/65">
                        {KIND_LABEL[item.kind]}
                      </span>
                    </div>
                    <Award
                      size={15}
                      strokeWidth={1.5}
                      className="text-cream/45 transition-colors duration-500 group-hover:text-warm"
                    />
                  </div>

                  <div className="mt-8">
                    <p className="mono-label text-[0.5rem] text-warm">{item.title}</p>
                    <h3
                      className={`mt-2 tracking-[-0.035em] text-cream ${i === 0
                        ? "font-display text-[2.1rem] leading-[1.05] sm:text-[2.6rem]"
                        : "text-[1.35rem] leading-tight sm:text-[1.5rem]"
                        }`}
                    >
                      {item.headline}
                    </h3>
                    <p className="mt-3 max-w-[46ch] text-[0.84rem] leading-relaxed text-cream/78">
                      {item.detail}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-cream/10 pt-3">
                    <span className="mono-label text-[0.48rem] text-cream/65">{item.meta}</span>
                    {i === 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-warm">
                        <ShieldCheck size={12} /> Original credential on request
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-[0.76rem] leading-relaxed text-cream/60">
            Official certificate scans (including Flipkart GRiD 8.0, 25 Sep 2026) are furnished
            directly on request — zero synthetic or placeholder certificates are displayed here.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
