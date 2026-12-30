import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 sm:px-10">
      <div className="max-w-xl w-full space-y-6 text-left">
        <div className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#d4a373]">
          404 / NOT FOUND
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.04em] text-[#f2efe9]">
          This page isn&apos;t here.
        </h1>
        <p className="text-sm leading-relaxed text-[#a8a298]">
          The link might be outdated or mistyped. Head back to the home page to
          see my projects.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="tactile-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f2efe9] text-[#0e0d0c] text-xs font-medium tracking-[0.12em] uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
