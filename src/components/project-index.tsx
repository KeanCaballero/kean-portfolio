"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, GalleryHorizontalEnd, LayoutGrid, List } from "lucide-react";
import { portfolio, type Project } from "@/data/portfolio";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { useSafeMotion } from "@/hooks/use-reduced-motion";
import { ProjectVisual } from "@/components/project-visual";
import { ProjectSpotlight } from "@/components/project-spotlight";
import { MagicCard } from "@/components/magic-ui/magic-card";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type FilterKey = "all" | "fullstack" | "solo" | "hardware";
type ViewMode = "showcase" | "spotlight" | "index";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Work" },
  { key: "fullstack", label: "Web & AI" },
  { key: "solo", label: "Solo Builds" },
  { key: "hardware", label: "Hardware" },
];

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "hardware") return project.slug === "mindbuddy";
  if (filter === "solo") return project.projectType.toLowerCase().includes("solo");
  return project.slug !== "mindbuddy";
}

export function ProjectIndex() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reduce } = useSafeMotion();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [view, setView] = useState<ViewMode>("showcase");

  const visibleProjects = portfolio.projects.filter((p) =>
    matchesFilter(p, filter)
  );

  // GSAP ScrollTrigger owns scroll-driven entrance & subtle parallax (synced with Lenis)
  useGSAP(
    () => {
      if (reduce) return;

      gsap.from(".work-header-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".work-header-reveal",
          start: "top 86%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".project-parallax-stage").forEach((el) => {
        gsap.fromTo(
          el,
          { y: -10 },
          {
            y: 10,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [reduce, view, filter], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative max-w-7xl mx-auto px-6 sm:px-10 py-24 sm:py-32 border-t border-[#f2efe9]/10"
    >
      {/* Header + Controls */}
      <div className="work-header-reveal space-y-8 mb-12 sm:mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#f2efe9]">
              Selected{" "}
              <span className="font-serif-accent text-[#d4a373] font-normal">
                work
              </span>
            </h2>
            <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-[#a8a298]">
              Four real builds so far: a team healthcare capstone, two solo web apps I use myself, and an ESP32 desk buddy. Browse them as cards, a spotlight reel, or a quick list.
            </p>
          </div>

          <div className="font-mono-tech text-xs text-[#756f66] uppercase tracking-[0.14em]">
            Showing {String(visibleProjects.length).padStart(2, "0")} /{" "}
            {String(portfolio.projects.length).padStart(2, "0")}
          </div>
        </div>

        {/* Filter Pills + 3-Mode View Switcher */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 pt-1">
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-2xl sm:rounded-full bg-[#151412] border border-[#f2efe9]/10 max-w-full"
          >
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={`relative tactile-press shrink-0 whitespace-nowrap min-h-[40px] px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-medium tracking-[0.04em] cursor-pointer ${
                    active ? "text-[#0e0d0c]" : "text-[#a8a298] hover:text-[#f2efe9]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={
                        reduce
                          ? { duration: motionTokens.duration.fast }
                          : springs.snappy
                      }
                      className="absolute inset-0 rounded-full bg-[#f2efe9]"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Project layout view"
            className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-full bg-[#151412] border border-[#f2efe9]/10 w-full sm:w-auto"
          >
            {(
              [
                { key: "showcase", label: "Showcase", Icon: LayoutGrid },
                { key: "spotlight", label: "Spotlight", Icon: GalleryHorizontalEnd },
                { key: "index", label: "Index", Icon: List },
              ] as const
            ).map(({ key, label, Icon }) => {
              const active = view === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setView(key)}
                  className={`relative tactile-press min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                    active ? "text-[#0e0d0c]" : "text-[#a8a298] hover:text-[#f2efe9]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-view-pill"
                      transition={
                        reduce
                          ? { duration: motionTokens.duration.fast }
                          : springs.snappy
                      }
                      className="absolute inset-0 rounded-full bg-[#f2efe9]"
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content Stage */}
      <AnimatePresence mode="wait">
        {view === "showcase" && (
          <motion.div
            key={`showcase-${filter}`}
            initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: reduce ? 0 : -motionTokens.distance.xs,
              transition: { duration: motionTokens.duration.exit },
            }}
            transition={{
              duration: reduce
                ? motionTokens.duration.fast
                : motionTokens.duration.normal,
              ease: motionTokens.easing.smooth,
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
          >
            {visibleProjects.map((project, idx) => (
              <MagicCard
                key={project.slug}
                className={`card-hover-stage p-3 ${
                  idx % 2 === 1 ? "md:translate-y-4" : ""
                }`}
              >
                {/* Clickable Visual + Copy Link to Case Study */}
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="view"
                  className="flex flex-col flex-1"
                >
                  <div className="project-parallax-stage overflow-hidden rounded-[14px]">
                    <ProjectVisual project={project} vivid />
                  </div>

                  <div className="flex flex-col flex-1 gap-3.5 px-4 pt-5 pb-4 sm:px-5">
                    <div className="flex items-center justify-between gap-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#756f66]">
                      <span>
                        {project.index} · {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#d4a373]">
                        {project.year}
                        <ArrowUpRight className="card-hover-arrow w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-2xl sm:text-[28px] font-medium tracking-[-0.025em] text-[#f2efe9]">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#c9c3b8]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-[#a8a298]">
                      {project.summary}
                    </p>
                  </div>
                </Link>

                {/* Separate Card Action Bar (Zero nested <a> tags) */}
                <div className="flex flex-wrap items-center justify-between gap-2 mx-4 sm:mx-5 mt-1 pt-3 pb-1 border-t border-[#f2efe9]/10 text-[11px] font-mono-tech uppercase tracking-[0.12em]">
                  <span className="inline-flex items-center gap-2 text-[#8f897f]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373]/80" />
                    {project.status}
                  </span>
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="editorial-link inline-flex items-center min-h-[40px] text-[#c9c3b8] hover:text-[#f2efe9]"
                    >
                      Case Study
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link inline-flex items-center gap-1 min-h-[40px] text-[#f2efe9]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3 text-[#d4a373]" />
                      </a>
                    )}
                  </div>
                </div>
              </MagicCard>
            ))}
          </motion.div>
        )}

        {view === "spotlight" && (
          <motion.div
            key={`spotlight-${filter}`}
            initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: reduce ? 0 : -motionTokens.distance.xs,
              transition: { duration: motionTokens.duration.exit },
            }}
            transition={{
              duration: reduce
                ? motionTokens.duration.fast
                : motionTokens.duration.normal,
              ease: motionTokens.easing.smooth,
            }}
          >
            <ProjectSpotlight projects={visibleProjects} />
          </motion.div>
        )}

        {view === "index" && (
          <motion.div
            key={`index-${filter}`}
            initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: reduce ? 0 : -motionTokens.distance.xs,
              transition: { duration: motionTokens.duration.exit },
            }}
            transition={{
              duration: reduce
                ? motionTokens.duration.fast
                : motionTokens.duration.normal,
              ease: motionTokens.easing.smooth,
            }}
            className="divide-y divide-[#f2efe9]/10 border-y border-[#f2efe9]/10"
          >
            {visibleProjects.map((project) => (
              <div
                key={project.slug}
                className="card-hover-stage group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center py-6 sm:py-7 hover:bg-[#f2efe9]/[0.025] px-2 -mx-2 rounded-lg transition-colors duration-200"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="view"
                  className="md:col-span-9 grid grid-cols-1 md:grid-cols-9 gap-2 md:gap-6 items-baseline"
                >
                  <span className="md:col-span-1 font-mono-tech text-xs text-[#756f66]">
                    {project.index}
                  </span>
                  <div className="md:col-span-4 space-y-1">
                    <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#f2efe9]">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#8f897f] md:hidden">
                      {project.subtitle}
                    </p>
                  </div>
                  <span className="hidden md:block md:col-span-4 text-sm text-[#a8a298]">
                    {project.subtitle}
                  </span>
                </Link>

                <div className="md:col-span-3 flex items-center md:justify-end gap-4 font-mono-tech text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-[#756f66]">{project.year}</span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex items-center gap-1 text-[#f2efe9]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3 h-3 text-[#d4a373]" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-[#c9c3b8] hover:text-[#f2efe9]"
                  >
                    <span>Read</span>
                    <ArrowUpRight className="card-hover-arrow w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
