import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AiWorkflowsExplorer } from "@/components/ai/AiWorkflowsExplorer";
import { AI_FEATURED_WORKFLOWS, AI_GUIDES } from "@/lib/ai-hub-data";
import { getCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Personal AI Agent Workflows (15 Copy-Paste US Playbooks)",
  description:
    "Browse 15 copyable US workflows for ChatGPT Dots, Dotmail, Claude Duet, Instinct AI, and Meta Muse across Email & Meetings, Money & Bills, 24/7 Schedules, and Shopping & Travel.",
  alternates: {
    canonical: getCanonicalUrl("/ai/workflows"),
  },
  openGraph: {
    title:
      "Personal AI Agent Workflows (15 Copy-Paste US Playbooks) | HingeOut AI",
    description:
      "15 structured US workflows with copyable prompts, setup steps, permissions, and safety guardrails.",
    url: getCanonicalUrl("/ai/workflows"),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Personal AI Agent Workflows (15 Copy-Paste US Playbooks) | HingeOut AI",
    description:
      "15 structured US workflows with copyable prompts, setup steps, permissions, and safety guardrails.",
  },
};

export default function AiWorkflowsDirectoryPage() {
  return (
    <div className="bg-slate-50">
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link
            href="/ai"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition-colors hover:text-slate-950"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back to Hub</span>
          </Link>

          <div className="mt-4 max-w-3xl">
            <p className="font-mono text-xs font-medium text-blue-700">
              {AI_FEATURED_WORKFLOWS.length} US playbooks · 4 agent ecosystems
            </p>
            <h1 className="mt-1.5 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              Personal AI agent workflows &amp; setup playbooks
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              Filter by category to copy exact prompts for Dotmail triage,
              ChatGPT Wallet caps, Claude Duet Mac recaps, and Instinct iMessage
              alerts—or open any full setup guide for permissions and guardrails.
            </p>
          </div>
        </div>
      </section>

      <AiWorkflowsExplorer showAll limit={15} hideDirectoryLink />

      {/* Deep Troubleshooting Guides */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                Deep safety &amp; setup guides
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                Long-form US guides covering outbound email safety, USD limits,
                capacity errors, and desktop redaction.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {(AI_GUIDES ?? []).map((guide) => (
              <Link
                key={guide.slug}
                href={`/ai/guides/${guide.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-colors hover:border-blue-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5 font-medium text-blue-700">
                      <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
                      {guide.agent}
                    </span>
                    <span className="font-mono text-xs">{guide.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold leading-snug text-slate-950 group-hover:text-blue-700">
                    {guide.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {guide.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                  <span>Read guide</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}

            <Link
              href="/ai/compare"
              className="group flex flex-col justify-between rounded-2xl border border-blue-200/80 bg-blue-50/40 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-colors hover:border-blue-300 hover:bg-blue-50/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-medium text-blue-700">
                    <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
                    All 4 US Agents
                  </span>
                  <span className="font-mono text-xs">Dec 2026</span>
                </div>
                <h3 className="mt-2.5 text-base font-semibold leading-snug text-slate-950 group-hover:text-blue-700">
                  Compare ChatGPT Dots, Claude Duet, Instinct AI &amp; Meta Muse
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Side-by-side USD pricing, messaging channels, 1Password &amp;
                  Wallet connectors, and workflow selector.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                <span>Open comparison</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
