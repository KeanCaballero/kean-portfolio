"use client";

import { useEffect, useRef } from "react";
import { motionConfig } from "@/lib/motion-config";
import { useMounted, useSafeMotion } from "@/hooks/use-reduced-motion";

export function KineticHeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mounted = useMounted();
  const { reduce } = useSafeMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !mounted) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const animateInteractive =
      !reduce &&
      motionConfig.shouldAnimate() &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let hidden = false;

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    const SPACING = 36;
    const INFLUENCE = 190;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawStatic();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer interpolation
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;

      // Subtle architectural light pool tracking pointer
      if (pointer.active && animateInteractive) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          INFLUENCE * 1.45
        );
        glow.addColorStop(0, "rgba(255, 255, 255, 0.055)");
        glow.addColorStop(0.5, "rgba(255, 255, 255, 0.018)");
        glow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * SPACING;
          const by = offsetY + r * SPACING;

          let px = bx;
          let py = by;
          let alpha = 0.11;
          let radius = 0.9;

          if (pointer.active && animateInteractive) {
            const dx = bx - pointer.x;
            const dy = by - pointer.y;
            const dist = Math.hypot(dx, dy);

            if (dist < INFLUENCE && dist > 0.001) {
              const norm = 1 - dist / INFLUENCE;
              const eased = norm * norm;
              // Gentle outward magnetic ripple
              px = bx + (dx / dist) * eased * 9;
              py = by + (dy / dist) * eased * 9;
              alpha = 0.11 + eased * 0.52;
              radius = 0.9 + eased * 1.05;
            }
          }

          ctx.fillStyle = `rgba(243, 243, 243, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawStatic = () => {
      pointer.active = false;
      drawFrame();
    };

    const loop = () => {
      if (!hidden) {
        drawFrame();
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => {
      hidden = document.visibilityState === "hidden";
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    if (animateInteractive) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);
      document.addEventListener("visibilitychange", onVisibility);
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mounted, reduce]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Interactive monochrome dot-matrix engineering field */}
      <canvas
        ref={canvasRef}
        className="w-full h-full opacity-90 [mask-image:radial-gradient(ellipse_85%_80%_at_58%_45%,black_38%,transparent_100%)]"
      />
      {/* Subtle architectural zenith key-light gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 72% 28%, rgba(255,255,255,0.045) 0%, rgba(16,16,16,0) 70%)",
        }}
      />
    </div>
  );
}
