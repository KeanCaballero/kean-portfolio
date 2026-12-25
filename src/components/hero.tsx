"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { useMounted, useSafeMotion } from "@/hooks/use-reduced-motion";
import { KineticHeroField } from "@/components/kinetic-hero-field";
import { MagneticButton } from "@/components/magnetic-button";
import { useToast } from "@/components/toast-provider";

export function Hero() {
  const mounted = useMounted();
  const { reduce } = useSafeMotion();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const { identity } = portfolio;
  const lines = [identity.firstName, identity.lastName];
  const animateMotion = mounted && !reduce;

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
    <section className="relative min-h-[100svh] flex flex-col justify-between px-5 sm:px-10 pt-24 sm:pt-28 pb-7 sm:pb-8 overflow-hidden">
      <KineticHeroField />

      {/* Top breathing room below fixed header */}
      <div className="h-2 sm:h-4" />

      {/* Center Monumental Architectural Hero */}
      <div className="relative z-10 max-w-7xl w-full mx-auto my-auto py-6 sm:py-12 space-y-8 sm:space-y-14">
        <h1 className="font-display font-medium uppercase text-[#f3f3f3] tracking-[-0.045em] leading-[0.88] text-[clamp(2.55rem,11.2vw,10.2rem)] select-none">
          {lines.map((word, idx) => (
            <span key={word} className="block overflow-hidden pb-1.5">
              <motion.span
                className="block"
                initial={
                  animateMotion
                    ? {
                        opacity: 0,
                        y: motionTokens.distance.xl,
                        filter: "blur(5px)",
                      }
                    : { opacity: 1, y: 0, filter: "blur(0px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={
                  reduce
                    ? { duration: motionTokens.duration.fast }
                    : {
                        ...springs.gentle,
                        delay: idx * motionTokens.stagger.relaxed,
                      }
                }
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Asymmetric Editorial Value Prop + Conversion Actions */}
        <motion.div
          initial={
            animateMotion
              ? { opacity: 0, y: motionTokens.distance.md }
              : { opacity: 1, y: 0 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? motionTokens.duration.fast : motionTokens.duration.slow,
            ease: motionTokens.easing.smooth,
            delay: reduce ? 0 : motionTokens.duration.fast,
          }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-2"
        >
          <div className="lg:col-span-7 space-y-3 max-w-2xl">
            <p className="text-lg sm:text-xl md:text-2xl leading-snug tracking-[-0.015em] text-[#e5e5e5]">
              I turn practical ideas into shipped full-stack web apps,
              guardrailed AI workflows, and ESP32 hardware prototypes.
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-[#8e8e8e]">
              {identity.degree} · Focused on clean user flows, real-world
              utility, and dependable execution from planning to deployment.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3.5">
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton href="#contact" variant="primary">
                <span>Work With Me</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticButton>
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
        </motion.div>
      </div>

      {/* Bottom Credibility & Scroll Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono-tech tracking-[0.15em] uppercase text-[#7e7e7e]">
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
