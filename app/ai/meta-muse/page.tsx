import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ShieldAlert,
  ShoppingBag,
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
    "Meta Muse Hub (Dec 2026): Muse Secure VM, 48h Referral Window & Shop Pay",
  description:
    "US guide to Meta Muse: Muse Secure VM execution, how to redeem your 48-hour invite bonus (Settings → General → Usage), Shop Pay checkout guardrails, and pricing.",
  alternates: {
    canonical: getCanonicalUrl("/ai/meta-muse"),
  },
  openGraph: {
    title:
      "Meta Muse Hub: Muse Secure VM, 48h Referral Window & Shop Pay Guide | HingeOut AI",
    description:
      "Everything US users need for Meta Muse: cloud Secure VM, 48-hour referral redemption, and Shopify Shop Pay shopping workflows.",
    url: getCanonicalUrl("/ai/meta-muse"),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Meta Muse Hub: Muse Secure VM, 48h Referral Window & Shop Pay Guide | HingeOut AI",
    description:
      "Everything US users need for Meta Muse: cloud Secure VM, 48-hour referral redemption, and Shopify Shop Pay shopping workflows.",
  },
};

const META_MUSE_FAQS = [
  {
    question: "How long is the Meta Muse referral redemption window?",
    answer:
      "New accounts have 48 hours from signup under Settings → General → Usage → Redeem invite code (Web) or Settings → Redeem token (App) to apply a referral code for bonus tokens.",
  },
  {
    question: "Where do Meta Muse tasks actually run?",
    answer:
      "Long-running web, shopping, and research tasks run inside Meta's cloud-isolated Muse Secure VM rather than tying up your local laptop or phone battery.",
  },
  {
    question: "What makes Meta Muse stand out vs. Claude Duet?",
    answer:
      "Community testers highlight Muse for Shopify/Shop Pay apparel searches, Meta AI glasses integration, WhatsApp, and Instagram creator workflows, whereas Claude Duet leads for GitHub, Slack, and Mac engineering.",
  },
];

export default function MetaMuseHubPage() {
  const museWorkflows = AI_FEATURED_WORKFLOWS.filter(
    (wf) => wf.agent === "Meta Muse",
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: META_MUSE_FAQS.map((item) => ({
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

      {/* Hero & Quick Specs */}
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
                <AiAgentLogo agent="Meta Muse" size="sm" />
                <span>Muse Secure VM · Muse Spark 1.3 &amp; Video 2</span>
              </div>

              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                Meta Muse: Muse Secure VM, Muse Network &amp; 48h referral setup
              </h1>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                Set up Meta Muse ($0/mo core) across Muse Network, Muse Video 2,
                WhatsApp, Instagram, Ray-Ban Meta glasses, and Shopify/Walmart
                checkouts—without missing the 48-hour signup token bonus window.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/ai/guides/meta-muse-secure-vm-and-48h-referral-guide"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                >
                  <span>Read Muse Secure VM guide</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/ai/compare"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <span>Compare all 4 US agents</span>
                </Link>
              </div>
            </div>

            {/* Specs Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] lg:col-span-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-sm font-semibold text-slate-950">
                  US access &amp; key specs
                </span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                  Live in US
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-600">Core Access</dt>
                  <dd className="font-mono font-semibold text-slate-950">
                    $0 / mo (~100M tok/wk)
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-600">Agent Coordination</dt>
                  <dd className="font-mono font-semibold text-slate-950">
                    Muse Network
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="text-slate-600">Referral Window</dt>
                  <dd className="font-mono font-semibold text-blue-700">
                    First 48 hours
                  </dd>
                </div>
                <div className="border-t border-slate-100 pt-3">
                  <dt className="text-xs font-semibold text-slate-600 uppercase">
                    Supported channels &amp; checkout
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      "Muse Spark 1.3",
                      "Muse Video 2 & Image 2",
                      "Muse Secure VM",
                      "WhatsApp & Instagram",
                      "Shop Pay & Walmart",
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

      {/* 48h Window + Shop Pay Safety Rule */}
      <section className="border-t border-slate-200/80 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2">
                <Clock aria-hidden="true" className="h-4 w-4 text-blue-600" />
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                  48-hour setup checklist
                </h2>
              </div>

              <ol className="mt-4 space-y-3.5">
                {[
                  "Right after creating your Meta Muse account, open Settings → General → Usage → Redeem invite code (or Settings → Redeem token in app) within 48 hours.",
                  "Save your US apparel/shoe sizing and preferred shipping city once so Muse filters out-of-stock SKUs immediately.",
                  "Scope Muse Secure VM background tasks strictly to public storefronts or accounts you own.",
                  "Keep explicit landed-cost approval turned on before handing off any cart to Shop Pay.",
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
                  <span>Limitations &amp; watchouts</span>
                </p>
                <ul className="mt-2 space-y-1.5 text-slate-700">
                  <li>
                    • Missing the 48-hour referral window permanently locks bonus
                    token redemption on that account.
                  </li>
                  <li>
                    • Stronger for shopping, Shopify, and Meta social threads
                    than local macOS IDE/repo automation (where Claude Duet
                    excels).
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <div className="flex items-center gap-2">
                <ShoppingBag
                  aria-hidden="true"
                  className="h-4 w-4 text-blue-600"
                />
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                  Shop Pay &amp; budget guardrail
                </h2>
              </div>

              <AiCopyCodeBlock
                label="Meta Muse · Shop Pay & Final Sale Rule"
                content="SHOPPING SAFETY RULE: Only surface in-stock items matching my exact size and total landed USD budget (including shipping and US sales tax). Always highlight 'final sale' exclusions vs. free returns, and stop before Shop Pay checkout for my explicit approval."
                toastTitle="Meta Muse rule copied"
              />

              <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                Looking for iMessage-native Amazon price drops? Compare Meta
                Muse against Instinct AI on{" "}
                <Link
                  href="/ai/compare"
                  className="font-medium text-blue-600 hover:underline"
                >
                  our 2026 Agent Comparison page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Matching Meta Muse Workflows */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                Meta Muse workflows
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                Copy-paste shopping and Muse Secure VM schedules with full
                safety checklists.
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
            {museWorkflows.map((wf) => (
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
              Meta Muse FAQs
            </h2>
            <dl className="mt-4 grid gap-4 md:grid-cols-3">
              {META_MUSE_FAQS.map((faq) => (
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
