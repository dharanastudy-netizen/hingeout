import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AiCommunityFeed } from "@/components/ai/AiCommunityFeed";
import { AiWorkflowsExplorer } from "@/components/ai/AiWorkflowsExplorer";
import { getSiteVisitorMetrics } from "@/lib/ai-invites";
import { getCanonicalUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Community Feed & US AI Agent Workflows",
  description:
    "Browse verified reporting, OpenAI & Reddit discussions, creator profiles, and Dotmail guardrails across Instinct AI, ChatGPT Dots, Claude Duet, and Meta Muse.",
  alternates: {
    canonical: getCanonicalUrl("/ai/feed"),
  },
  openGraph: {
    title: "Community Feed & US AI Agent Workflows",
    description:
      "Browse verified reporting, OpenAI & Reddit discussions, and copyable workflows for personal AI agents.",
    url: getCanonicalUrl("/ai/feed"),
    type: "website",
  },
};

export default async function AiFeedPage() {
  const visitorStats = await getSiteVisitorMetrics();

  return (
    <div className="bg-slate-50">
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link
            href="/ai"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition-colors hover:text-slate-950"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back to Hub</span>
          </Link>

          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                Curated AI agent feed &amp; profiles
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                Verified reporting, official product documentation, and
                practitioner discussions across Instinct AI, ChatGPT Dots,
                Claude Duet, and Meta Muse.
              </p>
            </div>

            <Link
              href="/ai/instinct-invites"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Get Instinct invites →
            </Link>
          </div>

          <div className="mt-7">
            <AiCommunityFeed visitorStats={visitorStats} />
          </div>
        </div>
      </section>

      <AiWorkflowsExplorer />
    </div>
  );
}
