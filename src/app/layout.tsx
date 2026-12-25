import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { ScrollRail } from "@/components/scroll-rail";
import { ToastProvider } from "@/components/toast-provider";
import { PageTransition } from "@/components/page-transition";
import { CustomCursor } from "@/components/custom-cursor";
import { portfolio } from "@/data/portfolio";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://keancaballero.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${portfolio.identity.fullName} — Aspiring Full-Stack Developer`,
    template: `%s · ${portfolio.identity.fullName}`,
  },
  description:
    "Portfolio of Kean Caballero — BS Information Technology student building full-stack web apps, guardrailed AI workflows, and ESP32 hardware prototypes.",
  openGraph: {
    title: `${portfolio.identity.fullName} — Aspiring Full-Stack Developer`,
    description:
      "Curious by nature. Building useful software — full-stack web apps, guardrailed AI workflows, and ESP32 hardware prototypes.",
    type: "website",
    siteName: portfolio.identity.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.identity.fullName} — Aspiring Full-Stack Developer`,
    description:
      "BS Information Technology student building practical full-stack web apps and ESP32 prototypes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#101010] text-[#f3f3f3]">
        {/* Matte studio film-grain overlay (static composite, zero animation overhead) */}
        <div
          aria-hidden="true"
          className="studio-grain fixed inset-0 z-[60] pointer-events-none"
        />
        <ToastProvider>
          <CustomCursor />
          <Header />
          <ScrollRail />
          <PageTransition>{children}</PageTransition>
        </ToastProvider>
      </body>
    </html>
  );
}
