import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { AiFooter } from "@/components/ai/AiFooter";
import { AiNavbar } from "@/components/ai/AiNavbar";
import { getCanonicalUrl } from "@/lib/site";

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HingeOut AI — Personal AI Agents Hub",
    template: "%s | HingeOut AI",
  },
  description:
    "US Personal AI Agents Hub: live Instinct AI invite pools, copy-paste ChatGPT Dots & Dotmail safety rules, and 2026 USD agent comparisons.",
  alternates: {
    canonical: getCanonicalUrl("/ai"),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "HingeOut AI",
    title: "HingeOut AI — Personal AI Agents Hub",
    description:
      "Live Instinct AI invite pools, ChatGPT Dots safety guardrails, and 2026 Personal AI Agent comparisons.",
    url: getCanonicalUrl("/ai"),
  },
  twitter: {
    card: "summary_large_image",
    title: "HingeOut AI — US Personal AI Agents Hub",
    description:
      "Live Instinct AI invite pools, copy-paste ChatGPT Dots & Dotmail safety rules, Claude Duet & Meta Muse workflows, and USD agent comparisons.",
  },
};

export default function AiHubLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div
      className={`${inter.className} ${inter.variable} ${jetbrainsMono.variable} flex min-h-dvh flex-col bg-slate-50 text-slate-950`}
    >
      <AiNavbar />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <AiFooter />
    </div>
  );
}
