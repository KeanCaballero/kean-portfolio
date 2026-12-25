# Monochrome Kinetic Portfolio Implementation Plan

**Goal:** Build Kean Caballero's monochrome dark kinetic developer portfolio in Next.js (App Router) + Tailwind CSS + `motion/react`.

**Architecture:** Next.js App Router application with a strict `motion-foundations` layer (`motionTokens`, `springs`, `motionConfig`, `useSafeMotion`), centralized typed portfolio data (`src/data/portfolio.ts`), modular kinetic UI components (`Header`, `Hero`, `AtmosphericBackdrop`, `ScrollRail`, `MagneticButton`, `ProjectIndex`, `CapabilitiesSection`, `ContactFooter`, `ToastProvider`, `PageTransition`), and 3 routes (`/`, `/projects/[slug]`, `/about`).

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, `motion` (`motion/react`), `lucide-react`.

**Spec:** `docs/superpowers/specs/2026-12-25-monochrome-kinetic-portfolio-design.md`

## Global Constraints
- Pure monochrome palette (`#111111`, `#181818`, `#F2F2F2`, `#A0A0A0`, `#6E6E6E`, `#FFFFFF`) — zero green or neon accents.
- `motion/react` only (never `framer-motion`).
- All durations/easings from `motionTokens`; all springs from `springs`.
- `"use client"` on every file importing `motion/react`; SSR mount guards on mount-animated elements; `prefers-reduced-motion` and low-end device gating enforced.
- Never animate layout properties (`width`, `height`, `top`, `left`, `margin`, `padding`).

## Tasks
1. **Scaffold Next.js + Tailwind v4 + `motion` + `lucide-react`** (`package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `src/app/globals.css`).
2. **Implement Motion Foundations** (`src/lib/motion-tokens.ts`, `src/lib/motion-config.ts`, `src/hooks/use-reduced-motion.tsx`).
3. **Author Typed Portfolio Data** (`src/data/portfolio.ts`) with Kean Caballero's improved, grounded copy and 4 real projects (`RecoverEase`, `Pickle`, `MindBuddy`, `OJT Flow`).
4. **Build Core UI & Motion Components** (`Header`, `PageTransition`, `ToastProvider`, `MagneticButton`, `AtmosphericBackdrop`, `ScrollRail`, `Hero`, `ProjectIndex`, `CapabilitiesSection`, `ContactFooter`).
5. **Build Pages** (`src/app/layout.tsx`, `src/app/page.tsx`, `src/app/projects/[slug]/page.tsx`, `src/app/about/page.tsx`).
6. **Verify** (`npx tsc --noEmit`, `npm run build`, and live browser check on localhost).
