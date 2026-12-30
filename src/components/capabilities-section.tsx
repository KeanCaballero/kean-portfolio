"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useSafeMotion } from "@/hooks/use-reduced-motion";
import { Marquee } from "@/components/magic-ui/marquee";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MARQUEE_TAGS = portfolio.capabilities.flatMap((cap) => cap.tags);

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reduce } = useSafeMotion();

  useGSAP(
    () => {
      if (reduce) return;

      gsap.from(".cap-row", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cap-list",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".approach-block", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".approach-block",
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reduce], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="max-w-7xl mx-auto px-6 sm:px-10 py-24 sm:py-32 border-t border-white/10 space-y-20 sm:space-y-24"
    >
      {/* Restrained Monochrome Magic UI Marquee (existing capability tags only) */}
      <Marquee items={MARQUEE_TAGS} duration={42} />

      {/* What I Do */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#f3f3f3]">
            From full-stack apps to{" "}
            <span className="font-serif-accent text-[#ffffff] font-normal">
              ESP32 prototypes.
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-[#a3a3a3]">
            {portfolio.about.approachSummary}
          </p>
          <div className="pt-1">
            <Link
              href="/about"
              className="editorial-link inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-[#f3f3f3] pb-1"
            >
              <span>Full About &amp; Approach</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="cap-list lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
          {portfolio.capabilities.map((cap) => (
            <div
              key={cap.index}
              className="cap-row py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
            >
              <span className="sm:col-span-2 font-mono-tech text-xs text-[#707070] pt-1">
                {cap.index}
              </span>
              <div className="sm:col-span-10 space-y-3">
                <h3 className="font-display text-xl font-medium text-[#f3f3f3]">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#a0a0a0] max-w-2xl">
                  {cap.description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-mono-tech text-[11px] text-[#787878]">
                  {cap.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How I Work + Currently Sharpening */}
      <div className="approach-block grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 border-t border-white/10">
        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#f3f3f3]">
            How I build software
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-2">
            {portfolio.about.approachSteps.map((item) => (
              <div
                key={item.step}
                className="pt-4 border-t border-white/10 space-y-2"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-tech text-xs text-[#707070]">
                    {item.step}
                  </span>
                  <h4 className="font-display text-base font-medium text-[#f3f3f3]">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#9a9a9a]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-white/10 lg:pl-10 flex flex-col justify-between">
          <div className="space-y-5">
            <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#f3f3f3]">
              Currently sharpening
            </h3>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {portfolio.about.improving.map((item) => (
                <li
                  key={item}
                  className="py-3 text-xs sm:text-sm text-[#c8c8c8]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-[#8e8e8e]">
            {portfolio.about.careerGoals}
          </p>
        </div>
      </div>
    </section>
  );
}
