"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { useSafeMotion } from "@/hooks/use-reduced-motion";

export function CapabilitiesSection() {
  const { reduce } = useSafeMotion();

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-10 py-24 sm:py-32 border-t border-white/10 space-y-24">
      {/* What I Do */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.lg }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: reduce ? motionTokens.duration.fast : motionTokens.duration.slow,
            ease: motionTokens.easing.smooth,
          }}
          className="lg:col-span-4 space-y-5"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#f3f3f3]">
            From full-stack apps to ESP32 prototypes.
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
        </motion.div>

        <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
          {portfolio.capabilities.map((cap, idx) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.md }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={
                reduce
                  ? { duration: motionTokens.duration.fast }
                  : {
                      ...springs.gentle,
                      delay: idx * motionTokens.stagger.tight,
                    }
              }
              className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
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
            </motion.div>
          ))}
        </div>
      </div>

      {/* How I Work + Currently Sharpening (Clean un-nested architectural columns) */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.lg }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          duration: reduce ? motionTokens.duration.fast : motionTokens.duration.slow,
          ease: motionTokens.easing.smooth,
        }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 border-t border-white/10"
      >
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
      </motion.div>
    </section>
  );
}
