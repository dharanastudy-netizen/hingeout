import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdBanner } from "@/components/AdBanner";
import { AiAgentLogo } from "@/components/ai/AiAgentLogo";
import { AiCopyCodeBlock } from "@/components/ai/AiCopyCodeBlock";
import {
  AI_FEATURED_WORKFLOWS,
  getWorkflowBySlug,
} from "@/lib/ai-hub-data";
import { getCanonicalUrl } from "@/lib/site";

interface WorkflowDetailPageProps {
  params: Promise<{ slug: string }>;
}

const AGENT_HUB_LINKS: Record<
  "ChatGPT Dots" | "Claude Duet" | "Instinct AI" | "Meta Muse",
  { href: string; label: string }
> = {
  "ChatGPT Dots": {
    href: "/ai/chatgpt-dots-rules",
    label: "ChatGPT Dots Safety Rules",
  },
  "Claude Duet": {
    href: "/ai/claude-duet",
    label: "Claude Duet Setup Hub",
  },
  "Instinct AI": {
    href: "/ai/instinct-invites",
    label: "Instinct Invite Pool",
  },
  "Meta Muse": {
    href: "/ai/meta-muse",
    label: "Meta Muse Hub",
  },
};

export async function generateStaticParams() {
  return AI_FEATURED_WORKFLOWS.map((workflow) => ({
    slug: workflow.slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkflowDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const workflow = getWorkflowBySlug(slug);

  if (!workflow) {
    return {
      title: "Workflow Not Found | HingeOut AI",
    };
  }

  const canonical = getCanonicalUrl(`/ai/workflows/${workflow.slug}`);

  return {
    title: `${workflow.title} — ${workflow.agent} Workflow`,
    description: `${workflow.problem} Includes copy-paste prompt, setup steps, required permissions, and safety guardrails.`,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${workflow.title} (${workflow.agent}) | HingeOut AI`,
      description: workflow.problem,
      url: canonical,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${workflow.title} (${workflow.agent}) | HingeOut AI`,
      description: workflow.problem,
    },
  };
}

export default async function WorkflowDetailPage({
  params,
}: WorkflowDetailPageProps) {
  const { slug } = await params;
  const workflow = getWorkflowBySlug(slug);

  if (!workflow) {
    notFound();
  }

  const relatedWorkflows = (workflow.relatedSlugs ?? [])
    .map((relSlug) => getWorkflowBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const agentHub = AGENT_HUB_LINKS[workflow.agent];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (workflow.faqs ?? []).map((item) => ({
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

      <article className="py-10 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600"
          >
            <Link href="/ai" className="hover:text-slate-950">
              Hub
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/ai/workflows" className="hover:text-slate-950">
              Workflows
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900">{workflow.category}</span>
          </nav>

          {/* Header */}
          <header className="mt-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                <AiAgentLogo agent={workflow.agent} size="sm" />
                <span>{workflow.agent}</span>
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700">
                {workflow.category}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              {workflow.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {workflow.problem}
            </p>
          </header>

          {/* Main Copyable Prompt Card */}
          <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6">
            <AiCopyCodeBlock
              label={`${workflow.agent} · Ready-to-paste prompt`}
              content={workflow.prompt}
              toastTitle="Workflow prompt copied"
            />
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-emerald-50/70 px-3.5 py-2.5 text-sm text-emerald-900">
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
              />
              <p>
                <span className="font-semibold">Expected output:</span>{" "}
                {workflow.expectedResult}
              </p>
            </div>
          </section>

          {/* Why US Users Hit This Issue */}
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">
              Why this workflow matters
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {workflow.problemDeepDive.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>

          {/* Setup Steps & Permissions */}
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] md:col-span-7">
              <h2 className="text-lg font-semibold tracking-tight text-slate-950">
                Step-by-step setup
              </h2>
              <ol className="mt-4 space-y-3.5">
                {workflow.setupSteps.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 font-mono text-xs font-semibold text-blue-700">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] md:col-span-5">
              <h2 className="text-lg font-semibold tracking-tight text-slate-950">
                Requirements &amp; access
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                {workflow.permissionsRequired.map((perm) => (
                  <li key={perm} className="flex items-start gap-2">
                    <ShieldCheck
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                    />
                    <span>{perm}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  href={agentHub.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  <span>Open {agentHub.label}</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          </div>

          {/* Safety Guardrails */}
          <section className="mt-6 rounded-2xl border border-amber-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <div className="flex items-center gap-2">
              <ShieldAlert
                aria-hidden="true"
                className="h-5 w-5 text-amber-600"
              />
              <h2 className="text-lg font-semibold tracking-tight text-slate-950">
                Safety guardrails &amp; failure checks
              </h2>
            </div>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {workflow.safetyGuardrails.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQs */}
          <section className="mt-8">
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">
              Workflow FAQs
            </h2>
            <dl className="mt-4 grid gap-4 md:grid-cols-2">
              {workflow.faqs.map((faq) => (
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
          </section>

          {/* Related Workflows */}
          {relatedWorkflows.length > 0 ? (
            <section className="mt-8 border-t border-slate-200/80 pt-8">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold tracking-tight text-slate-950">
                  Related workflows
                </h2>
                <Link
                  href="/ai/workflows"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  All 15 workflows →
                </Link>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {relatedWorkflows.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/ai/workflows/${rel.slug}`}
                    className="group rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-colors hover:border-blue-200"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700">
                      <AiAgentLogo agent={rel.agent} size="sm" />
                      {rel.agent}
                    </span>
                    <h3 className="mt-2 text-sm font-semibold text-slate-950 group-hover:text-blue-700">
                      {rel.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-8">
            <Link
              href="/ai/workflows"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-950"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>Back to all workflows</span>
            </Link>
          </div>

          {/* AdSense Slot Strictly Below Main Guide Content */}
          <div className="mt-6">
            <AdBanner adSlot="2744547286" />
          </div>
        </div>
      </article>
    </div>
  );
}
