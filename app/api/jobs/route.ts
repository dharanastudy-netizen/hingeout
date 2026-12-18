import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/admin-auth";
import { getAllJobsFromStore } from "@/lib/jobs-store";
import { sanitizeJobForUser } from "@/lib/pro";

export async function GET() {
  const [jobs, user] = await Promise.all([
    getAllJobsFromStore(),
    getAuthenticatedUser(),
  ]);

  return NextResponse.json({
    ok: true,
    jobs: jobs.map((job) => sanitizeJobForUser(job, user)),
  });
}
