import type { Metadata } from "next";
import { ProLandingClient } from "@/components/ProLandingClient";
import { formatJobDate } from "@/data/jobs";
import { getAuthenticatedUser } from "@/lib/admin-auth";
import { getAllJobsFromStore } from "@/lib/jobs-store";
import {
  filterVisibleJobsForUser,
  isProPlanId,
  isUserPro,
} from "@/lib/pro";
import { getCanonicalUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "HingeOut Pro — Instant Telegram Job Alerts & HR Contacts",
  description:
    "Apply first with 1-to-1 Telegram DM job alerts, Pro-exclusive off-campus roles, and direct HR contacts. One-time UPI passes from ₹99.",
  alternates: {
    canonical: getCanonicalUrl("/pro"),
  },
};

export default async function ProPage({
  searchParams,
}: {
  searchParams: Promise<{ upgrade?: string; plan?: string }>;
}) {
  const [user, allJobs, resolvedParams] = await Promise.all([
    getAuthenticatedUser(),
    getAllJobsFromStore(),
    searchParams,
  ]);

  const proActive = isUserPro(user);
  const initialPlan = isProPlanId(resolvedParams.plan)
    ? resolvedParams.plan
    : "pro_3m";
  const autoOpenModal = resolvedParams.upgrade === "1" && !proActive;
  const proExpiresAtFormatted =
    proActive && user?.proExpiresAt
      ? formatJobDate(user.proExpiresAt.slice(0, 10))
      : null;

  const proofJobs = filterVisibleJobsForUser(allJobs, user)
    .slice(0, 6)
    .map((job) => ({
    id: job.id || job.slug,
    slug: job.slug,
    company: job.company,
    title: job.title,
    location: job.location,
    postedAtFormatted: formatJobDate(job.postedAt),
    isPremium: Boolean(job.isPremium),
  }));

  return (
    <ProLandingClient
      isLoggedIn={Boolean(user)}
      isProActive={proActive}
      proExpiresAtFormatted={proExpiresAtFormatted}
      proofJobs={proofJobs}
      autoOpenModal={autoOpenModal}
      initialPlan={initialPlan}
    />
  );
}
