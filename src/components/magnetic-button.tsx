"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { motionConfig } from "@/lib/motion-config";
import { useMounted, useSafeMotion } from "@/hooks/use-reduced-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
  external?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  external = false,
}: MagneticButtonProps) {
  const mounted = useMounted();
  const { reduce } = useSafeMotion();
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, springs.snappy);
  const y = useSpring(rawY, springs.snappy);

  const finePointer =
    mounted &&
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const canMagnet =
    mounted && !reduce && finePointer && motionConfig.shouldAnimate();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    rawX.set(dx);
    rawY.set(dy);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseStyles =
    variant === "primary"
      ? "bg-[#f2efe9] text-[#0e0d0c] hover:bg-[#e7e1d7]"
      : "bg-transparent text-[#f2efe9] border border-[#f2efe9]/20 hover:border-[#d4a373]/60 hover:bg-[#f2efe9]/[0.04]";

  const sharedClasses = `tactile-press inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full text-xs font-medium tracking-[0.12em] uppercase cursor-pointer ${baseStyles} ${className}`;

  const content = href ? (
    external ? (
      <a href={href} target="_blank" rel="noreferrer" className={sharedClasses}>
        {children}
      </a>
    ) : (
      <Link href={href} className={sharedClasses}>
        {children}
      </Link>
    )
  ) : (
    <button type="button" onClick={onClick} className={sharedClasses}>
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={canMagnet ? { x, y } : undefined}
      whileHover={canMagnet ? { scale: motionTokens.scale.pop } : undefined}
      whileTap={!reduce ? { scale: motionTokens.scale.press } : undefined}
      transition={springs.snappy}
      className="inline-block"
    >
      {content}
    </motion.div>
  );
}
