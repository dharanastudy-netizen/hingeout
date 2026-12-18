import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { parseJobInputBody } from "@/lib/jobs-store";
import { isMongoConfigured, updateJobInMongo } from "@/lib/mongodb";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const admin = await requireAdminSession();
  if (!admin.authorized) {
    return NextResponse.json(
      { ok: false, error: admin.error },
      { status: admin.status },
    );
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured." },
      { status: 500 },
    );
  }

  const { id } = await context.params;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = parseJobInputBody(body);

  if (!parsed.company || !parsed.title) {
    return NextResponse.json(
      { ok: false, error: "Company and Role title are required." },
      { status: 400 },
    );
  }

  if (!parsed.applyUrl || !/^https?:\/\//i.test(parsed.applyUrl)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid http(s) Apply URL." },
      { status: 400 },
    );
  }

  const updated = await updateJobInMongo(id, parsed);
  if (!updated) {
    return NextResponse.json(
      { ok: false, error: "Job not found or could not be updated." },
      { status: 404 },
    );
  }

  return NextResponse.json({ ok: true, job: updated });
}
