import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";
import { AgentComparisonExplorer } from "@/components/ai/AgentComparisonExplorer";
import { AiReveal } from "@/components/ai/AiMotion";
import { getCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Personal AI Agents Compared (Dec 2026): ChatGPT Dots vs. Claude Duet vs. Instinct AI vs. Meta Muse",
  description:
    "Compare ChatGPT Dots, Claude Duet, Instinct AI, and Meta Muse across US access status, USD pricing, iMessage/Dotmail/Mac channels, and payment connectors.",
  alternates: {
    canonical: getCanonicalUrl("/ai/compare"),
  },
  openGraph: {
    title:
      "Personal AI Agents Compared (Dec 2026): ChatGPT Dots vs. Claude Duet vs. Instinct AI vs. Meta Muse",
    description:
      "Interactive December 2026 US comparison of ChatGPT Dots, Claude Duet, Instinct AI, and Meta Muse.",
    url: getCanonicalUrl("/ai/compare"),
    type: "website",
  },
};

export default function CompareAgentsPage() {
  return (
    <div className="bg-slate-50 py-10 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href="/ai"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition-colors hover:text-slate-950"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Back to Hub</span>
        </Link>

        <div className="mt-4 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-slate-700">
              Updated Dec 26, 2026 · US rollout &amp; USD pricing
            </p>
            <h1 className="mt-1.5 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              Personal AI agents compared: ChatGPT Dots vs. Claude Duet vs.
              Instinct AI vs. Meta Muse
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              Compare access status, monthly USD pricing, messaging and Mac
              channels, and 1Password or Wallet connectors side by side.
            </p>
          </div>

          <AiReveal delay={0.05} className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <Image
                src="/ai/agent-matrix.jpg"
                alt="Minimalist comparison modules for desktop, mobile messaging, email, and code connectors"
                width={1280}
                height={720}
                priority
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
          </AiReveal>
        </div>

        <div className="mt-8">
          <AgentComparisonExplorer />
        </div>

        {/* AdSense Slot Strictly Below Comparison Matrix */}
        <div className="mt-6">
          <AdBanner adSlot="2744547286" />
        </div>
      </div>
    </div>
  );
}
