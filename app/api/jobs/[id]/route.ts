import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/admin-auth";
import { getJobByIdOrSlugFromStore } from "@/lib/jobs-store";
import { canViewProJobs, sanitizeJobForUser } from "@/lib/pro";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const [job, user] = await Promise.all([
    getJobByIdOrSlugFromStore(id),
    getAuthenticatedUser(),
  ]);
  if (!job) {
    return NextResponse.json(
      { ok: false, error: "Job not found." },
      { status: 404 },
    );
  }

  if (job.isPremium && !canViewProJobs(user)) {
    return NextResponse.json(
      {
        ok: false,
        locked: true,
        error: "This opportunity is exclusive to HingeOut Pro members.",
      },
      { status: 403 },
    );
  }

  const safeJob = sanitizeJobForUser(job, user);

  return NextResponse.json({
    ok: true,
    job: safeJob,
  });
}
