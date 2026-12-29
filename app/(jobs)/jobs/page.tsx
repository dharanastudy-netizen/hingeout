import { Briefcase } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { JobsExplorer } from "@/components/JobsExplorer";
import { ProPromoCard } from "@/components/ProPromoCard";
import { Badge } from "@/components/ui/Badge";
import { JobCardSkeleton } from "@/components/ui/Skeleton";
import { isJobExpired } from "@/data/jobs";
import { getAuthenticatedUser } from "@/lib/admin-auth";
import { getAllJobsFromStore } from "@/lib/jobs-store";
import {
  filterVisibleJobsForUser,
  isUserPro,
  sanitizeJobForUser,
} from "@/lib/pro";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const hasQueryParams = Object.values(resolvedParams).some((value) =>
    Array.isArray(value) ? value.length > 0 : Boolean(value && value.trim()),
  );

  return {
    title: "Explore Jobs & Internships",
    description:
      "Browse curated software engineering jobs, internships, and early-career opportunities at top technology and enterprise companies.",
    alternates: {
      canonical: getCanonicalUrl("/jobs"),
    },
    robots: hasQueryParams
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title: "Explore Jobs & Internships | HingeOut",
      description:
        "Browse curated software engineering jobs, internships, and early-career opportunities at top technology and enterprise companies.",
      url: getCanonicalUrl("/jobs"),
      type: "website",
    },
  };
}

function JobsExplorerSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <JobCardSkeleton key={idx} />
      ))}
    </div>
  );
}

export default async function JobsPage() {
  const [rawJobs, user] = await Promise.all([
    getAllJobsFromStore(),
    getAuthenticatedUser(),
  ]);
  const visibleJobs = filterVisibleJobsForUser(rawJobs, user);
  const allJobs = visibleJobs.map((job) => sanitizeJobForUser(job, user));
  const userIsPro = isUserPro(user);
  const activeCount = allJobs.filter((job) => !isJobExpired(job)).length;

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="primary" className="mb-3">
              <Briefcase aria-hidden="true" className="h-3.5 w-3.5" />
              {activeCount} active openings • {allJobs.length} total listings
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Explore Career Opportunities
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
              Verified jobs, internships, and early-career roles on{" "}
              {SITE_CONFIG.name}. Filter cleanly and apply directly on company
              portals.
            </p>
          </div>

          {!userIsPro ? (
            <div className="shrink-0">
              <ProPromoCard
                variant="headerPill"
                isLoggedIn={Boolean(user)}
                loginRedirectPath="/jobs"
              />
            </div>
          ) : null}
        </header>

        <Suspense fallback={<JobsExplorerSkeleton />}>
          <JobsExplorer initialJobs={allJobs} hideAds={userIsPro} />
        </Suspense>
      </div>
    </div>
  );
}
