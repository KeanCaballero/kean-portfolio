"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { createScope, createTimeline, stagger, svg } from "animejs";
import { ArrowDownRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { motionTokens } from "@/lib/motion-tokens";
import { MagneticButton } from "@/components/magnetic-button";
import { BorderBeam } from "@/components/magic-ui/border-beam";
import { useToast } from "@/components/toast-provider";

const OglHeroShader = dynamic(
  () => import("@/components/ogl-hero-shader").then((m) => m.OglHeroShader),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 72% 24%, rgba(255,255,255,0.06) 0%, rgba(16,16,16,0) 70%)",
        }}
      />
    ),
  }
);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const { identity } = portfolio;
  const lines = [identity.firstName, identity.lastName];

  // Anime.js v4 kinetic hero choreography with strict createScope cleanup
  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const scope = createScope({ root }).add(() => {
      const tl = createTimeline({
        defaults: { ease: "outQuint" },
      });

      tl.add(".hero-kinetic-line", {
        y: ["105%", "0%"],
        opacity: [0, 1],
        duration: 820,
        delay: stagger(110),
      })
        .add(
          ".hero-stagger",
          {
            y: [22, 0],
            opacity: [0, 1],
            duration: 680,
            delay: stagger(85),
          },
          "-=420"
        )
        .add(
          svg.createDrawable(".hero-accent-stroke"),
          {
            draw: ["0 0", "0 1"],
            duration: 780,
            ease: "inOutSine",
          },
          "-=360"
        );
    });

    return () => scope.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      showToast(`Copied ${identity.email}`);
    } catch {
      showToast(`Email: ${identity.email}`);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between px-5 sm:px-10 pt-24 sm:pt-28 pb-7 sm:pb-8 overflow-hidden"
    >
      <OglHeroShader />

      {/* Top breathing room below fixed header */}
      <div className="h-2 sm:h-4" />

      {/* Center Monumental Architectural Hero */}
      <div className="relative z-10 max-w-7xl w-full mx-auto my-auto py-6 sm:py-12 space-y-8 sm:space-y-14">
        {/* Monochrome availability micro-pill */}
        <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#161616]/80 border border-white/12 backdrop-blur-sm text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#a3a3a3]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-60 animate-ping motion-reduce:animate-none" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
          </span>
          <span>{identity.availability}</span>
        </div>

        <h1 className="font-display font-medium uppercase text-[#f3f3f3] tracking-[-0.045em] leading-[0.88] text-[clamp(2.55rem,11.2vw,10.2rem)] select-none">
          {lines.map((word) => (
            <span key={word} className="block overflow-hidden pb-1.5">
              <span className="hero-kinetic-line block will-change-transform">
                {word}
              </span>
            </span>
          ))}
        </h1>

        {/* Asymmetric Editorial Value Prop + Conversion Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-2">
          <div className="hero-stagger lg:col-span-7 space-y-3.5 max-w-2xl">
            <p className="text-lg sm:text-xl md:text-2xl leading-snug tracking-[-0.015em] text-[#e5e5e5]">
              I turn practical ideas into{" "}
              <span className="relative inline-block font-serif-accent text-[1.16em] text-[#ffffff] tracking-normal">
                shipped full-stack web apps
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 12"
                  fill="none"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full h-[10px]"
                  preserveAspectRatio="none"
                >
                  <path
                    className="hero-accent-stroke"
                    d="M2 8.5C60 2.5 160 2 238 7.5"
                    stroke="#ffffff"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              , guardrailed AI workflows, and ESP32 hardware prototypes.
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-[#8e8e8e]">
              {identity.degree} · Focused on clean user flows, real-world
              utility, and dependable execution from planning to deployment.
            </p>
          </div>

          <div className="hero-stagger lg:col-span-5 flex flex-col items-start lg:items-end gap-3.5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative inline-flex rounded-full p-[1.5px] overflow-hidden">
                <BorderBeam duration={8} />
                <div className="relative z-10">
                  <MagneticButton href="#contact" variant="primary">
                    <span>Work With Me</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </MagneticButton>
                </div>
              </div>
              <MagneticButton href="#work" variant="ghost">
                <span>View Projects</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="tactile-press inline-flex items-center gap-2 min-h-[44px] py-2 text-xs font-mono-tech text-[#8e8e8e] hover:text-[#f3f3f3] cursor-pointer"
            >
              <span className="relative w-3.5 h-3.5 flex items-center justify-center">
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="hero-check"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: motionTokens.duration.instant }}
                    >
                      <Check className="w-3.5 h-3.5 text-[#f3f3f3]" strokeWidth={2.25} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="hero-copy"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: motionTokens.duration.instant }}
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span>{copied ? "Copied to clipboard" : identity.email}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Credibility & Scroll Bar */}
      <div className="hero-stagger relative z-10 max-w-7xl w-full mx-auto pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono-tech tracking-[0.15em] uppercase text-[#7e7e7e]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>
            <strong className="text-[#f3f3f3] font-medium">03</strong> LIVE WEB APPS
          </span>
          <span>
            <strong className="text-[#f3f3f3] font-medium">01</strong> ESP32 PROTOTYPE
          </span>
          <span className="hidden md:inline">FULL-STACK · AI · EMBEDDED</span>
        </div>

        <a
          href="#work"
          className="editorial-link inline-flex items-center min-h-[40px] text-[#a3a3a3] hover:text-[#f3f3f3]"
        >
          SCROLL TO EXPLORE ↓
        </a>
      </div>
    </section>
  );
}
