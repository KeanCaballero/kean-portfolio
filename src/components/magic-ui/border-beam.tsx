"use client";

interface BorderBeamProps {
  className?: string;
  duration?: number;
}

/**
 * Restrained Magic UI BorderBeam accent for primary focal elements.
 * Sits behind a solid z-10 inner element inside an overflow-hidden p-[1.5px] wrapper
 * so the warm beam traces strictly along the outer edge with zero interior bleed.
 */
export function BorderBeam({ className = "", duration = 7 }: BorderBeamProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden ${className}`}
    >
      <span
        style={
          {
            "--beam-duration": `${duration}s`,
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 265deg, rgba(212,163,115,0.9) 318deg, rgba(242,239,233,0.95) 345deg, transparent 360deg)",
          } as React.CSSProperties
        }
        className="animate-magic-beam absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260%] aspect-square"
      />
    </span>
  );
}
