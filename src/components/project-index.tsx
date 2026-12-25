"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, GalleryHorizontalEnd, LayoutGrid, List } from "lucide-react";
import { portfolio, type Project } from "@/data/portfolio";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { useSafeMotion } from "@/hooks/use-reduced-motion";
import { ProjectVisual } from "@/components/project-visual";
import { ProjectSpotlight } from "@/components/project-spotlight";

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
  const { reduce } = useSafeMotion();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [view, setView] = useState<ViewMode>("showcase");

  const visibleProjects = portfolio.projects.filter((p) =>
    matchesFilter(p, filter)
  );

  return (
    <section
      id="work"
      className="relative max-w-7xl mx-auto px-6 sm:px-10 py-24 sm:py-32 border-t border-white/10"
    >
      {/* Header + Controls */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.lg }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: reduce ? motionTokens.duration.fast : motionTokens.duration.slow,
          ease: motionTokens.easing.smooth,
        }}
        className="space-y-8 mb-12 sm:mb-14"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#f3f3f3]">
              Selected Work
            </h2>
            <p className="max-w-xl text-xs sm:text-sm leading-relaxed text-[#a3a3a3]">
              Academic capstones, solo web utilities, and ESP32 hardware builds — switch between grid Showcase, interactive Spotlight reel, or rapid Index view.
            </p>
          </div>

          <div className="font-mono-tech text-xs text-[#707070] uppercase tracking-[0.14em]">
            Showing {String(visibleProjects.length).padStart(2, "0")} /{" "}
            {String(portfolio.projects.length).padStart(2, "0")}
          </div>
        </div>

        {/* Filter Pills + 3-Mode View Switcher */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 pt-1">
          <div
            role="tablist"
            aria-label="Filter projects"
            className="no-scrollbar flex items-center gap-1 p-1 rounded-full bg-[#161616] border border-white/10 overflow-x-auto max-w-full"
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
                  className={`relative tactile-press shrink-0 whitespace-nowrap min-h-[40px] px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.04em] cursor-pointer ${
                    active ? "text-[#101010]" : "text-[#a3a3a3] hover:text-[#f3f3f3]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={reduce ? { duration: motionTokens.duration.fast } : springs.snappy}
                      className="absolute inset-0 rounded-full bg-[#f3f3f3]"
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
            className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-full bg-[#161616] border border-white/10 w-full sm:w-auto"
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
                    active ? "text-[#101010]" : "text-[#a3a3a3] hover:text-[#f3f3f3]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-view-pill"
                      transition={reduce ? { duration: motionTokens.duration.fast } : springs.snappy}
                      className="absolute inset-0 rounded-full bg-[#f3f3f3]"
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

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
              duration: reduce ? motionTokens.duration.fast : motionTokens.duration.normal,
              ease: motionTokens.easing.smooth,
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.md }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reduce
                    ? { duration: motionTokens.duration.fast }
                    : {
                        ...springs.gentle,
                        delay: idx * motionTokens.stagger.tight,
                      }
                }
                className="card-hover-stage group flex flex-col h-full rounded-[22px] bg-[#151515] border border-white/10 hover:border-white/25 p-3 transition-colors duration-200"
              >
                {/* Clickable Visual + Copy Link to Case Study */}
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="view"
                  className="flex flex-col flex-1"
                >
                  <ProjectVisual project={project} vivid />

                  <div className="flex flex-col flex-1 gap-3.5 px-4 pt-5 pb-4 sm:px-5">
                    <div className="flex items-center justify-between gap-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#888888]">
                      <span>
                        {project.index} · {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#d4d4d4]">
                        {project.year}
                        <ArrowUpRight className="card-hover-arrow w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-2xl sm:text-[28px] font-medium tracking-[-0.025em] text-[#f3f3f3]">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#c8c8c8]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-[#999999]">
                      {project.summary}
                    </p>
                  </div>
                </Link>

                {/* Separate Card Action Bar (Zero nested <a> tags, 1-click Case Study or Live App) */}
                <div className="flex flex-wrap items-center justify-between gap-2 mx-4 sm:mx-5 mt-1 pt-3 pb-1 border-t border-white/10 text-[11px] font-mono-tech uppercase tracking-[0.12em]">
                  <span className="text-[#888888]">{project.status}</span>
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="editorial-link inline-flex items-center min-h-[40px] text-[#d4d4d4] hover:text-[#ffffff]"
                    >
                      Case Study
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link inline-flex items-center gap-1 min-h-[40px] text-[#ffffff]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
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
              duration: reduce ? motionTokens.duration.fast : motionTokens.duration.normal,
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
              duration: reduce ? motionTokens.duration.fast : motionTokens.duration.normal,
              ease: motionTokens.easing.smooth,
            }}
            className="divide-y divide-white/10 border-y border-white/10"
          >
            {visibleProjects.map((project) => (
              <div
                key={project.slug}
                className="card-hover-stage group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center py-6 sm:py-7 hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors duration-200"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="view"
                  className="md:col-span-9 grid grid-cols-1 md:grid-cols-9 gap-2 md:gap-6 items-baseline"
                >
                  <span className="md:col-span-1 font-mono-tech text-xs text-[#707070]">
                    {project.index}
                  </span>
                  <div className="md:col-span-4 space-y-1">
                    <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#f3f3f3]">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#8e8e8e] md:hidden">
                      {project.subtitle}
                    </p>
                  </div>
                  <span className="hidden md:block md:col-span-4 text-sm text-[#a3a3a3]">
                    {project.subtitle}
                  </span>
                </Link>

                <div className="md:col-span-3 flex items-center md:justify-end gap-4 font-mono-tech text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-[#888888]">{project.year}</span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex items-center gap-1 text-[#f3f3f3]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-[#d4d4d4] hover:text-[#ffffff]"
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
