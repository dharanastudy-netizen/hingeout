import type { Metadata } from "next";
import { AiEditorialSections } from "@/components/ai/AiEditorialManifesto";
import { AiInviteBento } from "@/components/ai/AiInviteBento";
import { AiWorkflowsExplorer } from "@/components/ai/AiWorkflowsExplorer";
import {
  getInstinctInvitePool,
  getSiteVisitorMetrics,
} from "@/lib/ai-invites";
import { getCanonicalUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute:
      "Personal AI Agents Hub — Live Invite Pools, Safety Rules & Workflows | HingeOut AI",
  },
  description:
    "Claim verified Instinct AI invite links, copy ChatGPT Dots & Dotmail safety rules, compare personal AI agents in USD, and browse live US workflows.",
  alternates: {
    canonical: getCanonicalUrl("/ai"),
  },
  openGraph: {
    title:
      "Personal AI Agents Hub — Live Invite Pools, Safety Rules & Workflows",
    description:
      "Claim verified Instinct AI invite links, copy ChatGPT Dots & Dotmail safety rules, and compare personal AI agents in USD.",
    url: getCanonicalUrl("/ai"),
    type: "website",
  },
};

export default async function AiHubHomePage() {
  const [pool, visitorStats] = await Promise.all([
    getInstinctInvitePool({ claim: false }),
    getSiteVisitorMetrics(),
  ]);

  return (
    <div className="bg-slate-50">
      <AiInviteBento
        initialCounts={pool.counts}
        visitorStats={visitorStats}
      />
      <AiEditorialSections />
      <AiWorkflowsExplorer />
    </div>
  );
}
