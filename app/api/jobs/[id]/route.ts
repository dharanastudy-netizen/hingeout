import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/admin-auth";
import { getJobByIdOrSlugFromStore } from "@/lib/jobs-store";
import { sanitizeJobForUser } from "@/lib/pro";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const job = await getJobByIdOrSlugFromStore(id);
  if (!job) {
    return NextResponse.json(
      { ok: false, error: "Job not found." },
      { status: 404 },
    );
  }

  const user = await getAuthenticatedUser();
  const safeJob = sanitizeJobForUser(job, user);

  return NextResponse.json({
    ok: true,
    job: safeJob,
  });
}
