import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ContactFooter } from "@/components/contact-footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Kean Caballero — BS Information Technology student building full-stack web apps and ESP32 hardware projects.",
};

export default function AboutPage() {
  const { identity, about } = portfolio;

  return (
    <main className="pt-28">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 pb-20 space-y-20">
        <div>
          <Link
            href="/"
            className="editorial-link inline-flex items-center gap-2 py-1 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#a8a298] hover:text-[#f2efe9]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back Home</span>
          </Link>
        </div>

        {/* Intro */}
        <header className="space-y-6 pb-12 border-b border-[#f2efe9]/10">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#d4a373]">
            {identity.degree} · {identity.year}
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.04em] text-[#f2efe9]">
            Hi, I&apos;m{" "}
            <span className="font-serif-accent text-[#d4a373] font-normal tracking-normal">
              Kean.
            </span>
          </h1>
          <p className="text-lg sm:text-2xl text-[#d6d0c5] max-w-3xl leading-relaxed">
            {about.lead}
          </p>
        </header>

        {/* Story */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4 md:sticky md:top-28">
            <h2 className="font-display text-lg font-medium text-[#f2efe9]">
              Background
            </h2>
          </div>
          <div className="md:col-span-8 space-y-5 text-sm sm:text-base leading-relaxed text-[#c9c3b8] max-w-[68ch]">
            {about.paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </section>

        {/* How I Work */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-14 border-t border-[#f2efe9]/10 items-start">
          <div className="md:col-span-4 md:sticky md:top-28 space-y-2">
            <h2 className="font-display text-lg font-medium text-[#f2efe9]">
              {about.approachTitle}
            </h2>
            <p className="text-xs leading-relaxed text-[#a8a298]">
              {about.approachSummary}
            </p>
          </div>
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {about.approachSteps.map((s) => (
              <div
                key={s.step}
                className="pt-4 border-t border-[#f2efe9]/10 space-y-2"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono-tech text-xs text-[#d4a373]/80">
                    {s.step}
                  </span>
                  <h3 className="font-display text-base font-medium text-[#f2efe9]">
                    {s.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#a8a298]">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Growth, Beyond Coding & Career Goals */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-14 border-t border-[#f2efe9]/10 items-start">
          <div className="md:col-span-4 md:sticky md:top-28">
            <h2 className="font-display text-lg font-medium text-[#f2efe9]">
              Growth &amp; Goals
            </h2>
          </div>
          <div className="md:col-span-8 space-y-10">
            <div className="space-y-4">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#a8a298]">
                What I&apos;m Still Working On
              </h3>
              <ul className="divide-y divide-[#f2efe9]/[0.08] border-y border-[#f2efe9]/[0.08] text-sm text-[#c9c3b8]">
                {about.improving.map((item) => (
                  <li key={item} className="py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              <div className="space-y-2.5">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#a8a298]">
                  Outside Web Apps
                </h3>
                <p className="text-sm leading-relaxed text-[#b8b2a7]">
                  {about.beyondCoding}
                </p>
              </div>
              <div className="space-y-2.5">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#a8a298]">
                  What I&apos;m Looking For
                </h3>
                <p className="text-sm leading-relaxed text-[#b8b2a7]">
                  {about.careerGoals}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <ContactFooter />
    </main>
  );
}
