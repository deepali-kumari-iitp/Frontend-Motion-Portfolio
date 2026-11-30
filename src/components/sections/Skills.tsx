import { useState, type MouseEvent } from "react";
import { Container, Reveal, SectionHead } from "../ui/primitives";
import { TechIcon } from "../ui/TechIcon";
import { skillGroups } from "../../data/content";
import { sceneState } from "../../lib/scene-state";

function spotlight(event: MouseEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function Skills() {
  const [activeLabel, setActiveLabel] = useState<string | null>(null);

  return (
    <section id="skills" className="relative z-10 py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHead
            index="02"
            label="Capabilities"
            title={
              <>
                A stack chosen for <span className="serif-italic text-warm">leverage</span>, not
                completeness.
              </>
            }
            note="Hover any category or technology — the 3D neural constellation behind this canvas locks onto and illuminates that cluster in real time."
          />

          <div className="shrink-0 self-start rounded-full border border-cream/12 bg-ink/75 px-3.5 py-1.5 backdrop-blur-md lg:self-end">
            <span className="mono-label text-[0.5rem] text-warm">
              {activeLabel ? `3D Focus · ${activeLabel}` : "3D Graph · All 7 Clusters"}
            </span>
          </div>
        </div>

        <div className="mt-14 grid gap-3 lg:mt-18 lg:grid-cols-12">
          {skillGroups.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.04} className={`${group.span} min-w-0`}>
              <div
                onMouseMove={spotlight}
                onMouseEnter={() => {
                  sceneState.hoveredSkillGroup = group.id;
                  setActiveLabel(group.title);
                }}
                onMouseLeave={() => {
                  sceneState.hoveredSkillGroup = null;
                  sceneState.hoveredSkillName = null;
                  setActiveLabel(null);
                }}
                className="spotlight-host panel panel-hover group relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-7"
              >
                <div className="relative z-10 flex items-start justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="mono-label text-[0.5rem] text-warm">{group.index}</span>
                      <span className="h-px w-5 bg-cream/25" />
                      <span className="mono-label text-[0.5rem] text-cream/65">Stack</span>
                    </div>
                    <h3 className="mt-3 font-display text-[1.65rem] leading-none tracking-tight text-cream">
                      {group.title}
                    </h3>
                    <p className="mt-2 max-w-[32ch] text-[0.82rem] leading-snug text-cream/75">
                      {group.caption}
                    </p>
                  </div>
                  <span className="font-display text-[2.4rem] leading-none text-cream/[0.12] transition-colors duration-500 group-hover:text-warm/25">
                    {group.index}
                  </span>
                </div>

                <ul className="relative z-10 mt-7 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      onMouseEnter={() => {
                        sceneState.hoveredSkillName = skill.name;
                        setActiveLabel(`${group.title} / ${skill.name}`);
                      }}
                      onMouseLeave={() => {
                        sceneState.hoveredSkillName = null;
                        setActiveLabel(group.title);
                      }}
                      className="chip group/skill cursor-default"
                    >
                      <TechIcon icon={skill.icon} glyph={skill.glyph} />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-3 border-t border-cream/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[62ch] text-[0.76rem] leading-relaxed text-cream/72">
              Zero fabricated proficiency bars or arbitrary percentages. Every technology listed
              here powers real production repositories, hackathon builds, or coursework at IIT Patna.
            </p>
            <p className="mono-label shrink-0 text-[0.5rem] text-cream/65">
              {skillGroups.reduce((n, g) => n + g.skills.length, 0)} verified capabilities
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
