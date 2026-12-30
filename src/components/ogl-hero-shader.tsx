"use client";

import { useEffect, useRef, useState } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import { motionConfig } from "@/lib/motion-config";

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;

  varying vec2 vUv;

  // Compact 2D value noise + fbm for organic topographic studio ink/light
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * aspect;

    // Subtle pointer influence in aspect space
    vec2 m = (uMouse - 0.5) * aspect;
    float mDist = length(p - m);
    float pointerGlow = exp(-mDist * mDist * 3.2);

    // Slow organic domain warp
    float t = uTime * 0.14;
    vec2 scrollOffset = vec2(0.0, uScroll * 0.25);

    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t, -t * 0.6) + scrollOffset),
      fbm(p * 1.45 + vec2(-t * 0.7, t * 0.8) + vec2(5.2, 1.3))
    );

    float field = fbm(p * 1.7 + q * 1.35 + vec2(0.0, t * 0.25) - (p - m) * pointerGlow * 0.25);

    // Fine topographic contour lines carved into warm obsidian (WebGL1 & WebGL2 safe, no fwidth)
    float levels = field * 9.5;
    float contourDist = abs(fract(levels - 0.5) - 0.5);
    float line = 1.0 - smoothstep(0.015, 0.085, contourDist);

    // Soft editorial studio vignette & zenith wash
    float zenith = exp(-length((uv - vec2(0.72, 0.76)) * vec2(1.1, 1.35)) * 2.1);
    float radialMask = 1.0 - smoothstep(0.28, 1.05, length((uv - vec2(0.55, 0.52)) * vec2(1.05, 1.2)));

    // Palette: Warm Obsidian (#0e0d0c), Bone (#f2efe9), Amber Whisper (#d4a373)
    vec3 obsidian = vec3(0.055, 0.051, 0.047);
    vec3 warmStone = vec3(0.115, 0.106, 0.096);
    vec3 bone = vec3(0.949, 0.937, 0.914);
    vec3 amber = vec3(0.831, 0.639, 0.451);

    vec3 col = mix(obsidian, warmStone, smoothstep(0.22, 0.82, field) * 0.55 * radialMask);
    col += amber * zenith * 0.065;
    col += amber * pointerGlow * 0.055;

    // Subtle contour strokes modulated by warmth & pointer proximity
    vec3 lineCol = mix(bone * 0.14, amber * 0.34, pointerGlow * 0.85 + zenith * 0.35);
    col += lineCol * line * radialMask * 0.72;

    // Bottom seamless fade into canvas
    float bottomFade = smoothstep(0.0, 0.24, uv.y);
    col = mix(obsidian, col, bottomFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function OglHeroShader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || !motionConfig.shouldAnimate()) {
      setFallback(true);
      return;
    }

    let renderer: Renderer;
    let geometry: Triangle;
    let program: Program;
    let mesh: Mesh;

    try {
      renderer = new Renderer({
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });

      const { gl } = renderer;
      geometry = new Triangle(gl);
      program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        uniforms: {
          uTime: { value: 0 },
          uResolution: {
            value: [container.clientWidth || 1, container.clientHeight || 1],
          },
          uMouse: { value: [0.68, 0.62] },
          uScroll: { value: 0 },
        },
      });

      if (!program.attributeLocations) {
        throw new Error("WebGL shader failed to compile");
      }

      mesh = new Mesh(gl, { geometry, program });
    } catch {
      setFallback(true);
      return;
    }

    const { gl } = renderer;
    const uniforms = program.uniforms;
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const mouseTarget = { x: 0.68, y: 0.62 };
    const mouseCurrent = { x: 0.68, y: 0.62 };

    let rafId = 0;
    let lastTime = performance.now();
    let isVisible = true;
    let isHidden = document.visibilityState === "hidden";

    const resize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h);
      uniforms.uResolution.value = [w, h];
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouseTarget.x = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      mouseTarget.y = 1 - Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    };

    const onScroll = () => {
      uniforms.uScroll.value = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 2);
    };

    const onVisibility = () => {
      isHidden = document.visibilityState === "hidden";
      if (!isHidden) {
        lastTime = performance.now();
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible || isHidden) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      uniforms.uTime.value += dt;
      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * Math.min(dt * 4.5, 1);
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * Math.min(dt * 4.5, 1);
      uniforms.uMouse.value = [mouseCurrent.x, mouseCurrent.y];

      renderer.render({ scene: mesh });
    };

    resize();
    onScroll();
    renderer.render({ scene: mesh });

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onContextLost);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      geometry.remove();
      program.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Static warm studio fallback when reduced motion or WebGL unavailable */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          fallback ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 72% 24%, rgba(212,163,115,0.11) 0%, rgba(14,13,12,0) 70%), radial-gradient(ellipse 50% 45% at 24% 72%, rgba(242,239,233,0.04) 0%, rgba(14,13,12,0) 70%)",
        }}
      />
    </div>
  );
}
