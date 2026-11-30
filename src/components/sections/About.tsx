import { ArrowUpRight } from "lucide-react";
import { Container, Reveal, SectionHead } from "../ui/primitives";
import { currently, principles, profile } from "../../data/content";
import { sceneState } from "../../lib/scene-state";

export function About() {
  return (
    <section id="about" className="relative z-10 py-24 sm:py-32 lg:py-40">
      <Container>
        <SectionHead
          index="01"
          label="About"
          title={
            <>
              Engineering with a reason for <span className="serif-italic text-warm">every</span>{" "}
              decision.
            </>
          }
          note="I care about the part after the demo — the loading state, the failed request, the model that has to explain itself to a clinician."
        />

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* narrative */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="max-w-[56ch] text-[1.3rem] leading-[1.55] tracking-[-0.015em] text-cream/88 sm:text-[1.45rem]">
                I&rsquo;m Deepali Kumari — a Computer Science &amp; Data Analytics undergraduate at
                IIT Patna. Most of my work sits where product engineering meets data: React
                interfaces backed by FastAPI services, ML systems that justify their output, and
                resilient software built for real users.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-7 max-w-[58ch] space-y-5 text-[0.98rem] leading-[1.75] text-cream/82">
                <p>
                  I started with front-end craft — redesigning a grocery marketplace at She Safe,
                  shipping product grids, filters, variants, and gamified level maps. Seeing real
                  users interact with edge cases pulled me deeper into backend architecture: REST
                  APIs, JWT authentication, relational schemas, and peer-to-peer mesh routing.
                </p>
                <p>
                  Open source keeps those instincts sharp: 27+ merged pull requests and a national
                  rank of 40 during OpenCode&rsquo;25, Dark Mode and Theme Switcher architecture
                  merged into GameHub&rsquo;s production branch, plus contributions across Social
                  Summer of Code 2026 and GirlScript Summer of Code.
                </p>
              </div>
            </Reveal>

            {/* education card */}
            <Reveal delay={0.12}>
              <div className="panel panel-hover mt-10 grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-end sm:p-7">
                <div>
                  <p className="mono-label text-[0.52rem] text-warm">Education</p>
                  <h3 className="mt-3 text-[1.15rem] leading-snug tracking-tight text-cream">
                    {profile.college}
                  </h3>
                  <p className="mt-1.5 text-[0.88rem] text-cream/78">{profile.degree}</p>
                  <p className="mono-label mt-3 text-[0.52rem] text-cream/60">
                    {profile.educationYears} · {profile.location}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-display text-[2.9rem] leading-none tracking-tight text-cream">
                    {profile.cpi}
                    <span className="text-[1.1rem] text-cream/60">/10</span>
                  </p>
                  <p className="mono-label mt-2 text-[0.5rem] text-cream/65">Current CPI</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* aside */}
          <div className="lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="panel p-6">
                <p className="mono-label text-[0.52rem] text-warm">Currently</p>
                <dl className="mt-5 space-y-4">
                  {currently.map((item) => (
                    <div key={item.label} className="flex items-baseline justify-between gap-6">
                      <dt className="mono-label shrink-0 text-[0.5rem] text-cream/60">
                        {item.label}
                      </dt>
                      <dd className="text-right text-[0.86rem] leading-snug text-cream/90">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-10 panel p-6">
                <p className="mono-label text-[0.52rem] text-warm">Engineering Philosophy</p>
                <ul className="mt-4">
                  {principles.map((p) => (
                    <li
                      key={p.index}
                      onMouseEnter={() => {
                        sceneState.hoveredPrincipleIndex = p.index;
                      }}
                      onMouseLeave={() => {
                        sceneState.hoveredPrincipleIndex = null;
                      }}
                      className="group border-t border-cream/12 py-5 transition-colors hover:border-warm/45"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mono-label mt-1 text-[0.5rem] text-warm">{p.index}</span>
                        <div>
                          <h3 className="text-[0.98rem] tracking-tight text-cream transition-colors group-hover:text-warm">
                            {p.title}
                          </h3>
                          <p className="mt-1.5 max-w-[38ch] text-[0.84rem] leading-relaxed text-cream/75 transition-colors group-hover:text-cream/90">
                            {p.body}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <a
                href={profile.socials[0].href}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor="OPEN"
                className="group mt-8 inline-flex items-center gap-2 text-[0.82rem] text-cream/80 transition-colors hover:text-warm"
              >
                Explore GitHub repositories
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-warm"
                />
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
