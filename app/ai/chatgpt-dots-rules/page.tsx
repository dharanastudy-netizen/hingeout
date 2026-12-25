import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AiReveal } from "@/components/ai/AiMotion";
import { DotsSafetyRulesLibrary } from "@/components/ai/DotsSafetyRulesLibrary";
import { DOTMAIL_QUICK_REFERENCE, DOTS_FAQS } from "@/lib/ai-hub-data";
import { getCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "ChatGPT Dots Safety Rules & Dotmail Guardrails (Copy-Paste Library)",
  description:
    "16 copy-paste safety rules for ChatGPT Dots, Dotmail outbound email drafts, ChatGPT Wallet $25 USD spend caps, Mac meetings, and strict memory privacy.",
  alternates: {
    canonical: getCanonicalUrl("/ai/chatgpt-dots-rules"),
  },
  openGraph: {
    title:
      "ChatGPT Dots Safety Rules & Dotmail Guardrails (Copy-Paste Library)",
    description:
      "1-click guardrails for Dotmail outbound replies, ChatGPT Wallet approvals, Mac meeting notes, and memory privacy.",
    url: getCanonicalUrl("/ai/chatgpt-dots-rules"),
    type: "website",
  },
};

export default function ChatGptDotsRulesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DOTS_FAQS.map((item) => ({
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

      {/* Utility Rules Section on Slate-50 */}
      <section className="py-10 sm:py-12">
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
              <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                ChatGPT Dots safety rules &amp; Dotmail guardrails
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                Prevent unwanted To/Cc auto-replies, enforce $25 USD Wallet
                caps, keep Mac meeting summaries private, and protect sensitive
                PII with 1-click copyable rules.
              </p>
            </div>

            <AiReveal delay={0.05} className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
                <Image
                  src="/ai/safety-shield.jpg"
                  alt="Illustration of ChatGPT Dots envelope and Wallet card protected by a cobalt verification shield"
                  width={1280}
                  height={720}
                  priority
                  className="h-auto w-full rounded-xl object-cover"
                />
              </div>
            </AiReveal>
          </div>

          <div className="mt-8">
            <DotsSafetyRulesLibrary />
          </div>
        </div>
      </section>

      {/* Dotmail Quick Reference Table on White */}
      <section className="border-t border-slate-200/80 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
            Dotmail eligibility &amp; core rules
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
            Rollout tiers and permanent handle policies before claiming your{" "}
            <code className="font-mono text-sm font-medium text-slate-900">
              @dotmail.com
            </code>{" "}
            address.
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-3.5">Plan / rule</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DOTMAIL_QUICK_REFERENCE.map((row) => (
                    <tr
                      key={row.topic}
                      className="align-top transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-4 py-3.5 font-medium text-slate-950">
                        {row.topic}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                          {row.tierOrRule}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {row.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs on Slate-50 */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
            Dotmail &amp; Wallet safety FAQs
          </h2>
          <dl className="mt-6 grid gap-5 md:grid-cols-3">
            {DOTS_FAQS.map((faq) => (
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
      </section>
    </div>
  );
}
