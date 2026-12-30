import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 sm:px-10">
      <div className="max-w-xl w-full space-y-6 text-left">
        <div className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#707070]">
          404 / NOT FOUND
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.04em] text-[#f3f3f3]">
          This route does not exist.
        </h1>
        <p className="text-sm leading-relaxed text-[#a3a3a3]">
          The page you looked for moved or never existed. Return to the main
          index to explore projects and case studies.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="tactile-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ffffff] text-[#101010] text-xs font-medium tracking-[0.12em] uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
