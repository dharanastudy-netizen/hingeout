import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/admin-auth";
import { getAllJobsFromStore } from "@/lib/jobs-store";
import { filterVisibleJobsForUser, sanitizeJobForUser } from "@/lib/pro";

export async function GET() {
  const [jobs, user] = await Promise.all([
    getAllJobsFromStore(),
    getAuthenticatedUser(),
  ]);

  const visibleJobs = filterVisibleJobsForUser(jobs, user);

  return NextResponse.json({
    ok: true,
    jobs: visibleJobs.map((job) => sanitizeJobForUser(job, user)),
  });
}
