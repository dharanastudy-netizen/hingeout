import {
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
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/site";
import { RESOURCE_GUIDES, type ResourceIconKey } from "@/lib/resources";

const RESOURCE_ICONS: Record<ResourceIconKey, typeof FileCheck2> = {
  resume: FileCheck2,
  internship: Compass,
  interview: Layers,
  strategy: Target,
};

export const metadata: Metadata = {
  title: "Career Resources & Application Guides",
  description:
    "Practical guides on resumes, fresher internships, engineering applications, and interview preparation from HingeOut.",
  alternates: {
    canonical: getCanonicalUrl("/resources"),
  },
  openGraph: {
    title: "Career Resources & Application Guides | HingeOut",
    description:
      "Practical guides on resumes, fresher internships, engineering applications, and interview preparation from HingeOut.",
    url: getCanonicalUrl("/resources"),
  },
};

export default function CareerResourcesPage() {
  const sortedGuides = [...RESOURCE_GUIDES].sort((a, b) =>
    (b.publishDate ?? b.updatedAt).localeCompare(a.publishDate ?? a.updatedAt),
  );

  return (
    <div className="bg-[#F8FAFC] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="max-w-3xl">
          <Badge variant="primary" className="mb-4">
            <BookOpen aria-hidden="true" className="h-3.5 w-3.5" />
            Career Resources
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Actionable guides to turn job discovery into offers
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Focused preparation checklists for students, fresh graduates, and
            software or systems engineers applying directly to hiring teams.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/jobs"
              className={buttonStyles({ variant: "primary", size: "md" })}
            >
              Explore Open Roles
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link
              href="/jobs?type=Internship"
              className={buttonStyles({ variant: "outline", size: "md" })}
            >
              Browse Internships
            </Link>
          </div>
        </header>

        {/* Resource Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {sortedGuides.map((guide) => {
            const Icon = RESOURCE_ICONS[guide.iconKey];
            return (
              <section
                key={guide.slug}
                id={guide.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs transition hover:border-[#CBD5E1] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-[#4F46E5]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#64748B]">
                        {guide.readTime}
                      </span>
                      <Badge variant="neutral">{guide.tag}</Badge>
                    </div>
                  </div>

                  <h2 className="mt-4 text-xl font-semibold text-[#0F172A]">
                    <Link
                      href={`/resources/${guide.slug}`}
                      className="transition hover:text-[#4F46E5]"
                    >
                      {guide.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {guide.summary}
                  </p>

                  <ul className="mt-5 space-y-3 border-t border-[#F1F5F9] pt-4">
                    {guide.checklist.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A]"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#F1F5F9] pt-4">
                  <Link
                    href={`/resources/${guide.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA]"
                  >
                    <span>Read full guide</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <section className="mt-12 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h2 className="text-xl font-semibold text-[#0F172A]">
                Ready to put these guides into practice?
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                Browse curated software engineering, testing, and consulting roles
                or subscribe to get alerts when new opportunities drop.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/jobs"
                className={buttonStyles({ variant: "primary", size: "md" })}
              >
                Browse Jobs
              </Link>
              <Link
                href="/#job-alerts"
                className={buttonStyles({ variant: "outline", size: "md" })}
              >
                Get Job Updates
              </Link>
              <a
                href={SITE_CONFIG.whatsappChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: "softSuccess", size: "md" })}
              >
                Join WhatsApp Channel
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
