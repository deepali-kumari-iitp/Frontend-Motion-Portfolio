import { lazy, Suspense, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Box, Minus, Plus } from "lucide-react";
import { Container, Reveal, SectionHead } from "../ui/primitives";
import { projects, type Project } from "../../data/content";
import { sceneState } from "../../lib/scene-state";

/** Keeps the flagship WebGL lab out of the initial payload. */
const Project3DLab = lazy(() =>
  import("../scene/Project3DLab").then((module) => ({ default: module.Project3DLab })),
);

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];
type FlagshipId = "cardiovision" | "typeup" | "aegis" | "aurashield";
type StatusFilter = "All" | "Completed" | "Ongoing";

function StatusTag({ status }: { status: Project["status"] }) {
  const ongoing = status === "Ongoing";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-ink/75 px-2.5 py-0.5 backdrop-blur-md">
      <span
        className={`h-1.5 w-1.5 rounded-full ${ongoing ? "bg-warm" : "bg-[#7ee0a8]/80"}`}
        aria-hidden="true"
      />
      <span className="mono-label text-[0.60rem] text-cream/70">{status}</span>
    </span>
  );
}

function ArchiveRow({ project }: { project: Project }) {
  const href = project.links?.[0]?.href;

  const body = (
    <>
      <span className="mono-label col-span-1 text-[0.62rem] text-cream/55">{project.index}</span>
      <div className="col-span-7 min-w-0 sm:col-span-4">
        <h4 className="flex items-center gap-2 text-[0.95rem] tracking-tight text-cream transition-colors group-hover:text-warm">
          {project.name}
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              project.status === "Ongoing" ? "bg-warm" : "bg-[#7ee0a8]/85"
            }`}
            title={project.status}
          />
        </h4>
        <p className="mt-0.5 truncate text-[0.78rem] text-cream/72">{project.summary}</p>
      </div>
      <span className="mono-label col-span-3 hidden text-[0.61rem] text-cream/60 sm:block">
        {project.kind}
      </span>
      <span className="mono-label col-span-3 hidden text-[0.61rem] text-cream/60 lg:block">
        {project.tech.slice(0, 3).join(" · ")}
      </span>
      <span className="col-span-4 flex items-center justify-end gap-2 sm:col-span-1">
        <span className="mono-label text-[0.60rem] text-cream/65 sm:hidden">{project.status}</span>
        {href ? (
          <ArrowUpRight
            size={13}
            className="text-cream/65 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-warm"
          />
        ) : (
          <span className="mono-label text-[0.60rem] text-cream/55">{project.year}</span>
        )}
      </span>
    </>
  );

  const className =
    "group grid grid-cols-12 items-center gap-2 border-t border-cream/8 py-3.5 transition-colors duration-300 hover:border-warm/25 sm:gap-4";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        data-cursor="OPEN"
        className={className}
      >
        {body}
      </a>
    );
  }

  return <div className={className}>{body}</div>;
}

export function Work() {
  const [selectedId, setSelectedId] = useState<FlagshipId>("cardiovision");
  const [openArchive, setOpenArchive] = useState(false);
  const [filter, setFilter] = useState<StatusFilter>("All");
  const reduce = useReducedMotion();

  const featured = useMemo(() => projects.filter((p) => p.featured), []);
  const archive = useMemo(() => {
    const rest = projects.filter((p) => !p.featured);
    if (filter === "All") return rest;
    return rest.filter((p) => p.status === filter);
  }, [filter]);

  const activeProject = featured.find((p) => p.id === selectedId) ?? featured[0];

  const selectProject = (id: FlagshipId) => {
    setSelectedId(id);
    sceneState.selectedProjectId = id;
  };

  return (
    <section id="work" className="relative z-10 py-24 sm:py-32 lg:py-40">
      <Container>
        <SectionHead
          index="03"
          label="Selected work"
          title={
            <>
              Four systems, built to be <span className="serif-italic text-warm">interacted</span>{" "}
              with.
            </>
          }
          note="Select any flagship project to load its real-time 3D WebGL engineering model — inspect coronary SHAP vectors, type live on the 3D key matrix, drop P2P mesh relays, or trigger deepfake audio screening."
        />

        {/* Interactive 3D Flagship Workbench */}
        <Reveal className="mt-14 lg:mt-18">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left 5 columns: Flagship Selector + Verified Specs */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              {featured.map((project) => {
                const isActive = project.id === selectedId;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => selectProject(project.id as FlagshipId)}
                    className={`group w-full rounded-xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                      isActive
                        ? "border-warm/60 bg-espresso/80 shadow-[0_18px_45px_-22px_rgba(217,130,66,0.45)]"
                        : "border-cream/10 bg-ink/60 hover:border-cream/25 hover:bg-espresso/35"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`mono-label text-[0.62rem] ${
                            isActive ? "text-warm" : "text-cream/65"
                          }`}
                        >
                          {project.index}
                        </span>
                        <span className="h-px w-4 bg-cream/25" />
                        <span className="mono-label text-[0.61rem] text-cream/70">
                          {project.kind}
                        </span>
                      </div>
                      <StatusTag status={project.status} />
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-between gap-3">
                      <h3
                        className={`text-[1.25rem] tracking-[-0.02em] transition-colors sm:text-[1.35rem] ${
                          isActive ? "text-cream" : "text-cream/92 group-hover:text-cream"
                        }`}
                      >
                        {project.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-warm">
                        <Box size={11} />
                        {isActive ? "3D Active" : "Load 3D"}
                      </span>
                    </div>

                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-cream/75">
                      {project.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right 7 columns: Live 3D WebGL Lab + Active Project Deep Dossier */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <Suspense
                fallback={
                  <div className="flex h-[430px] w-full items-center justify-center rounded-xl border border-cream/12 bg-[#0c0807]/90 sm:h-[500px]">
                    <span className="mono-label text-cream/55">Initialising 3D laboratory…</span>
                  </div>
                }
              >
                <Project3DLab projectId={selectedId} />
              </Suspense>

              <div className="panel p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/10 pb-4">
                  <div>
                    <p className="mono-label text-[0.61rem] text-warm">
                      Architecture · {activeProject.index} / {activeProject.year}
                    </p>
                    <h4 className="mt-1.5 font-display text-[1.65rem] leading-none tracking-tight text-cream">
                      {activeProject.name}
                    </h4>
                  </div>

                  {activeProject.links?.length ? (
                    <div className="flex flex-wrap gap-3">
                      {activeProject.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          data-cursor="OPEN"
                          className="inline-flex items-center gap-1.5 rounded-full border border-warm/45 bg-warm/10 px-3.5 py-1.5 text-[0.72rem] text-cream transition-colors hover:bg-warm hover:text-ink"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span className="mono-label text-[0.61rem] text-cream/65">
                      {activeProject.status} · Repository private / hackathon submission
                    </span>
                  )}
                </div>

                {activeProject.architectureNote && (
                  <p className="mono-label mt-4 text-[0.63rem] text-cream/75">
                    {activeProject.architectureNote}
                  </p>
                )}

                <ul className="mt-4 space-y-2">
                  {activeProject.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2.5 text-[0.85rem] leading-relaxed text-cream/84"
                    >
                      <Minus size={11} className="mt-1.5 shrink-0 text-warm" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {activeProject.tech.map((tech) => (
                    <li key={tech} className="chip text-[0.68rem]">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Expandable & Filterable All Projects Archive */}
        <Reveal className="mt-16">
          <div className="flex flex-col gap-4 border-t border-cream/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <p className="text-[0.95rem] tracking-tight text-cream">All Additional Projects</p>
              <span className="mono-label text-[0.62rem] text-cream/65">
                {projects.length - featured.length} additional systems · Completed &amp; Ongoing
              </span>
            </div>

            <button
              type="button"
              onClick={() => setOpenArchive((v) => !v)}
              aria-expanded={openArchive}
              className="group inline-flex items-center gap-2 self-start rounded-full border border-cream/18 px-4 py-2 text-[0.74rem] text-cream/75 transition-colors hover:border-warm/50 hover:text-cream sm:self-auto"
            >
              {openArchive ? "Collapse All Projects" : `Explore All ${projects.length} Projects`}
              {openArchive ? (
                <Minus size={13} className="text-warm" />
              ) : (
                <Plus size={13} className="text-warm" />
              )}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {openArchive && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="pt-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {(["All", "Completed", "Ongoing"] as StatusFilter[]).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setFilter(tab)}
                          className={`rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${
                            filter === tab
                              ? "border-warm bg-warm text-ink"
                              : "border-cream/15 text-cream/60 hover:border-warm/40 hover:text-cream"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="mono-label flex items-center gap-1.5 text-[0.58rem] text-cream/55">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#7ee0a8]/70" /> Completed
                      </span>
                      <span className="mono-label flex items-center gap-1.5 text-[0.58rem] text-cream/55">
                        <span className="h-1.5 w-1.5 rounded-full bg-warm/90" /> Ongoing
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-2 pb-2 sm:gap-4">
                    <span className="mono-label col-span-1 text-[0.60rem] text-cream/55">No.</span>
                    <span className="mono-label col-span-7 text-[0.60rem] text-cream/55 sm:col-span-4">
                      Project
                    </span>
                    <span className="mono-label col-span-3 hidden text-[0.60rem] text-cream/55 sm:block">
                      Category
                    </span>
                    <span className="mono-label col-span-3 hidden text-[0.60rem] text-cream/55 lg:block">
                      Stack
                    </span>
                  </div>

                  {archive.map((project) => (
                    <ArchiveRow key={project.id} project={project} />
                  ))}

                  <p className="mt-4 border-t border-cream/10 pt-3 font-mono text-[11px] text-cream/60">
                    Links appear exclusively where a verified public repository exists.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </Container>
    </section>
  );
}
