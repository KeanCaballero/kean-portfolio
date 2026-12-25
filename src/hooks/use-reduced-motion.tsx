"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { motionTokens } from "@/lib/motion-tokens";

export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

export function useSafeMotion(fullY: number = motionTokens.distance.md) {
  const reduce = useReducedMotion();
  return {
    reduce: Boolean(reduce),
    initial: { opacity: 0, y: reduce ? 0 : fullY },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -fullY },
    fallbackTransition: {
      duration: reduce ? motionTokens.duration.fast : motionTokens.duration.normal,
      ease: motionTokens.easing.smooth,
    },
  };
}
