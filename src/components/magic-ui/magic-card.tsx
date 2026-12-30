"use client";

import { useRef } from "react";

interface MagicCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Restrained Magic UI spotlight card aligned with pure monochrome studio tokens.
 * Uses direct CSS custom property mutation on pointermove (zero React re-renders).
 */
export function MagicCard({ children, className = "" }: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group/magic relative overflow-hidden rounded-[22px] bg-[#151515] border border-white/10 hover:border-white/28 transition-colors duration-300 ${className}`}
    >
      {/* Pointer-tracking pure monochrome spotlight sheen (desktop fine pointer only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover/magic:opacity-100 transition-opacity duration-300 hidden md:block"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), rgba(255, 255, 255, 0.09), transparent 65%)",
        }}
      />
      <div className="relative z-10 flex flex-col h-full">{children}</div>
    </div>
  );
}
