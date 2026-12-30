"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useSafeMotion } from "@/hooks/use-reduced-motion";
import { ProjectVisual } from "@/components/project-visual";
import { MagneticButton } from "@/components/magnetic-button";
import { ContactFooter } from "@/components/contact-footer";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CaseStudyViewProps {
  project: Project;
  nextProject: Project;
}

export function CaseStudyView({ project, nextProject }: CaseStudyViewProps) {
  const mainRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { reduce } = useSafeMotion();

  useGSAP(
    () => {
      if (reduce) return;

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".cs-reveal").forEach((section) => {
        gsap.from(section, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: mainRef, dependencies: [reduce, project.slug], revertOnUpdate: true }
  );

  return (
    <main ref={mainRef} className="pt-28 relative">
      {/* Hairline Reading Progress Bar (GSAP ScrollTrigger) */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)", transformOrigin: "left" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#f3f3f3] z-50 pointer-events-none will-change-transform"
      />

      <article className="max-w-5xl mx-auto px-6 sm:px-10 pb-24 space-y-16">
        {/* Back link */}
        <div>
          <Link
            href="/#work"
            className="editorial-link inline-flex items-center gap-2 py-1 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#8e8e8e] hover:text-[#f3f3f3]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Selected Work</span>
          </Link>
        </div>

        {/* Project Hero */}
        <header className="space-y-7 pb-10 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#8e8e8e]">
            <span>{project.index}</span>
            <span>/</span>
            <span>{project.category}</span>
            <span>/</span>
            <span>{project.year}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.04em] text-[#f3f3f3]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-2xl text-[#d0d0d0] max-w-3xl leading-snug">
            {project.subtitle}
          </p>

          <p className="text-sm sm:text-base leading-relaxed text-[#a0a0a0] max-w-3xl">
            {project.summary}
          </p>

          {project.liveUrl && (
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <MagneticButton href={project.liveUrl} variant="primary" external>
                <span>Visit Live App</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticButton>
              {project.liveDomain && (
                <span className="font-mono-tech text-xs text-[#787878]">
                  {project.liveDomain}
                </span>
              )}
            </div>
          )}

          {/* Expanded Monochrome Visual Stage */}
          <div className="pt-2">
            <ProjectVisual project={project} expanded />
          </div>

          {/* Key Metadata Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/10">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#787878]">
                  {metric.label}
                </div>
                <div className="font-display text-lg font-medium text-[#f3f3f3]">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Problem & Approach */}
        <section className="cs-reveal grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-medium text-[#f3f3f3]">
              The problem
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#b5b5b5]">
              {project.problem}
            </p>
          </div>
          <div className="space-y-3 md:border-l md:border-white/10 md:pl-10">
            <h2 className="font-display text-xl font-medium text-[#f3f3f3]">
              The approach
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#b5b5b5]">
              {project.approach}
            </p>
          </div>
        </section>

        {/* Key Features & My Contribution */}
        <section className="cs-reveal grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-white/10">
          <div className="space-y-4">
            <h2 className="font-display text-xl font-medium text-[#f3f3f3]">
              Key features
            </h2>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="py-3.5 text-sm leading-relaxed text-[#cccccc]"
                >
                  {feat}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-xl font-medium text-[#f3f3f3]">
              My contribution
            </h2>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {project.contributions.map((item) => (
                <li
                  key={item}
                  className="py-3.5 text-sm leading-relaxed text-[#cccccc]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Stack & Project Status */}
        <section className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-mono-tech bg-white/[0.05] text-[#d4d4d4] border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#8e8e8e]">
            {project.projectType} · {project.status}
          </span>
        </section>

        {/* Next Project */}
        <section className="pt-10 border-t border-white/10">
          <Link
            href={`/projects/${nextProject.slug}`}
            data-cursor="view"
            className="card-hover-stage group flex items-center justify-between gap-6 rounded-2xl bg-[#151515] border border-white/10 hover:border-white/30 p-6 sm:p-8 transition-colors duration-200"
          >
            <div className="space-y-1.5">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#8e8e8e]">
                NEXT CASE STUDY · {nextProject.index}
              </div>
              <div className="font-display text-2xl sm:text-3xl font-medium text-[#f3f3f3]">
                {nextProject.title}
              </div>
              <div className="text-xs sm:text-sm text-[#9a9a9a]">
                {nextProject.subtitle}
              </div>
            </div>
            <ArrowUpRight className="card-hover-arrow w-6 h-6 text-[#a3a3a3] group-hover:text-[#ffffff] shrink-0" />
          </Link>
        </section>
      </article>

      <ContactFooter />
    </main>
  );
}
