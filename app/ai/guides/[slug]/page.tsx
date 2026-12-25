import { ArrowLeft, ArrowRight, BookOpen, ListOrdered } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdBanner } from "@/components/AdBanner";
import { AiAgentLogo } from "@/components/ai/AiAgentLogo";
import { AiCopyCodeBlock } from "@/components/ai/AiCopyCodeBlock";
import {
  AI_GUIDES,
  getGuideBySlug,
  getWorkflowBySlug,
} from "@/lib/ai-hub-data";
import { getCanonicalUrl } from "@/lib/site";

interface GuideDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return AI_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: GuideDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return {
      title: "Guide Not Found | HingeOut AI",
    };
  }

  const canonical = getCanonicalUrl(`/ai/guides/${guide.slug}`);

  return {
    title: guide.title,
    description: guide.description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${guide.title} | HingeOut AI`,
      description: guide.description,
      url: canonical,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.title} | HingeOut AI`,
      description: guide.description,
    },
  };
}

export default async function AiGuideDetailPage({
  params,
}: GuideDetailPageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const relatedGuides = (guide.relatedGuideSlugs ?? [])
    .map((relSlug) => getGuideBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedWorkflows = (guide.relatedWorkflowSlugs ?? [])
    .map((wfSlug) => getWorkflowBySlug(wfSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const canonical = getCanonicalUrl(`/ai/guides/${guide.slug}`);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      mainEntityOfPage: canonical,
      author: {
        "@type": "Organization",
        name: "HingeOut AI Hub",
      },
      publisher: {
        "@type": "Organization",
        name: "HingeOut AI",
        url: getCanonicalUrl("/ai"),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
              Guides
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900">{guide.shortTitle}</span>
          </nav>

          {/* Header */}
          <header className="mt-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-blue-700">
                <AiAgentLogo agent={guide.agent} size="sm" />
                <span>{guide.agent}</span>
              </span>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono font-medium text-slate-700">
                {guide.badge}
              </span>
              <span className="font-mono text-slate-600">
                {guide.updatedLabel} · {guide.readTime}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
              {guide.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {guide.intro}
            </p>
          </header>

          {/* Table of Contents */}
          <aside className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-700 uppercase">
              <ListOrdered aria-hidden="true" className="h-4 w-4 text-blue-600" />
              <span>In this guide</span>
            </div>
            <ol className="mt-3 grid gap-2 sm:grid-cols-2">
              {guide.sections.map((section, idx) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex items-baseline gap-2 text-sm font-medium text-slate-700 hover:text-blue-600"
                  >
                    <span className="font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                    <span>{section.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          {/* Main Guide Sections */}
          <div className="mt-8 space-y-6">
            {guide.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-7"
              >
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">
                  {section.heading}
                </h2>

                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  {section.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-700">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.copyBlock ? (
                  <div className="mt-5">
                    <AiCopyCodeBlock
                      label={section.copyBlock.label}
                      content={section.copyBlock.content}
                      toastTitle="Safety rule copied"
                    />
                  </div>
                ) : null}
              </section>
            ))}
          </div>

          {/* FAQs */}
          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">
              Frequently asked questions
            </h2>
            <dl className="mt-4 grid gap-4 md:grid-cols-2">
              {guide.faqs.map((faq) => (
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

          {/* Related Workflows & Guides */}
          <div className="mt-10 grid gap-6 border-t border-slate-200/80 pt-8 md:grid-cols-2">
            {relatedWorkflows.length > 0 ? (
              <section>
                <h2 className="text-base font-semibold text-slate-950">
                  Matching copy-paste workflows
                </h2>
                <div className="mt-3 space-y-2.5">
                  {relatedWorkflows.map((wf) => (
                    <Link
                      key={wf.slug}
                      href={`/ai/workflows/${wf.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-blue-200"
                    >
                      <div>
                        <p className="text-xs font-medium text-blue-700">
                          {wf.agent}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-slate-950 group-hover:text-blue-700">
                          {wf.title}
                        </p>
                      </div>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            {relatedGuides.length > 0 ? (
              <section>
                <h2 className="text-base font-semibold text-slate-950">
                  More troubleshooting guides
                </h2>
                <div className="mt-3 space-y-2.5">
                  {relatedGuides.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/ai/guides/${rel.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-blue-200"
                    >
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                          <BookOpen aria-hidden="true" className="h-3.5 w-3.5 text-blue-600" />
                          {rel.agent} · {rel.readTime}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-slate-950 group-hover:text-blue-700">
                          {rel.shortTitle}
                        </p>
                      </div>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <div className="mt-8">
            <Link
              href="/ai"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-950"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>Back to Personal AI Agents Hub</span>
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
