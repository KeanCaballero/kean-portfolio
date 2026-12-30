"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/data/portfolio";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { motionConfig } from "@/lib/motion-config";
import { useMounted, useSafeMotion } from "@/hooks/use-reduced-motion";

interface ProjectVisualProps {
  project: Project;
  expanded?: boolean;
  vivid?: boolean;
}

type MindBuddyMode = "idle" | "breathe" | "checkin";

const MINDBUDDY_MODES: { key: MindBuddyMode; label: string; status: string }[] = [
  { key: "idle", label: "IDLE", status: "ATTENTIVE" },
  { key: "breathe", label: "BREATHE", status: "4-4-4 RHYTHM" },
  { key: "checkin", label: "AI CHAT", status: "LISTENING" },
];

const EQ_BARS = [0.42, 0.92, 0.65, 1.0, 0.55, 0.84, 0.38];

function MindBuddyInteractiveArt({ expanded = false }: { expanded?: boolean }) {
  const mounted = useMounted();
  const { reduce } = useSafeMotion();
  const [mode, setMode] = useState<MindBuddyMode>("idle");
  const [paused, setPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [glanceX, setGlanceX] = useState(0);
  const [blinking, setBlinking] = useState(false);
  const [breathPhase, setBreathPhase] = useState<"INHALE" | "HOLD" | "EXHALE">("INHALE");

  const canAnimate = mounted && !reduce && !tabHidden && motionConfig.shouldAnimate();

  // Pause loops cleanly when document tab is hidden (motion-advanced Rule 2)
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Auto-cycle modes gently unless the user manually interacts
  useEffect(() => {
    if (!canAnimate || paused) return;
    const order: MindBuddyMode[] = ["idle", "breathe", "checkin"];
    const timer = setInterval(() => {
      setMode((curr) => order[(order.indexOf(curr) + 1) % order.length]);
    }, 4600);
    return () => clearInterval(timer);
  }, [canAnimate, paused]);

  // Natural eye glance & blink sequence in IDLE mode
  useEffect(() => {
    if (!canAnimate || mode !== "idle") {
      setGlanceX(0);
      setBlinking(false);
      return;
    }

    const glanceSeq = [-5, 0, 5, 0];
    let step = 0;

    const glanceTimer = setInterval(() => {
      step = (step + 1) % glanceSeq.length;
      setGlanceX(glanceSeq[step]);
    }, 1500);

    const blinkTimer = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 160);
    }, 2900);

    return () => {
      clearInterval(glanceTimer);
      clearInterval(blinkTimer);
    };
  }, [canAnimate, mode]);

  // Breathing phase label sync in BREATHE mode
  useEffect(() => {
    if (!canAnimate || mode !== "breathe") {
      setBreathPhase("INHALE");
      return;
    }
    const phases: ("INHALE" | "HOLD" | "EXHALE")[] = ["INHALE", "HOLD", "EXHALE"];
    let idx = 0;
    const timer = setInterval(() => {
      idx = (idx + 1) % phases.length;
      setBreathPhase(phases[idx]);
    }, 1600);
    return () => clearInterval(timer);
  }, [canAnimate, mode]);

  const activeMeta = MINDBUDDY_MODES.find((m) => m.key === mode) ?? MINDBUDDY_MODES[0];

  const handleModeSelect = (
    e: React.MouseEvent<HTMLButtonElement>,
    next: MindBuddyMode
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setPaused(true);
    setMode(next);
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 select-none overflow-hidden">
      {/* Subtle monochrome PCB trace grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* ESP32 Companion Physical Device */}
      <div className="relative z-10 flex flex-col items-center gap-3.5 w-full max-w-[300px]">
        <div
          className={`relative w-full ${
            expanded ? "max-w-[300px]" : "max-w-[258px]"
          } rounded-[26px] bg-gradient-to-b from-[#1e1e1e] to-[#121212] border border-white/20 p-3.5 shadow-[0_24px_50px_rgba(0,0,0,0.65)]`}
        >
          {/* Side tactile hardware button */}
          <div
            aria-hidden="true"
            className="absolute -right-[4px] top-12 w-[4px] h-8 rounded-r-full bg-white/30"
          />

          {/* Top subtle status LED + speaker micro-vents */}
          <div className="flex items-center justify-between px-1.5 pb-2.5">
            <div className="flex items-center gap-1.5">
              <motion.span
                animate={
                  canAnimate
                    ? { opacity: [0.35, 1, 0.35] }
                    : { opacity: 0.75 }
                }
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: motionTokens.easing.smooth,
                }}
                className="w-1.5 h-1.5 rounded-full bg-[#d4a373]"
              />
              <span className="font-mono-tech text-[9px] tracking-[0.18em] text-[#8a8a8a]">
                ESP32-S3
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="w-1 h-1 rounded-full bg-white/20" />
            </div>
          </div>

          {/* Recessed OLED Glass Bezel */}
          <div
            className={`relative rounded-[16px] bg-[#060606] border border-white/15 ${
              expanded ? "h-[168px]" : "h-[132px]"
            } flex flex-col items-center justify-center overflow-hidden shadow-inner`}
          >
            {/* CRT/OLED micro-scanlines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(255,255,255,0.06) 3px)",
              }}
            />

            {/* Subtle glass diagonal reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/[0.04] blur-xl"
            />

            <AnimatePresence mode="wait">
              {mode === "idle" && (
                <motion.div
                  key="oled-idle"
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
                  transition={{ duration: motionTokens.duration.fast }}
                  className="relative z-10 flex flex-col items-center gap-4"
                >
                  {/* Expressive Glancing & Blinking OLED Eyes */}
                  <motion.div
                    animate={{ x: canAnimate ? glanceX : 0 }}
                    transition={springs.snappy}
                    className="flex items-center gap-7"
                  >
                    {[0, 1].map((eye) => (
                      <motion.div
                        key={eye}
                        animate={{
                          scaleY: blinking ? 0.12 : 1,
                          scaleX: blinking ? 1.12 : 1,
                        }}
                        transition={springs.instant}
                        className="w-6 h-8 rounded-[10px] bg-[#f3f3f3] shadow-[0_0_16px_rgba(255,255,255,0.38)]"
                      />
                    ))}
                  </motion.div>

                  {/* Friendly minimalist OLED smile */}
                  <svg width="34" height="12" viewBox="0 0 34 12" fill="none">
                    <path
                      d="M4 3 C10 10, 24 10, 30 3"
                      stroke="#E5E5E5"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.div>
              )}

              {mode === "breathe" && (
                <motion.div
                  key="oled-breathe"
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
                  transition={{ duration: motionTokens.duration.fast }}
                  className="relative z-10 flex flex-col items-center justify-center gap-3"
                >
                  {/* Concentric Breathing Aura Rings */}
                  <motion.div
                    aria-hidden="true"
                    animate={
                      canAnimate
                        ? {
                            scale: [0.78, 1.24, 1.24, 0.78],
                            opacity: [0.14, 0.34, 0.34, 0.14],
                          }
                        : { scale: 1, opacity: 0.2 }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 4.8,
                      ease: motionTokens.easing.smooth,
                    }}
                    className="absolute w-24 h-24 rounded-full border border-white/50"
                  />
                  <motion.div
                    aria-hidden="true"
                    animate={
                      canAnimate
                        ? {
                            scale: [0.62, 1.02, 1.02, 0.62],
                            opacity: [0.22, 0.48, 0.48, 0.22],
                          }
                        : { scale: 0.85, opacity: 0.3 }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 4.8,
                      ease: motionTokens.easing.smooth,
                    }}
                    className="absolute w-16 h-16 rounded-full bg-white/[0.06] border border-white/35"
                  />

                  {/* Peaceful Closed Crescent Eyes */}
                  <div className="relative z-10 flex items-center gap-6">
                    <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
                      <path
                        d="M3 10 Q13 1, 23 10"
                        stroke="#F3F3F3"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>
                    <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
                      <path
                        d="M3 10 Q13 1, 23 10"
                        stroke="#F3F3F3"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <span className="relative z-10 font-mono-tech text-[9px] tracking-[0.24em] text-[#d4d4d4]">
                    {breathPhase}
                  </span>
                </motion.div>
              )}

              {mode === "checkin" && (
                <motion.div
                  key="oled-checkin"
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
                  transition={{ duration: motionTokens.duration.fast }}
                  className="relative z-10 flex flex-col items-center gap-3.5"
                >
                  {/* Attentive OLED eyes */}
                  <div className="flex items-center gap-7">
                    <div className="w-5 h-5 rounded-full bg-[#f3f3f3] shadow-[0_0_12px_rgba(255,255,255,0.4)]" />
                    <div className="w-5 h-5 rounded-full bg-[#f3f3f3] shadow-[0_0_12px_rgba(255,255,255,0.4)]" />
                  </div>

                  {/* Live Voice / AI Waveform Bars */}
                  <div className="flex items-center gap-1.5 h-6">
                    {EQ_BARS.map((peak, i) => (
                      <motion.span
                        key={i}
                        animate={
                          canAnimate
                            ? {
                                scaleY: [0.28, peak, 0.35, peak * 0.78, 0.28],
                              }
                            : { scaleY: peak * 0.6 }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 1.15 + i * 0.08,
                          ease: motionTokens.easing.smooth,
                        }}
                        className="w-1 h-5 rounded-full bg-[#f3f3f3] origin-center"
                      />
                    ))}
                  </div>

                  <span className="font-mono-tech text-[8px] tracking-[0.2em] uppercase text-[#a3a3a3]">
                    &ldquo;HOW ARE YOU FEELING?&rdquo;
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Device Status Readout */}
          <div className="flex items-center justify-between gap-2 pt-2.5 px-1 text-[9px] font-mono-tech tracking-[0.12em] uppercase text-[#888888] whitespace-nowrap">
            <span>OLED 128×64</span>
            <span className="text-[#e5e5e5]">{activeMeta.status}</span>
          </div>
        </div>

        {/* Interactive Firmware Mode Switcher */}
        <div
          role="group"
          aria-label="MindBuddy display animation mode"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#121212]/90 border border-white/15 backdrop-blur-sm"
        >
          {MINDBUDDY_MODES.map((m) => {
            const active = mode === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={(e) => handleModeSelect(e, m.key)}
                className={`relative tactile-press min-h-[34px] px-3 py-1.5 rounded-full font-mono-tech text-[10px] tracking-[0.12em] uppercase cursor-pointer ${
                  active ? "text-[#101010]" : "text-[#9a9a9a] hover:text-[#f3f3f3]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`mindbuddy-mode-${expanded ? "detail" : "card"}`}
                    transition={
                      reduce ? { duration: motionTokens.duration.fast } : springs.snappy
                    }
                    className="absolute inset-0 rounded-full bg-[#f2efe9]"
                  />
                )}
                <span className="relative z-10">{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function LiveAppScreenshot({
  project,
  expanded = false,
  vivid = false,
}: {
  project: Project;
  expanded?: boolean;
  vivid?: boolean;
}) {
  if (!project.image) return null;

  return (
    <div className="relative w-full h-full flex flex-col">
      {/* Minimal monochrome browser chrome strip */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#141414] border-b border-white/[0.08] shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
        </div>
        {project.liveDomain && (
          <span className="font-mono-tech text-[10px] tracking-[0.08em] text-[#8e8e8e] truncate max-w-[75%]">
            {project.liveDomain}
          </span>
        )}
        <span className="font-mono-tech text-[9px] tracking-[0.14em] uppercase text-[#d4a373]">
          LIVE
        </span>
      </div>

      {/* Real app screenshot — unoptimized + eager so local screenshots never break or stall inside animated transitions */}
      <div className="relative flex-1 w-full overflow-hidden bg-[#0c0c0c]">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.subtitle} live web application screenshot`}
          fill
          unoptimized
          priority
          sizes={
            expanded
              ? "(max-width: 768px) 100vw, 960px"
              : "(max-width: 768px) 100vw, 560px"
          }
          className={`card-hover-media object-cover object-top transition-[transform,filter] duration-500 ease-out ${
            expanded || vivid
              ? "grayscale-0 brightness-100"
              : "md:grayscale-[22%] md:brightness-[0.95] md:group-hover:grayscale-0 md:group-hover:brightness-100"
          }`}
        />
        {/* 1px neutral inset outline (make-interfaces-feel-better) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
        />
      </div>
    </div>
  );
}

export function ProjectVisual({
  project,
  expanded = false,
  vivid = false,
}: ProjectVisualProps) {
  const heightClass = expanded
    ? project.image
      ? "aspect-[16/10] max-h-[540px]"
      : "h-[330px] sm:h-[380px]"
    : project.image
      ? "aspect-[16/10] sm:aspect-auto sm:h-[285px]"
      : "h-[280px] sm:h-[285px]";

  return (
    <div
      className={`relative w-full ${heightClass} rounded-[14px] bg-[#0d0d0d] border border-white/[0.1] overflow-hidden`}
    >
      {project.image ? (
        <LiveAppScreenshot project={project} expanded={expanded} vivid={vivid} />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.08), transparent 65%)",
            }}
          />
          <MindBuddyInteractiveArt expanded={expanded} />
        </>
      )}
    </div>
  );
}
