import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccountWorkspace } from "@/components/AccountWorkspace";
import { isAdminEmail } from "@/lib/admin-auth";
import { getCurrentUserSession, toPublicUserProfile } from "@/lib/auth";
import { getAllJobsFromStore } from "@/lib/jobs-store";
import { findUserByIdFromMongo, listPaymentsForUser } from "@/lib/mongodb";
import { filterVisibleJobsForUser, sanitizeJobForUser } from "@/lib/pro";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Account",
  description:
    "Manage your saved jobs, application tracker, HingeOut Pro status, and Telegram alerts.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AccountPage() {
  const session = await getCurrentUserSession();
  if (!session) {
    redirect("/login?next=/account");
  }

  const lookup = await findUserByIdFromMongo(session.userId);
  if (!lookup.ok || !lookup.user) {
    redirect("/login?next=/account");
  }

  const [rawJobs, recentPayments] = await Promise.all([
    getAllJobsFromStore(),
    listPaymentsForUser(
      lookup.user.mongoId || lookup.user.id,
      lookup.user.email,
    ),
  ]);

  const availableJobs = filterVisibleJobsForUser(rawJobs, lookup.user).map(
    (job) => sanitizeJobForUser(job, lookup.user),
  );

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AccountWorkspace
          initialUser={toPublicUserProfile(lookup.user)}
          availableJobs={availableJobs}
          recentPayments={recentPayments}
          isAdmin={isAdminEmail(lookup.user.email)}
        />
      </section>
    </div>
  );
}
