import { Container, Reveal, SectionHead } from "../ui/primitives";
import { experience, leadershipHighlights } from "../../data/content";

export function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24 sm:py-32 lg:py-40">
      <Container>
        <SectionHead
          index="04"
          label="Experience"
          title={
            <>
              Shipping inside real <span className="serif-italic text-warm">teams</span>.
            </>
          }
          note="Internships, leadership, client engineering, and open source — where deadlines were real and every diff had to pass review."
        />

        <div className="panel mt-14 px-6 py-2 sm:px-8 lg:mt-20">
          <div className="hidden grid-cols-12 gap-6 border-b border-cream/15 pb-3 pt-4 lg:grid">
            <span className="mono-label col-span-3 text-[0.48rem] text-cream/60">Timeline</span>
            <span className="mono-label col-span-4 text-[0.48rem] text-cream/60">Role</span>
            <span className="mono-label col-span-5 text-[0.48rem] text-cream/60">Scope</span>
          </div>

          {experience.map((role, i) => (
            <Reveal key={`${role.company}-${role.role}`} delay={i * 0.05}>
              <article className="group relative grid gap-5 border-b border-cream/12 py-8 transition-colors duration-500 last:border-b-0 hover:border-warm/35 lg:grid-cols-12 lg:gap-6 lg:py-9">
                {/* hover wash */}
                <div className="pointer-events-none absolute inset-x-[-1rem] inset-y-0 -z-10 bg-gradient-to-r from-warm/[0.06] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="lg:col-span-3">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-warm transition-transform duration-500 group-hover:scale-150" />
                    <p className="mono-label text-[0.54rem] text-warm">{role.period}</p>
                  </div>
                  <p className="mono-label mt-2 text-[0.48rem] text-cream/65">{role.mode}</p>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="text-[1.18rem] leading-snug tracking-[-0.02em] text-cream transition-colors group-hover:text-warm">
                    {role.role}
                  </h3>
                  <p className="mt-1 text-[0.88rem] text-cream/85">
                    {role.company}
                    <span className="px-1.5 text-cream/40">·</span>
                    <span className="text-cream/65">{role.location}</span>
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <ul className="space-y-2">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-[0.85rem] leading-relaxed text-cream/82"
                      >
                        <span className="mt-[0.48rem] h-px w-2.5 shrink-0 bg-warm/70" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {role.tech.map((tech) => (
                      <li key={tech} className="chip py-1 text-[0.55rem]">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Leadership & Community Highlight Strip */}
        <Reveal delay={0.08}>
          <div className="mt-14 border-t border-cream/12 pt-10">
            <div className="flex items-center gap-3">
              <span className="mono-label text-[0.5rem] text-warm">Leadership &amp; Community</span>
              <span className="h-px flex-1 bg-cream/10" />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {leadershipHighlights.map((item) => (
                <div
                  key={item.index}
                  className="panel panel-hover flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="mono-label text-[0.44rem] text-warm/80">{item.index}</span>
                      <span className="h-1 w-1 rounded-full bg-warm/60" />
                    </div>
                    <p className="mt-3 text-[0.88rem] font-medium tracking-tight text-cream">
                      {item.org}
                    </p>
                    <p className="mono-label mt-1 text-[0.46rem] text-warm/85">{item.role}</p>
                  </div>
                  <p className="mt-3 text-[0.76rem] leading-relaxed text-cream/74">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
