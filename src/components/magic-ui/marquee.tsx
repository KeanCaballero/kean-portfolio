"use client";

interface MarqueeProps {
  items: readonly string[];
  duration?: number;
  className?: string;
}

/**
 * Calm Magic UI editorial marquee strip in pure monochrome.
 * Pauses on hover and renders statically when prefers-reduced-motion is active.
 */
export function Marquee({ items, duration = 34, className = "" }: MarqueeProps) {
  const track = (duplicate: boolean) => (
    <div
      aria-hidden={duplicate}
      style={
        {
          "--marquee-duration": `${duration}s`,
          "--marquee-gap": "2rem",
        } as React.CSSProperties
      }
      className="animate-magic-marquee flex shrink-0 items-center gap-8 pr-8"
    >
      {items.map((item) => (
        <div
          key={`${duplicate ? "b" : "a"}-${item}`}
          className="flex items-center gap-8 shrink-0"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#a3a3a3]">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="w-1 h-1 rounded-full bg-white/45 shrink-0"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={`group relative flex overflow-hidden py-4 border-y border-white/[0.08] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}
