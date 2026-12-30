# Humanized Web-Stack Portfolio Redesign — Design Doc

**Date:** 2026-12-30  
**Branch:** `redesign/humanized-web-stack`  
**Backup Branch:** `backup/pre-redesign-2026-12-30` (at `f28b78d`, `main` untouched)  
**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · `ogl` · `lenis` · `gsap` (`@gsap/react`, `ScrollTrigger`) · `animejs` v4 · Magic UI accents · `motion/react` (UI state/route transitions only)

---

## 1. Intent & Why

Evolve Kean Caballero's portfolio from a cold, symmetrical monochrome template into a warm, human-feeling editorial studio experience powered by his global web stack (`ui-ux-pro-max`, `threejs-r3f-ogl`, `lenis-smooth-scroll`, `gsap`, `animejs-kinetic`, `magic-ui`, `blader/humanizer`, and `browser-qa`).

Every library has one strict, non-overlapping job so performance stays 60fps and two animation engines never fight over the same DOM nodes.

## 2. Approaches Considered

1. **Full Three.js / R3F 3D Scene + Total Theme Overhaul:** High visual novelty, heavier bundle (~500KB+ gzipped), slower LCP, higher risk of looking like a generic 3D demo.
2. **Warm Editorial Studio + OGL Shader + Non-Overlapping Web Stack (Selected):** Keeps the strong architectural foundation, warms the palette (`#0E0D0C` obsidian, `#F2EFE9` bone, `#D4A373` amber whisper), introduces `Instrument Serif` italic editorial accents alongside `Plus Jakarta Sans` + `JetBrains Mono`, replaces the 2D dot canvas with a lightweight OGL GLSL organic contour/ink-light shader, syncs Lenis with GSAP ScrollTrigger, uses Anime.js v4 for hero kinetic typography & SVG draw-in, adds restrained Magic UI accents (`MagicCard`, `BorderBeam`, `Marquee`), and runs all copy through `blader/humanizer` v5.0.2.
3. **Copy-Only Humanization:** Fixes tone but leaves the cold monochrome template feel and doesn't exercise the requested global web stack.

## 3. Visual System (`ui-ux-pro-max`)

- **Palette (Warm Obsidian + Bone + Amber Whisper):**
  - Canvas: `#0E0D0C`
  - Surface: `#151412` / Elevated: `#1C1A17`
  - Foreground Primary: `#F2EFE9` (warm bone)
  - Foreground Secondary: `#A8A298` (warm stone)
  - Foreground Muted: `#756F66`
  - Accent Whisper: `#D4A373` (restrained sand/amber — live indicators, active highlights, subtle hover beam)
  - Borders: `rgba(242, 239, 233, 0.09)` subtle, `rgba(242, 239, 233, 0.18)` medium, `rgba(212, 163, 115, 0.35)` warm active
- **Typography:**
  - UI & Display Sans: `Plus Jakarta Sans` (`--font-display`, `--font-sans`)
  - Editorial Italic Accent: `Instrument Serif` (`--font-serif`, italic for human-emphasis words in headlines and personal notes)
  - Technical Metadata: `JetBrains Mono` (`--font-mono`)

## 4. Non-Overlapping Web Stack Architecture

| Library | Strict Role |
|---|---|
| **`ogl` (`threejs-r3f-ogl`)** | Fullscreen single-triangle WebGL2 GLSL organic contour & warm ink-light hero shader (`src/components/ogl-hero-shader.tsx`, dynamically loaded `ssr: false`, DPR clamped `[1, 2]`, `IntersectionObserver` pause off-screen, static CSS fallback when reduced motion or WebGL unavailable). |
| **`lenis` (`lenis-smooth-scroll`)** | Global smooth momentum scroll driven exclusively by `gsap.ticker` (`autoRaf: false`), disabled when `prefers-reduced-motion: reduce`, with `#hash` anchor interception (`src/components/smooth-scroll-provider.tsx`). |
| **`gsap` + `@gsap/react` (`ScrollTrigger`)** | Scrubbed parallax depth on project visuals, scroll-triggered section choreography, and reading progress rail synced to Lenis. |
| **`animejs` v4 (`animejs-kinetic`)** | Hero kinetic typography line/word reveal + SVG signature underline/hairline draw-in using `createScope({ root })` and `scope.revert()` cleanup. |
| **`magic-ui`** | Restrained `MagicCard` pointer sheen on project cards, `BorderBeam` on primary hero/featured CTA, and a calm craft/tools `Marquee` strip (paused on hover & reduced motion). |
| **`motion/react`** | Preserved strictly for stateful React transitions (`AnimatePresence` filter/view switches, toast notifications, mobile drawer, MindBuddy OLED mode states) — zero scroll listeners fighting GSAP. |

## 5. Humanization Rules (`blader/humanizer` v5.0.2)

- Rewrite all copy in `src/data/portfolio.ts`, `hero.tsx`, `project-index.tsx`, `capabilities-section.tsx`, `contact-footer.tsx`, `about/page.tsx`, and `case-study-view.tsx` strictly from real existing facts (zero fabricated metrics or claims).
- Strip AI tells: remove em-dash overuse, corporate buzzwords ("dependable execution", "structured force multiplier", "guardrailed AI workflows", "iterative polish"), forced triads, shallow `-ing` clauses, and staged openers.
- Write like Kean actually speaks: direct, grounded, honest about being a BS IT student who builds things that fix real annoyances and is still sharpening fundamentals.

## 6. Verification & Rollback

- `npx tsc --noEmit` + `npm run build` clean with zero errors.
- Live Browser QA (`browser` subagent / Playwright) on desktop (`1440×900`) and mobile (`390×844`) across `/`, `/about`, and `/projects/recoverease` verifying OGL canvas rendering, Lenis+GSAP scroll, Anime.js hero reveal, Magic UI accents, console cleanliness, and zero horizontal overflow.
- Rollback at any time: `git checkout main` (or `git reset --hard backup/pre-redesign-2026-12-30`).
