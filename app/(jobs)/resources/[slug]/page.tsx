import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FileCheck2,
  HelpCircle,
  Layers,
  Target,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AiEvalsDemandStats,
  AiEvalsGraderTable,
} from "@/components/AiEvalsVisuals";
import {
  AiInterviewComparisonTable,
  AiInterviewStatsGrid,
} from "@/components/AiInterviewVisuals";
import {
  ContextPromptComparisonTable,
  ContextStrategiesGrid,
} from "@/components/ContextEngineeringVisuals";
import {
  FdeCompAndStackGrid,
  FdeGrowthAndArchetypes,
} from "@/components/ForwardDeployedVisuals";
import {
  McpAuthAndMcpaPanel,
  McpSecurityStatsGrid,
} from "@/components/McpVisuals";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import {
  type ArticleBlock,
  type InlineRun,
  RESOURCE_GUIDES,
  type ResourceIconKey,
  getResourceBySlug,
} from "@/lib/resources";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/site";

const RESOURCE_ICONS: Record<ResourceIconKey, typeof FileCheck2> = {
  resume: FileCheck2,
  internship: Compass,
  interview: Layers,
  strategy: Target,
};

function renderInlineRuns(runs: InlineRun[]) {
  return runs.map((run, idx) => {
    if (typeof run === "string") {
      return <span key={idx}>{run}</span>;
    }

    if (run.external) {
      return (
        <a
          key={idx}
          href={run.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#4F46E5] underline decoration-indigo-200 underline-offset-2 transition hover:text-[#4338CA] hover:decoration-[#4338CA]"
        >
          {run.text}
        </a>
      );
    }

    return (
      <Link
        key={idx}
        href={run.href}
        className="font-medium text-[#4F46E5] underline decoration-indigo-200 underline-offset-2 transition hover:text-[#4338CA] hover:decoration-[#4338CA]"
      >
        {run.text}
      </Link>
    );
  });
}

function renderArticleBlock(block: ArticleBlock, index: number) {
  switch (block.type) {
    case "p":
      return (
        <p
          key={index}
          className="text-sm leading-relaxed text-[#475569] sm:text-base"
        >
          {renderInlineRuns(block.runs)}
        </p>
      );
    case "h3":
      return (
        <h3
          key={index}
          className="pt-2 text-base font-semibold text-[#0F172A] sm:text-lg"
        >
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul key={index} className="space-y-2.5 pl-5 text-sm leading-relaxed text-[#475569] list-disc sm:text-base">
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx}>{renderInlineRuns(item)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={index} className="space-y-3">
          {block.items.map((item, itemIdx) => (
            <li
              key={item.title}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <p className="text-sm font-semibold text-[#0F172A] sm:text-base">
                <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-[#4F46E5]">
                  {itemIdx + 1}
                </span>
                {item.title}
              </p>
              <p className="mt-1.5 pl-8 text-sm leading-relaxed text-[#475569]">
                {renderInlineRuns(item.body)}
              </p>
            </li>
          ))}
        </ol>
      );
    case "snippet":
      return (
        <aside
          key={index}
          aria-label="Summary answer"
          className="rounded-xl border-l-4 border-[#4F46E5] bg-indigo-50/70 p-4 sm:p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-[#4F46E5]">
            {block.label}
          </p>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#0F172A] sm:text-base">
            {block.text}
          </p>
        </aside>
      );
    case "visual":
      switch (block.component) {
        case "ai-interview-stats":
          return <AiInterviewStatsGrid key={index} />;
        case "ai-interview-comparison":
          return <AiInterviewComparisonTable key={index} />;
        case "fde-growth-archetypes":
          return <FdeGrowthAndArchetypes key={index} />;
        case "fde-comp-stack":
          return <FdeCompAndStackGrid key={index} />;
        case "ai-evals-demand-stats":
          return <AiEvalsDemandStats key={index} />;
        case "ai-evals-grader-table":
          return <AiEvalsGraderTable key={index} />;
        case "mcp-security-stats":
          return <McpSecurityStatsGrid key={index} />;
        case "mcp-auth-mcpa":
          return <McpAuthAndMcpaPanel key={index} />;
        case "context-prompt-comparison":
          return <ContextPromptComparisonTable key={index} />;
        case "context-strategies-grid":
          return <ContextStrategiesGrid key={index} />;
      }
    case "cta":
      return (
        <aside
          key={index}
          className="my-2 rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-lg">
              <p className="text-base font-semibold text-[#0F172A]">
                {block.heading}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                {block.body}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href={block.primaryHref}
                className={buttonStyles({ variant: "primary", size: "sm" })}
              >
                <span>{block.primaryLabel}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href={block.secondaryHref}
                className={buttonStyles({ variant: "outline", size: "sm" })}
              >
                {block.secondaryLabel}
              </Link>
            </div>
          </div>
        </aside>
      );
  }
}

export function generateStaticParams() {
  return RESOURCE_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getResourceBySlug(slug);
  if (!guide) {
    return { title: "Guide not found" };
  }

  const canonicalUrl = getCanonicalUrl(`/resources/${guide.slug}`);
  const metaTitle = guide.seoTitle ?? guide.title;
  const metaDescription = guide.metaDescription ?? guide.summary;
  const publishedTime = `${guide.publishDate ?? guide.updatedAt}T00:00:00Z`;
  const modifiedTime = `${guide.updatedAt}T00:00:00Z`;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: guide.tags,
    authors: guide.author ? [{ name: guide.author }] : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${metaTitle} | ${SITE_CONFIG.name}`,
      description: metaDescription,
      url: canonicalUrl,
      type: "article",
      publishedTime,
      modifiedTime,
      authors: guide.author ? [guide.author] : undefined,
      tags: guide.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${metaTitle} | ${SITE_CONFIG.name}`,
      description: metaDescription,
    },
  };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getResourceBySlug(slug);
  if (!guide) notFound();

  const Icon = RESOURCE_ICONS[guide.iconKey];
  const canonicalUrl = getCanonicalUrl(`/resources/${guide.slug}`);
  const otherGuides = RESOURCE_GUIDES.filter(
    (item) => item.slug !== guide.slug,
  ).slice(0, 3);

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: guide.title,
    description: guide.metaDescription ?? guide.summary,
    datePublished: guide.publishDate ?? guide.updatedAt,
    dateModified: guide.updatedAt,
    author: {
      "@type": "Person",
      name: guide.author ?? SITE_CONFIG.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    articleSection: guide.category ?? guide.tag,
    keywords: guide.tags?.join(", "),
  };

  const faqPageJsonLd =
    guide.faqs && guide.faqs.length > 0
      ? {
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
        }
      : null;

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingJsonLd),
        }}
      />
      {faqPageJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqPageJsonLd),
          }}
        />
      ) : null}

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
            <li>
              <Link href="/" className="transition hover:text-[#4F46E5]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/resources" className="transition hover:text-[#4F46E5]">
                Career Resources
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="truncate font-medium text-[#475569]">
              {guide.title}
            </li>
          </ol>
        </nav>

        <Link
          href="/resources"
          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-[#475569] transition hover:text-[#4F46E5]"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span>Back to all guides</span>
        </Link>

        <header className="mt-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-[#4F46E5]">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <Badge variant="primary">{guide.tag}</Badge>
            <span className="text-xs font-medium text-[#64748B]">
              {guide.readTime}
            </span>
            {guide.publishDate ? (
              <span className="text-xs text-[#64748B]">
                Published {guide.publishDate}
              </span>
            ) : null}
            {guide.author ? (
              <span className="text-xs text-[#64748B]">By {guide.author}</span>
            ) : null}
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            {guide.summary}
          </p>

          {guide.tags && guide.tags.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {guide.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}
        </header>

        <section className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-[#0F172A]">
            <BookOpen aria-hidden="true" className="h-4.5 w-4.5 text-[#4F46E5]" />
            <span>Actionable Checklist</span>
          </h2>
          <ul className="mt-4 space-y-3 border-b border-[#F1F5F9] pb-6">
            {guide.checklist.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A] sm:text-base"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-[#16A34A]"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-8">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl">
                  {section.heading}
                </h2>
                {section.blocks && section.blocks.length > 0 ? (
                  section.blocks.map((block, idx) =>
                    renderArticleBlock(block, idx),
                  )
                ) : (
                  <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                    {section.body}
                  </p>
                )}
              </section>
            ))}
          </div>

          {guide.faqs && guide.faqs.length > 0 ? (
            <section
              aria-labelledby="faq-heading"
              className="mt-10 border-t border-[#E2E8F0] pt-8"
            >
              <h2
                id="faq-heading"
                className="flex items-center gap-2 text-xl font-semibold tracking-tight text-[#0F172A] sm:text-2xl"
              >
                <HelpCircle
                  aria-hidden="true"
                  className="h-5 w-5 text-[#4F46E5]"
                />
                <span>FAQ</span>
              </h2>
              <div className="mt-4 space-y-4">
                {guide.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5"
                  >
                    <h3 className="text-sm font-semibold text-[#0F172A] sm:text-base">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3 border-t border-[#F1F5F9] pt-6">
            <Link
              href="/jobs"
              className={buttonStyles({ variant: "primary", size: "md" })}
            >
              <span>Browse Open Roles</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/jobs?type=Internship"
              className={buttonStyles({ variant: "outline", size: "md" })}
            >
              Browse Internships
            </Link>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            More career guides
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {otherGuides.map((item) => (
              <Link
                key={item.slug}
                href={`/resources/${item.slug}`}
                className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs transition hover:border-[#4F46E5]"
              >
                <p className="text-xs font-semibold text-[#4F46E5]">{item.tag}</p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
