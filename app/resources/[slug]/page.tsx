import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FileCheck2,
  Layers,
  Target,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import {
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

  return {
    title: guide.title,
    description: guide.summary,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${guide.title} | ${SITE_CONFIG.name}`,
      description: guide.summary,
      url: canonicalUrl,
      type: "article",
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
  const otherGuides = RESOURCE_GUIDES.filter((item) => item.slug !== guide.slug);

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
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
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            {guide.summary}
          </p>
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

          <div className="mt-6 space-y-6">
            {guide.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-semibold text-[#0F172A]">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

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
