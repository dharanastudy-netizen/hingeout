import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Crown,
  IndianRupee,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdBanner } from "@/components/AdBanner";
import { JobCard } from "@/components/JobCard";
import { JobLockedCta } from "@/components/JobLockedCta";
import { JobNewsletterPrompt } from "@/components/JobNewsletterPrompt";
import { JobPageTracker } from "@/components/JobPageTracker";
import { ProPromoCard } from "@/components/ProPromoCard";
import { SaveJobButton } from "@/components/SaveJobButton";
import { ShareButtons } from "@/components/ShareButtons";
import { TrackedApplyLink } from "@/components/TrackedApplyLink";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { CompanyAvatar } from "@/components/ui/CompanyAvatar";
import { formatJobDate, isJobExpired } from "@/data/jobs";
import { getAuthenticatedUser } from "@/lib/admin-auth";
import {
  getCompanyMeta,
  getCompanySlug,
  getJobCategory,
  getJobSkills,
} from "@/lib/jobs-meta";
import { buildJobPostingJsonLd } from "@/lib/job-schema";
import {
  getAllJobsFromStore,
  getJobByIdOrSlugFromStore,
} from "@/lib/jobs-store";
import { markTelegramDeliveryClickedInMongo } from "@/lib/mongodb";
import {
  canViewProJobs,
  filterVisibleJobsForUser,
  isUserPro,
  sanitizeJobForUser,
} from "@/lib/pro";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tg?: string }>;
}): Promise<Metadata> {
  const [{ slug }, query, user] = await Promise.all([
    params,
    searchParams,
    getAuthenticatedUser(),
  ]);
  const job = await getJobByIdOrSlugFromStore(slug);
  if (!job) {
    return {
      title: "Opportunity not found",
    };
  }

  if (job.isPremium && !canViewProJobs(user)) {
    return {
      title: "HingeOut Pro Exclusive Opportunity",
      description:
        "This opportunity is available exclusively to active HingeOut Pro members.",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = getCanonicalUrl(`/jobs/${job.slug}`);
  const title = `${job.title} at ${job.company}`;
  const description = `${job.type} • ${job.workMode} • ${job.location}. ${job.description.slice(0, 145)}`;

  return {
    title,
    description,
    ...(query?.tg ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url: canonicalUrl,
      type: "article",
    },
  };
}

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tg?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const [rawJob, user, allJobs] = await Promise.all([
    getJobByIdOrSlugFromStore(slug),
    getAuthenticatedUser(),
    getAllJobsFromStore(),
  ]);

  if (!rawJob) notFound();

  if (query?.tg) {
    const reqHeaders = await headers();
    const ua = reqHeaders.get("user-agent") ?? "";
    const isLinkPreviewBot =
      /bot|crawl|spider|preview|whatsapp|facebookexternalhit|slackbot|discordbot|telegram|headless/i.test(
        ua,
      );
    if (!isLinkPreviewBot) {
      void markTelegramDeliveryClickedInMongo(query.tg, rawJob.slug);
    }
  }

  if (rawJob.isPremium && !canViewProJobs(user)) {
    return (
      <div className="bg-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center shadow-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#4F46E5]">
              <Lock aria-hidden="true" className="h-6 w-6" />
            </div>
            <Badge variant="primary" className="mt-4">
              <Crown aria-hidden="true" className="h-3.5 w-3.5" />
              HingeOut Pro Exclusive
            </Badge>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A]">
              Pro Members Only
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              {user
                ? "This opportunity is private to active HingeOut Pro members. Upgrade your pass to view full details, direct apply links, and instant Telegram alerts."
                : "This opportunity is hidden from public view and visible only to active HingeOut Pro members. Sign in with your Pro account or unlock HingeOut Pro."}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {!user ? (
                <Link
                  href={`/login?next=${encodeURIComponent(`/jobs/${rawJob.slug}`)}`}
                  className={buttonStyles({ variant: "primary", size: "md" })}
                >
                  Sign in as Pro Member
                </Link>
              ) : null}
              <Link
                href={user ? "/pro?upgrade=1" : "/pro"}
                className={buttonStyles({
                  variant: user ? "primary" : "outline",
                  size: "md",
                })}
              >
                <Crown aria-hidden="true" className="h-4 w-4" />
                <span>Unlock HingeOut Pro (₹99)</span>
              </Link>
              <Link
                href="/jobs"
                className={buttonStyles({ variant: "ghost", size: "md" })}
              >
                Browse Free Jobs
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const job = sanitizeJobForUser(rawJob, user);
  const userIsPro = isUserPro(user);
  const expired = isJobExpired(job);
  const canonicalUrl = getCanonicalUrl(`/jobs/${job.slug}`);
  const category = getJobCategory(job);
  const skills = getJobSkills(job, 6);
  const companyMeta = getCompanyMeta(job.company);

  const similarJobs = filterVisibleJobsForUser(allJobs, user)
    .filter((candidate) => candidate.slug !== job.slug && !isJobExpired(candidate))
    .sort((a, b) => {
      const aMatch =
        getJobCategory(a) === category || a.company === job.company ? 1 : 0;
      const bMatch =
        getJobCategory(b) === category || b.company === job.company ? 1 : 0;
      return bMatch - aMatch || b.postedAt.localeCompare(a.postedAt);
    })
    .slice(0, 3)
    .map((candidate) => sanitizeJobForUser(candidate, user));

  const jobPostingJsonLd = buildJobPostingJsonLd(job, canonicalUrl);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: getCanonicalUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Jobs",
        item: getCanonicalUrl("/jobs"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: job.title,
        item: canonicalUrl,
      },
    ],
  };

  const hrContactIsUrl = Boolean(
    job.hrContact && /^https?:\/\//i.test(job.hrContact),
  );

  return (
    <div
      className={
        !userIsPro
          ? "bg-[#F8FAFC] pt-8 pb-24 sm:pt-12 sm:pb-24"
          : "bg-[#F8FAFC] py-8 sm:py-12"
      }
    >
      <JobPageTracker slug={job.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jobPostingJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
            <li>
              <Link href="/" className="transition hover:text-[#4F46E5]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/jobs" className="transition hover:text-[#4F46E5]">
                Jobs
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="truncate font-medium text-[#475569]">
              {job.title}
            </li>
          </ol>
        </nav>

        <Link
          href="/jobs"
          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-[#475569] transition hover:text-[#4F46E5]"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span>Back to all opportunities</span>
        </Link>

        {expired ? (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900"
          >
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]"
            />
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">
                This opportunity is closed
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                Applications closed on{" "}
                {job.expiresAt ? formatJobDate(job.expiresAt) : "the expiry date"}.
                This page stays archived for reference — explore{" "}
                <Link
                  href="/jobs"
                  className="font-semibold text-[#4F46E5] underline underline-offset-4"
                >
                  active roles
                </Link>{" "}
                for open positions.
              </p>
            </div>
          </div>
        ) : null}

        {/* Hero Summary Header Card */}
        <header className="mt-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <CompanyAvatar company={job.company} size="lg" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {job.isPremium ? (
                    <Badge variant="primary">
                      <Crown aria-hidden="true" className="h-3 w-3" />
                      HingeOut Pro
                    </Badge>
                  ) : null}
                  <Badge variant={expired ? "danger" : "success"}>
                    {expired ? "Closed" : "Accepting applications"}
                  </Badge>
                  <Badge
                    variant={job.type === "Internship" ? "secondary" : "primary"}
                  >
                    {job.type}
                  </Badge>
                  <Badge variant="neutral">{job.workMode}</Badge>
                  <Badge variant="neutral">{category}</Badge>
                  {job.eligibleBatches.length > 0 ? (
                    <Badge variant="neutral">
                      Batch {job.eligibleBatches.join(", ")}
                    </Badge>
                  ) : null}
                </div>

                <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  {job.title}
                </h1>
                <p className="mt-1 text-base font-medium text-[#475569]">
                  {job.company}
                </p>
              </div>
            </div>
          </div>

          {/* Metadata Strip */}
          <dl className="mt-6 grid gap-3 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-4 text-sm text-[#475569] sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[#94A3B8]" />
              <div>
                <dt className="text-xs text-[#94A3B8]">Location</dt>
                <dd className="font-medium text-[#0F172A]">{job.location}</dd>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Briefcase
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[#94A3B8]"
              />
              <div>
                <dt className="text-xs text-[#94A3B8]">Experience</dt>
                <dd className="font-medium text-[#0F172A]">{job.level}</dd>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Calendar
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[#94A3B8]"
              />
              <div>
                <dt className="text-xs text-[#94A3B8]">Posted date</dt>
                <dd className="font-medium text-[#0F172A]">
                  <time dateTime={job.postedAt}>{formatJobDate(job.postedAt)}</time>
                </dd>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {job.salary ? (
                <>
                  <IndianRupee
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#16A34A]"
                  />
                  <div>
                    <dt className="text-xs text-[#94A3B8]">Compensation</dt>
                    <dd className="font-semibold text-[#16A34A]">{job.salary}</dd>
                  </div>
                </>
              ) : (
                <>
                  <Clock
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#94A3B8]"
                  />
                  <div>
                    <dt className="text-xs text-[#94A3B8]">Status</dt>
                    <dd className="font-medium text-[#0F172A]">
                      {job.expiresAt
                        ? `Closes ${formatJobDate(job.expiresAt)}`
                        : "Open until filled"}
                    </dd>
                  </div>
                </>
              )}
            </div>
          </dl>

          {/* Primary Actions (Strictly Gated when job.locked is true) */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F1F5F9] pt-6">
            {job.locked ? (
              <div className="w-full sm:flex-1">
                <JobLockedCta
                  isLoggedIn={Boolean(user)}
                  jobSlug={job.slug}
                  mode="apply"
                />
              </div>
            ) : job.applyLinks && job.applyLinks.length > 0 ? (
              job.applyLinks.map((linkItem, idx) => (
                <TrackedApplyLink
                  key={linkItem.url}
                  slug={job.slug}
                  href={linkItem.url}
                  label={linkItem.label}
                  className={buttonStyles({
                    variant: expired
                      ? "outline"
                      : idx === 0
                        ? "primary"
                        : "secondary",
                    size: "lg",
                  })}
                >
                  <span>
                    {expired ? `${linkItem.label} (closed)` : linkItem.label}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </TrackedApplyLink>
              ))
            ) : job.applyUrl ? (
              <TrackedApplyLink
                slug={job.slug}
                href={job.applyUrl}
                label={`Apply at ${job.company}`}
                className={buttonStyles({
                  variant: expired ? "outline" : "primary",
                  size: "lg",
                })}
              >
                <span>
                  {expired
                    ? "Official listing (closed)"
                    : `Apply on ${job.company}`}
                </span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </TrackedApplyLink>
            ) : null}

            <SaveJobButton
              slug={job.slug}
              title={job.title}
              company={job.company}
              size="lg"
            />

            {!job.locked ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#475569] sm:ml-auto">
                <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#16A34A]" />
                Redirects directly to the official hiring portal
              </span>
            ) : null}
          </div>
        </header>

        {/* 2-Column Job Content + Action Sidebar */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3 lg:items-start">
          <div className="space-y-6 lg:col-span-2">
            {/* Description */}
            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-lg font-semibold text-[#0F172A]">
                Job description
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                {job.description}
              </p>

              <h2 className="mt-8 text-lg font-semibold text-[#0F172A]">
                Responsibilities &amp; required qualifications
              </h2>
              <ul className="mt-4 space-y-3">
                {job.requirements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569] sm:text-base"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0 text-[#4F46E5]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* HR / Recruiter Contact Section (Pro-only) */}
              {job.hrContact ? (
                <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Mail
                        aria-hidden="true"
                        className="h-4.5 w-4.5 shrink-0 text-[#16A34A]"
                      />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                          Unlocked HR / Recruiter Contact
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                          {job.hrContact}
                        </p>
                      </div>
                    </div>
                    <a
                      href={
                        hrContactIsUrl
                          ? job.hrContact
                          : `mailto:${job.hrContact}`
                      }
                      target={hrContactIsUrl ? "_blank" : undefined}
                      rel={hrContactIsUrl ? "noopener noreferrer" : undefined}
                      className={buttonStyles({
                        variant: "softSuccess",
                        size: "sm",
                      })}
                    >
                      <span>{hrContactIsUrl ? "Open Profile" : "Send Email"}</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ) : job.hrContactLocked ? (
                <div className="mt-8">
                  <JobLockedCta
                    isLoggedIn={Boolean(user)}
                    jobSlug={job.slug}
                    mode="hr"
                  />
                </div>
              ) : null}

              {/* Skills */}
              {skills.length > 0 ? (
                <div className="mt-8 border-t border-[#F1F5F9] pt-6">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-[#0F172A]">
                    Key skills &amp; focus areas
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#0F172A]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {!job.locked && !userIsPro ? (
                <ProPromoCard
                  variant="banner"
                  isLoggedIn={Boolean(user)}
                  loginRedirectPath={`/jobs/${job.slug}`}
                  company={job.company}
                />
              ) : null}
            </section>

            {!userIsPro ? <AdBanner adSlot="2744547286" /> : null}
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <div className="flex items-center gap-3">
                <CompanyAvatar company={job.company} size="md" />
                <div>
                  <h2 className="text-base font-semibold text-[#0F172A]">
                    {job.company}
                  </h2>
                  <p className="text-xs text-[#475569]">{companyMeta.tagline}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-[#F1F5F9] pt-4 text-xs text-[#475569]">
                <p className="flex items-center justify-between">
                  <span>Work arrangement</span>
                  <span className="font-semibold text-[#0F172A]">{job.workMode}</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Role type</span>
                  <span className="font-semibold text-[#0F172A]">{job.type}</span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Experience level</span>
                  <span className="font-semibold text-[#0F172A]">{job.level}</span>
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                {!expired && !job.locked && (job.applyLinks?.[0]?.url || job.applyUrl) ? (
                  <TrackedApplyLink
                    slug={job.slug}
                    href={job.applyLinks?.[0]?.url ?? job.applyUrl ?? ""}
                    label={`Sidebar Apply — ${job.title}`}
                    className={buttonStyles({
                      variant: "primary",
                      size: "md",
                      fullWidth: true,
                    })}
                  >
                    <span>Apply directly</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </TrackedApplyLink>
                ) : null}

                <SaveJobButton
                  slug={job.slug}
                  title={job.title}
                  company={job.company}
                  size="md"
                  fullWidth
                />
              </div>

              <Link
                href={`/companies/${getCompanySlug(job.company)}`}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] hover:text-[#4338CA]"
              >
                <Building2 aria-hidden="true" className="h-3.5 w-3.5" />
                See all roles at {job.company}
              </Link>
            </section>

            {!userIsPro ? (
              <ProPromoCard
                variant="sidebar"
                isLoggedIn={Boolean(user)}
                loginRedirectPath={`/jobs/${job.slug}`}
              />
            ) : null}

            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <h2 className="text-base font-semibold text-[#0F172A]">
                Share this role
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                Copy a ready-to-share caption or post this opportunity on LinkedIn.
              </p>
              <div className="mt-4">
                <ShareButtons
                  slug={job.slug}
                  title={job.title}
                  company={job.company}
                  url={canonicalUrl}
                />
              </div>
            </section>

            <JobNewsletterPrompt
              key={job.slug}
              jobSlug={job.slug}
              jobTitle={job.title}
              company={job.company}
              category={category}
            />
          </aside>
        </div>

        {/* Similar Opportunities */}
        {similarJobs.length > 0 ? (
          <section className="mt-14 border-t border-[#E2E8F0] pt-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                  Keep Exploring
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">
                  Similar opportunities
                </h2>
              </div>
              <Link
                href="/jobs"
                className="text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA]"
              >
                Explore all jobs
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {similarJobs.map((similar, idx) => (
                <JobCard key={similar.slug} job={similar} index={idx} />
              ))}
            </div>
          </section>
        ) : null}
      </article>

      {!userIsPro ? (
        <ProPromoCard
          variant="stickyBottom"
          isLoggedIn={Boolean(user)}
          loginRedirectPath={`/jobs/${job.slug}`}
        />
      ) : null}
    </div>
  );
}
