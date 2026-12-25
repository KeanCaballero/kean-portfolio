# Monochrome Kinetic Developer Portfolio — Design Doc

**Date:** 2026-12-25  
**Workspace:** `c:\Users\keanc\OneDrive\Desktop\Poortfolio`  
**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · `motion/react`

---

## 1. Intent & Why

Build a memorable, recruiter-ready personal portfolio for a Creative Developer that demonstrates frontend craft and motion engineering directly through the site itself. Instead of decorative flashiness, every animation serves attention, state communication, or spatial continuity while staying 60fps and accessible.

## 2. Audience, Goals, Non-Goals & Anti-Goals

- **Primary Audience:** Hiring managers, engineering leads, and recruiters scanning for frontend/design-engineering skill.
- **Primary Actions:** Scan featured work in under 15 seconds → open a case study (`/projects/[slug]`) → copy email or view/download resume.
- **Goals:**
  - Monumental, high-contrast **monochrome dark studio** aesthetic inspired by the user's reference (deep charcoal `#121212`, alabaster `#F2F2F2`, muted silver `#8E8E8E`, hairline borders, zero neon/green accents).
  - Full adherence to `motion-foundations`, `motion-patterns`, and `motion-advanced` (`motion/react` only, centralized tokens/springs, SSR-safe initial states, strict `prefers-reduced-motion` and low-end device gating).
  - Single-source content file (`src/data/portfolio.ts`) with 4 realistic Creative Developer placeholder projects so the user can swap in personal copy and links in minutes.
- **Non-Goals:**
  - No CMS, database, authentication, or backend contact form API (use mailto + one-click copy-email with animated toast feedback).
  - No light/dark theme switcher (single locked monochrome dark theme for visual precision).
  - No heavy WebGL/Three.js scenes that hurt load speed or battery.
- **Anti-Goals (what would make this fail):**
  - Any neon/green or loud color accents.
  - Hydration warnings from `motion/react` `initial` mismatches.
  - Layout-property animations (`width`, `height`, `top`, `left`) or unpaused infinite animations in background tabs.
  - Sluggish or un-scannable navigation that hides projects or contact info behind gimmicks.

## 3. Approaches Considered

1. **Option A — Editorial Minimal (Warm Paper):** Light typographic layout with expandable rows. Strong readability, less kinetic impact.
2. **Option B — Dark Kinetic Studio (Selected, Monochrome Re-skin):** Obsidian/charcoal canvas, monumental uppercase grotesque hero, atmospheric blurred monochrome sculptural backdrop, vertical hairline scroll indicator, word-by-word masked reveals, magnetic CTAs, and dedicated case-study routes.
3. **Option C — Tactile Bento Playground:** Modular bento card grid with spring tiles. Great above-the-fold density, busier visual hierarchy.

**Why Option B (Monochrome):** Matches the user's reference image directly—timeless editorial restraint paired with studio-grade `motion/react` choreography.

## 4. Visual System (Reference-Aligned Monochrome)

- **Palette:**
  - Background: `#111111` (primary canvas), `#181818` (elevated card/surface), `#1F1F1F` (hover surface)
  - Foreground: `#F2F2F2` (display & primary copy), `#A0A0A0` (secondary copy), `#6E6E6E` (micro-labels / metadata)
  - Borders: `rgba(255, 255, 255, 0.10)` default, `rgba(255, 255, 255, 0.28)` active/hover
  - Accent: Pure white `#FFFFFF` (active indicators, scroll tip dot, primary CTA fill with `#111111` text)
- **Typography:**
  - Display & UI: Clean geometric grotesque (`Plus Jakarta Sans` or `Inter` / `Syne` via `next/font/google`, uppercase tight tracking `-0.04em` on monumental hero name)
  - Technical metadata: Monospace (`JetBrains Mono` via `next/font/google`) for indices (`01`, `2026`), stack tags, and coordinates
- **Signature Visual Elements:**
  - Minimal top header: left `/` mark + stacked micro-metadata (`CREATIVE DEVELOPER`, `PORTFOLIO 2026`), right underlined links (`WORK`, `ABOUT`, `RESUME`).
  - Hero: Monumental 2-line uppercase display name + compact uppercase editorial bio underneath + atmospheric softly blurred monochrome abstract form behind the text (subtle pointer/scroll parallax via `useMotionValue` + `useSpring`) + bottom-left `SCROLL DOWN` cue + bottom-right vertical hairline scroll rail with white tip dot (`useScroll` + `useTransform`).

## 5. Information Architecture & Routes

1. **`/` (Home):**
   - **Hero:** Monumental masked word-by-word name reveal, editorial bio, primary magnetic CTA (`Get in touch` / `View Work`), atmospheric monochrome backdrop, vertical scroll rail.
   - **Selected Work:** 4 featured projects in an editorial monochrome grid/index. Hovering reveals subtle elevation and index shift; clicking navigates to `/projects/[slug]`.
   - **Capabilities & Experience:** Concise two-column breakdown of core engineering/motion skills + timeline rows (scannable for recruiters).
   - **Contact Footer:** High-contrast "Let's work together" band with magnetic `Copy Email` button (triggers `AnimatePresence` toast), Resume link, and GitHub / LinkedIn / X links.
2. **`/projects/[slug]` (Case Study Detail):**
   - Smooth App Router page transition (`AnimatePresence mode="wait"`).
   - Project header (index, year, role, live/source links), impact metrics strip, Problem → Approach → Motion & Engineering Highlights → Outcome sections, and Next Project navigation.
3. **`/about` (About & Resume Summary):**
   - Expanded bio, design/engineering philosophy, experience timeline, and downloadable/printable Resume CTA.

## 6. Motion Architecture (`motion/react`)

Strictly following `motion-foundations`, `motion-patterns`, and `motion-advanced`:

- **`src/lib/motion-tokens.ts`:** Centralized `motionTokens` (`duration`, `easing`, `distance`, `scale`) and `springs` (`snappy`, `gentle`, `bouncy`, `instant`, `release`). Zero hardcoded durations or spring configs in components.
- **`src/lib/motion-config.ts`:** `motionConfig` with `isLowEnd()`, `prefersReduced()`, `shouldAnimate()`, guarded with `typeof window !== "undefined"` / `typeof navigator !== "undefined"`.
- **`src/hooks/use-reduced-motion.tsx`:** `useSafeMotion(fullY)` wrapping `useReducedMotion()` from `motion/react` (opacity-only ≤ 0.2s fallback when reduced motion is active).
- **SSR Safety:** Every mount-animated component uses a client mount guard (`mounted` state) so `initial` matches server-rendered `opacity: 1` with zero hydration warnings.
- **Patterns Used:**
  - `PageTransition` wrapper in layout (`AnimatePresence mode="wait"`)
  - Masked word-by-word hero reveal (`motion-advanced`)
  - Magnetic button (`useMotionValue` + `useSpring`)
  - Vertical hairline scroll progress rail (`useScroll` + `useTransform`)
  - Scroll reveals (`whileInView` with `viewport={{ once: true, margin: "-80px" }}`)
  - Staggered project list (`staggerChildren: 0.08`)
  - Toast notification (`AnimatePresence mode="sync"`) for email copy feedback

## 7. Builder Calls & Real Content (Kean Caballero)

- **Identity:** `KEAN CABALLERO` / `ASPIRING FULL-STACK DEVELOPER` / `BS INFORMATION TECHNOLOGY` — honest, grounded, builder-first copy sharpened for recruiters while preserving Kean's authentic voice.
- **Featured Projects (4 real projects in `src/data/portfolio.ts`):**
  1. **RecoverEase** — Post-Treatment Care Assistant with Guardrailed AI Chat Support (Academic Capstone Team Project)
  2. **Pickle** — Pickleball Community, Matchmaking & Tournament App (Solo Personal Project)
  3. **MindBuddy** — ESP32 AI Emotional Wellness Hardware Companion (Academic Team Project)
  4. **OJT Flow** — Digital Internship Attendance & DTR Tracker (Solo Personal Project)
- **Sections:** Hero (`KEAN` / `CABALLERO`), Selected Work (4 projects → `/projects/[slug]`), What I Do & Development Approach, About & Currently Improving (`/about` + home preview), Contact Footer (`Let's build something useful.` with GitHub, Email copy-to-clipboard toast, and Contact CTA).
- **Fonts:** `Inter` (display/body) + `JetBrains Mono` (metadata) via `next/font/google`.
- **Package Manager:** `npm` (Next.js App Router + TypeScript + Tailwind CSS + `motion/react`).
- **Verification:** `npx tsc --noEmit`, `npm run build`, and live browser verification via dev server.
