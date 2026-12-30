"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { motionConfig } from "@/lib/motion-config";
import { useMounted, useSafeMotion } from "@/hooks/use-reduced-motion";
import { ProjectVisual } from "@/components/project-visual";
import { MagneticButton } from "@/components/magnetic-button";

const AUTO_INTERVAL_MS = 5600;

interface ProjectSpotlightProps {
  projects: Project[];
}

export function ProjectSpotlight({ projects }: ProjectSpotlightProps) {
  const mounted = useMounted();
  const { reduce } = useSafeMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  // Reset index cleanly whenever the filtered project list changes
  const safeIndex = activeIndex < projects.length ? activeIndex : 0;
  const activeProject = projects[safeIndex];

  useEffect(() => {
    setActiveIndex(0);
  }, [projects.length]);

  const shouldAutoPlay =
    mounted &&
    projects.length > 1 &&
    !reduce &&
    !isPaused &&
    !isHovered &&
    !isFocused &&
    !tabHidden &&
    motionConfig.shouldAnimate();

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!shouldAutoPlay) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [shouldAutoPlay, projects.length]);

  if (!activeProject) return null;

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % projects.length);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={() => setIsFocused(false)}
      aria-roledescription="carousel"
      aria-label="Project spotlight reel"
      className="rounded-[24px] bg-[#151412] border border-[#f2efe9]/[0.11] p-4 sm:p-6 space-y-6"
    >
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#a3a3a3]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373]" />
          <span>
            SPOTLIGHT · {String(safeIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {projects.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume spotlight reel" : "Pause spotlight reel"}
              className="tactile-press w-10 h-10 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-[#c8c8c8] hover:text-[#ffffff] cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="tactile-press w-10 h-10 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-[#c8c8c8] hover:text-[#ffffff] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="tactile-press w-10 h-10 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-[#c8c8c8] hover:text-[#ffffff] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Main Split Stage: Large Vivid Visual + Deep Overview */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject.slug}
          initial={
            mounted && !reduce
              ? { opacity: 0, y: motionTokens.distance.xs }
              : { opacity: 1, y: 0 }
          }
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
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
        >
          {/* Left 7 cols — Swipeable Visual Stage (motion-advanced Rule 3: offset + velocity) */}
          <motion.div
            drag={projects.length > 1 && !reduce ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (projects.length <= 1) return;
              if (info.offset.x < -50 || info.velocity.x < -300) goNext();
              else if (info.offset.x > 50 || info.velocity.x > 300) goPrev();
            }}
            className="lg:col-span-7 touch-pan-y"
          >
            <Link
              href={`/projects/${activeProject.slug}`}
              data-cursor="view"
              className="card-hover-stage group block"
            >
              <ProjectVisual project={activeProject} expanded vivid />
            </Link>
          </motion.div>

          {/* Right 5 cols — Project Details & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8e8e8e]">
                <span>{activeProject.index}</span>
                <span>·</span>
                <span>{activeProject.category}</span>
                <span>·</span>
                <span>{activeProject.year}</span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#f3f3f3]">
                  {activeProject.title}
                </h3>
                <p className="text-sm sm:text-base text-[#d0d0d0]">
                  {activeProject.subtitle}
                </p>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-[#9e9e9e]">
                {activeProject.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeProject.stack.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono-tech bg-white/[0.04] text-[#cccccc] border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.12em]">
                <span className="text-[#787878]">{activeProject.projectType}</span>
                <span className="text-[#e5e5e5]">{activeProject.status}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <MagneticButton
                  href={`/projects/${activeProject.slug}`}
                  variant="primary"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </MagneticButton>
                {activeProject.liveUrl && (
                  <MagneticButton
                    href={activeProject.liveUrl}
                    variant="ghost"
                    external
                  >
                    <span>Visit Live App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </MagneticButton>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom Project Selector Tabs */}
      {projects.length > 1 && (
        <div
          role="tablist"
          aria-label="Select project in spotlight"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-white/[0.08]"
        >
          {projects.map((p, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`relative tactile-press overflow-hidden text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? "bg-white/[0.06] border-white/25 text-[#f3f3f3]"
                    : "bg-transparent border-white/[0.07] text-[#888888] hover:text-[#d4d4d4] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] opacity-75">
                  <span>{p.index}</span>
                  <span>{p.year}</span>
                </div>
                <div className="text-xs font-medium truncate mt-1">
                  {p.title}
                </div>

                {active && (
                  <motion.span
                    key={`spot-${safeIndex}-${shouldAutoPlay ? "play" : "hold"}`}
                    initial={{ scaleX: shouldAutoPlay ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      shouldAutoPlay
                        ? { duration: AUTO_INTERVAL_MS / 1000, ease: "linear" }
                        : springs.snappy
                    }
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4a373] origin-left"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
