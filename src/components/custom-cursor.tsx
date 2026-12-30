"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useSpring } from "motion/react";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { motionConfig } from "@/lib/motion-config";
import { useMounted, useSafeMotion } from "@/hooks/use-reduced-motion";

export function CustomCursor() {
  const pathname = usePathname();
  const mounted = useMounted();
  const { reduce } = useSafeMotion();
  const [enabled, setEnabled] = useState(false);
  const [isView, setIsView] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, springs.cursor);
  const smoothY = useSpring(y, springs.cursor);

  // Reset immediately on route change so the VIEW pill never lingers
  useEffect(() => {
    setIsView(false);
  }, [pathname]);

  useEffect(() => {
    if (!mounted || reduce || !motionConfig.shouldAnimate()) return;
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);

    const checkView = (target: Element | null) =>
      Boolean(target && target.closest("[data-cursor='view']"));

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setIsView(checkView(e.target as Element | null));
    };

    const handleScroll = () => {
      const el = document.elementFromPoint(x.get(), y.get());
      setIsView(checkView(el));
    };

    const handleLeave = () => setIsView(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mounted, reduce, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[55] pointer-events-none hidden md:flex items-center justify-center -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{ x: smoothX, y: smoothY }}
      animate={{
        opacity: isView ? 1 : 0,
        scale: isView ? 1 : 0.65,
      }}
      transition={{
        duration: motionTokens.duration.fast,
        ease: motionTokens.easing.sharp,
      }}
    >
      <div className="w-16 h-16 rounded-full bg-[#d4a373] text-[#0e0d0c] shadow-xl flex items-center justify-center">
        <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase">
          VIEW
        </span>
      </div>
    </motion.div>
  );
}
