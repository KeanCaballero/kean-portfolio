"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSafeMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const { reduce } = useSafeMotion();

  useGSAP(
    () => {
      if (reduce || !dotRef.current) return;

      gsap.to(dotRef.current, {
        y: 128,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
        },
      });
    },
    { scope: railRef, dependencies: [reduce], revertOnUpdate: true }
  );

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      className="fixed right-6 sm:right-10 bottom-8 z-30 hidden sm:flex flex-col items-center pointer-events-none"
    >
      <div className="relative w-px h-36 bg-[#f2efe9]/20">
        <div
          ref={dotRef}
          className="absolute -left-[2.5px] top-0 w-1.5 h-1.5 rounded-full bg-[#d4a373] will-change-transform"
        />
      </div>
    </div>
  );
}
