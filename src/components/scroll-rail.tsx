"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { springs } from "@/lib/motion-tokens";
import { useMounted, useSafeMotion } from "@/hooks/use-reduced-motion";

export function ScrollRail() {
  const mounted = useMounted();
  const { reduce } = useSafeMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, springs.snappy);
  const dotY = useTransform(smoothProgress, [0, 1], [0, 128]);

  return (
    <div
      aria-hidden="true"
      className="fixed right-6 sm:right-10 bottom-8 z-30 hidden sm:flex flex-col items-center pointer-events-none"
    >
      <div className="relative w-px h-36 bg-white/25">
        <motion.div
          className="absolute -left-[2.5px] top-0 w-1.5 h-1.5 rounded-full bg-[#ffffff]"
          style={mounted && !reduce ? { y: dotY } : { y: 128 }}
        />
      </div>
    </div>
  );
}
