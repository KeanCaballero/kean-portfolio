"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { motionTokens } from "@/lib/motion-tokens";
import { useSafeMotion } from "@/hooks/use-reduced-motion";
import { MagneticButton } from "@/components/magnetic-button";
import { useToast } from "@/components/toast-provider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ContactFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const { reduce } = useSafeMotion();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const { identity, closing } = portfolio;

  useGSAP(
    () => {
      if (reduce) return;

      gsap.from(".footer-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-reveal",
          start: "top 86%",
          once: true,
        },
      });
    },
    { scope: footerRef, dependencies: [reduce], revertOnUpdate: true }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      showToast(`Copied ${identity.email}`);
    } catch {
      showToast(`Email: ${identity.email}`);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="max-w-7xl mx-auto px-6 sm:px-10 pt-24 pb-12 border-t border-[#f2efe9]/10"
    >
      <div className="footer-reveal space-y-8 pb-20">
        <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#a8a298]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4a373]" />
          <span>{identity.availability}</span>
        </div>

        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-medium tracking-[-0.04em] leading-[0.96] text-[#f2efe9] max-w-4xl">
          {closing.headlineStart}{" "}
          <span className="font-serif-accent text-[#d4a373] font-normal tracking-normal">
            {closing.headlineAccent}
          </span>
        </h2>

        <p className="max-w-xl text-sm leading-relaxed text-[#a8a298]">
          {closing.subtext}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <MagneticButton onClick={handleCopyEmail} variant="primary">
            <span className="relative w-3.5 h-3.5 flex items-center justify-center text-[#0e0d0c]">
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="check"
                    initial={{ opacity: 0, scale: reduce ? 1 : 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: reduce ? 1 : 0.7 }}
                    transition={{ duration: motionTokens.duration.instant }}
                    className="flex items-center justify-center"
                  >
                    <Check className="w-3.5 h-3.5 text-[#0e0d0c]" strokeWidth={2.25} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: reduce ? 1 : 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: reduce ? 1 : 0.7 }}
                    transition={{ duration: motionTokens.duration.instant }}
                    className="flex items-center justify-center"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#0e0d0c]" strokeWidth={2} />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span>{copied ? "Email Copied" : "Copy Email"}</span>
          </MagneticButton>

          <MagneticButton href={`mailto:${identity.email}`} variant="ghost">
            <Mail className="w-3.5 h-3.5" />
            <span>Send Email</span>
          </MagneticButton>

          <MagneticButton href={identity.githubUrl} variant="ghost" external>
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </MagneticButton>

          <MagneticButton href={identity.linkedinUrl} variant="ghost" external>
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>
      </div>

      <div className="pt-6 border-t border-[#f2efe9]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-mono-tech uppercase tracking-[0.14em] text-[#756f66]">
        <span>
          © {identity.year} {identity.fullName} · {identity.degree}
        </span>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={identity.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link hover:text-[#f2efe9]"
          >
            GitHub
          </a>
          <a
            href={identity.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="editorial-link hover:text-[#f2efe9]"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="editorial-link hover:text-[#f2efe9] cursor-pointer uppercase"
          >
            {identity.email}
          </button>
        </div>
      </div>
    </footer>
  );
}
