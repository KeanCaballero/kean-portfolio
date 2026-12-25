"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { motionTokens } from "@/lib/motion-tokens";
import { useMounted, useSafeMotion } from "@/hooks/use-reduced-motion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const mounted = useMounted();
  const { reduce } = useSafeMotion();

  const shift = reduce ? 0 : motionTokens.distance.sm;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={mounted ? { opacity: 0, y: shift } : { opacity: 1, y: 0 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            duration: reduce ? motionTokens.duration.fast : motionTokens.duration.normal,
            ease: motionTokens.easing.smooth,
          },
        }}
        exit={{
          opacity: 0,
          y: -shift,
          transition: {
            duration: reduce ? motionTokens.duration.instant : motionTokens.duration.exit,
            ease: motionTokens.easing.sharp,
          },
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
