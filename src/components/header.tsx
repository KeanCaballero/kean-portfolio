"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { useSafeMotion } from "@/hooks/use-reduced-motion";

export function Header() {
  const pathname = usePathname();
  const { identity } = portfolio;
  const { reduce } = useSafeMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: "WORK", href: "/#work", active: pathname.startsWith("/projects") },
    { label: "ABOUT", href: "/about", active: pathname === "/about" },
    { label: "CONTACT", href: "/#contact", active: false },
  ];

  // Track scroll position so header stays open on hero and frosted on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Escape key & scroll lock when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          scrolled || menuOpen
            ? "bg-[#101010]/90 backdrop-blur-md border-b border-white/[0.08]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-10 py-4 sm:py-5 flex items-start justify-between gap-4 sm:gap-6">
          {/* Left Reference-Style Slash + Stacked Micro-Metadata */}
          <Link
            href="/"
            className="group flex items-start gap-3.5 sm:gap-10 text-[10px] sm:text-[11px] leading-[1.35] tracking-[0.13em] sm:tracking-[0.14em] uppercase text-[#a3a3a3] hover:text-[#f3f3f3] transition-colors min-w-0"
          >
            <span className="font-display font-semibold text-[#f3f3f3] text-sm leading-none pt-0.5">
              K
            </span>
            <span className="flex flex-col">
              <span className="text-[#f3f3f3]">{identity.roleTop}</span>
              <span>{identity.roleBottom}</span>
            </span>
            <span className="hidden md:flex flex-col">
              <span className="text-[#f3f3f3]">{identity.portfolioLabel}</span>
              <span className="font-mono-tech">{identity.year}</span>
            </span>
          </Link>

          {/* Desktop Minimal Underlined Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-7 text-[11px] tracking-[0.16em] uppercase pt-0.5"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                data-active={item.active}
                className={`editorial-link pb-1 ${
                  item.active
                    ? "text-[#ffffff]"
                    : "text-[#c8c8c8] hover:text-[#ffffff]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Trigger (44x44px hit target, sits at z-50 above backdrop) */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="sm:hidden tactile-press -mt-1 -mr-1 w-11 h-11 rounded-full flex items-center justify-center text-[#f3f3f3] border border-white/15 bg-[#161616] cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: motionTokens.duration.instant } }}
              transition={{ duration: motionTokens.duration.fast }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm sm:hidden"
            />
            <motion.div
              key="mobile-sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{
                opacity: 0,
                y: reduce ? 0 : -motionTokens.distance.md,
              }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: reduce ? 0 : -motionTokens.distance.sm,
              }}
              transition={
                reduce
                  ? { duration: motionTokens.duration.fast }
                  : springs.snappy
              }
              className="fixed top-20 inset-x-4 z-50 rounded-2xl bg-[#161616] border border-white/15 p-6 space-y-5 shadow-2xl sm:hidden"
            >
              <nav className="flex flex-col divide-y divide-white/10">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-3.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#f3f3f3] flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-xs text-[#707070]">↗</span>
                  </Link>
                ))}
              </nav>
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono-tech uppercase tracking-[0.12em] text-[#8e8e8e]">
                <a
                  href={`mailto:${identity.email}`}
                  className="py-1.5 text-[#f3f3f3]"
                >
                  Email ↗
                </a>
                <a
                  href={identity.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-1.5 hover:text-[#f3f3f3]"
                >
                  GitHub ↗
                </a>
                <a
                  href={identity.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-1.5 hover:text-[#f3f3f3]"
                >
                  LinkedIn ↗
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
