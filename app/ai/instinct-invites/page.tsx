import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AiAgentLogo } from "@/components/ai/AiAgentLogo";
import { AiInviteBento } from "@/components/ai/AiInviteBento";
import { INSTINCT_ERROR_DECODER, INSTINCT_FAQS } from "@/lib/ai-hub-data";
import {
  getInstinctInvitePool,
  getSiteVisitorMetrics,
} from "@/lib/ai-invites";
import { getCanonicalUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Instinct AI Invite Link Pool & Waitlist Guide (Free)",
  description:
    "Claim free community-shared Instinct AI invite links, decode 'at capacity' errors, and join the drop waitlist—no promo code or paid resellers needed.",
  alternates: {
    canonical: getCanonicalUrl("/ai/instinct-invites"),
  },
  openGraph: {
    title: "Instinct AI Invite Link Pool & Waitlist Guide (Free)",
    description:
      "Claim free community-shared Instinct AI invite links, decode capacity errors, and share unused beta slots safely.",
    url: getCanonicalUrl("/ai/instinct-invites"),
    type: "website",
  },
};

export default async function InstinctInvitesPage() {
  const [pool, visitorStats] = await Promise.all([
    getInstinctInvitePool({ claim: false }),
    getSiteVisitorMetrics(),
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: INSTINCT_FAQS.map((item) => ({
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

      {/* Breadcrumb + Security Clarification */}
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6">
        <Link
          href="/ai"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition-colors hover:text-slate-950"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Back to Hub</span>
        </Link>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm leading-relaxed text-slate-700 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-50 ring-1 ring-slate-200">
            <AiAgentLogo agent="Instinct AI" size="sm" />
          </span>
          <p>
            <span className="font-semibold text-slate-900">
              Free member links only:
            </span>{" "}
            Instinct AI uses private member invite links (members currently get
            up to 10 invites)—there is no static promo code. Never pay for eBay
            invite links or share your 6-digit SMS sign-in code.
          </p>
        </div>
      </div>

      {/* Above-the-Fold 2-Column Utility Bento */}
      <AiInviteBento
        initialCounts={pool.counts}
        visitorStats={visitorStats}
      />

      {/* Error Message Decoder */}
      <section
        id="error-decoder"
        className="border-t border-slate-200/80 bg-white py-12 sm:py-14"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
            Instinct error message decoder
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
            Match the exact message you see in Instinct to understand what it
            means and how to proceed.
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="px-4 py-3.5">Error message</th>
                    <th className="px-4 py-3.5">What it means</th>
                    <th className="px-4 py-3.5">Recommended next step</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {INSTINCT_ERROR_DECODER.map((row) => (
                    <tr
                      key={row.errorMessage}
                      className="align-top transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-4 py-3.5 font-mono text-sm font-medium text-slate-950">
                        {row.errorMessage}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {row.meaning}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-blue-600">
                        {row.nextStep}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
            Frequently asked questions
          </h2>

          <dl className="mt-6 grid gap-5 md:grid-cols-2">
            {INSTINCT_FAQS.map((faq) => (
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
