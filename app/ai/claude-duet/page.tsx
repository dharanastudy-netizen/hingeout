import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdBanner } from "@/components/AdBanner";
import { AiAgentLogo } from "@/components/ai/AiAgentLogo";
import { AiCopyCodeBlock } from "@/components/ai/AiCopyCodeBlock";
import { AI_FEATURED_WORKFLOWS } from "@/lib/ai-hub-data";
import { getCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Claude Duet Hub (Dec 2026): Mac Privacy Rules, 15,000+ MCP Connectors & USD Pricing",
  description:
    "Complete US guide to Claude Duet: $20 Pro vs. $100–$200 Max pricing, Mac desktop .env and Stripe redaction rules, Slack/GitHub/Sentry 24/7 briefs, and limitations.",
  alternates: {
    canonical: getCanonicalUrl("/ai/claude-duet"),
  },
  openGraph: {
    title:
      "Claude Duet Hub: Mac Privacy Rules, MCP Connectors & USD Pricing | HingeOut AI",
    description:
      "Proactive background workflows, 15,000+ MCP plugins, and strict Mac privacy rules for US teams.",
    url: getCanonicalUrl("/ai/claude-duet"),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Claude Duet Hub: Mac Privacy Rules, MCP Connectors & USD Pricing | HingeOut AI",
    description:
      "Proactive background workflows, 15,000+ MCP plugins, and strict Mac privacy rules for US teams.",
  },
};

const CLAUDE_DUET_FAQS = [
  {
    question: "How is Claude Duet priced in the US?",
    answer:
      "Claude Duet is included in Claude Pro ($20/mo), Claude Max ($100–$200/mo for heavy background usage), and Team ($25–$30/seat) plans.",
  },
  {
    question: "Does Claude Duet act without checking first?",
    answer:
      "Anthropic designed Duet to work proactively in the background and check with you before executing external actions—and adding explicit private-draft rules strengthens that boundary.",
  },
  {
    question: "What should I exclude before enabling Mac Desktop access?",
    answer:
      "Scope Duet strictly to dedicated meeting or project folders, and block .env files, ~/.ssh keys, and active Stripe or banking browser tabs.",
  },
];

export default function ClaudeDuetHubPage() {
  const duetWorkflows = AI_FEATURED_WORKFLOWS.filter(
    (wf) => wf.agent === "Claude Duet",
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CLAUDE_DUET_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero & Pricing Summary */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link
            href="/ai"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition-colors hover:text-slate-950"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back to Hub</span>
          </Link>

          <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                <AiAgentLogo agent="Claude Duet" size="sm" />
                <span>General Availability · Opus 5.6 &amp; Sonnet 5.6</span>
              </div>

              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                Claude Duet: 24/7 Mac, Slack &amp; engineering workflows
              </h1>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                Now generally available across 150+ countries with Opus 5.6,
                Sonnet 5.6, standing rules, and passkey-gated saved logins—set
                up 15,000+ MCP plugins while protecting `.env` secrets, Slack,
                and Stripe tabs.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/ai/guides/claude-duet-mac-privacy-and-scheduled-briefs"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  <span>Read Mac privacy guide</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/ai/compare"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <span>Compare vs. Dots &amp; Muse</span>
                </Link>
              </div>
            </div>

            {/* USD Pricing & Channels Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] lg:col-span-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-sm font-semibold text-slate-950">
                  US plans &amp; connectors
                </span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                  No waitlist
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-600">Claude Pro</dt>
                  <dd className="font-mono font-semibold text-slate-950">
                    $20 / mo
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-600">Claude Max / Ultra</dt>
                  <dd className="font-mono font-semibold text-slate-950">
                    $100–$200+ / mo
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-600">Holiday Credit (to Jan 8)</dt>
                  <dd className="font-mono font-semibold text-blue-700">
                    $500 / wk
                  </dd>
                </div>
                <div className="border-t border-slate-100 pt-3">
                  <dt className="text-xs font-semibold text-slate-600 uppercase">
                    Primary channels &amp; ecosystem
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      "Opus 5.6 / Sonnet 5.6",
                      "Saved Logins (Passkey)",
                      "Mac Desktop",
                      "Slack & Standing Rules",
                      "15,000+ MCP Plugins",
                      "1Password",
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {chip}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Setup Steps & Copyable Mac Redaction Rule */}
      <section className="border-t border-slate-200/80 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                Clean 4-step Mac &amp; Slack setup
              </h2>
              <ol className="mt-4 space-y-3.5">
                {[
                  "Start with read-only Slack, GitHub, and Google Calendar MCP scopes before enabling any write actions.",
                  "Restrict Mac Desktop file access strictly to dedicated project or Meeting Notes folders—never root ~/.ssh or ~/.aws directories.",
                  "Add an explicit redaction rule so .env files, bearer tokens, and Stripe dashboards stay out of meeting summaries.",
                  "Schedule 6:00 AM CT/ET triage briefs for overnight CI and Sentry errors with zero auto-merging.",
                ].map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 font-mono text-xs font-semibold text-blue-700">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 rounded-xl border border-amber-200/80 bg-amber-50/40 p-4 text-sm text-slate-800">
                <p className="flex items-center gap-2 font-semibold text-slate-950">
                  <ShieldAlert
                    aria-hidden="true"
                    className="h-4 w-4 text-amber-600"
                  />
                  <span>Key limitations to plan around</span>
                </p>
                <ul className="mt-2 space-y-1.5 text-slate-700">
                  <li>
                    • No built-in iMessage/SMS consumer number (use Instinct AI
                    if text-first personal alerts are your priority).
                  </li>
                  <li>
                    • Heavy multi-repo background schedules consume token quotas
                    rapidly on $20 Pro vs. $100+ Max plans.
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <div className="flex items-center gap-2">
                <Terminal
                  aria-hidden="true"
                  className="h-4 w-4 text-blue-600"
                />
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                  Recommended Mac safety rule
                </h2>
              </div>
              <AiCopyCodeBlock
                label="Claude Duet · Mac & Slack Guardrail"
                content="MAC PRIVACY & DRAFT RULE: Exclude or redact .env secrets, API tokens, SSH keys, Stripe/banking browser tabs, and customer PII from all Mac meeting recaps and workspace briefs. Stage every Slack channel update strictly as a local private draft—never post to shared channels without my manual approval."
                toastTitle="Claude Duet rule copied"
              />
              <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                />
                <p>
                  Pair this rule with{" "}
                  <Link
                    href="/ai/guides/claude-duet-mac-privacy-and-scheduled-briefs"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    our full Claude Duet Mac privacy guide
                  </Link>{" "}
                  before connecting production Sentry projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Matching Claude Duet Workflows */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                Claude Duet copy-paste workflows
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                Open any playbook for step-by-step setup, permissions, and FAQs.
              </p>
            </div>
            <Link
              href="/ai/workflows"
              className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              All 15 workflows →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {duetWorkflows.map((wf) => (
              <Link
                key={wf.slug}
                href={`/ai/workflows/${wf.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-colors hover:border-blue-200"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-slate-600">
                    {wf.category}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-slate-950 group-hover:text-blue-700">
                    {wf.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {wf.problem}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                  <span>Full setup guide</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>

          {/* FAQs */}
          <div className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">
              Claude Duet FAQs
            </h2>
            <dl className="mt-4 grid gap-4 md:grid-cols-3">
              {CLAUDE_DUET_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
                >
                  <dt className="text-base font-semibold text-slate-950">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-slate-700">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* AdSense Slot Strictly Below Main Guide Content */}
          <div className="mt-8">
            <AdBanner adSlot="2744547286" />
          </div>
        </div>
      </section>
    </div>
  );
}
