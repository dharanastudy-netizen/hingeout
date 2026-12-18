import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { sanitizeField } from "@/lib/api-utils";
import {
  createJobSlug,
  getAllJobsFromStore,
  parseJobInputBody,
} from "@/lib/jobs-store";
import { createJobInMongo, isMongoConfigured } from "@/lib/mongodb";

export async function GET() {
  const admin = await requireAdminSession();
  if (!admin.authorized) {
    return NextResponse.json(
      { ok: false, error: admin.error },
      { status: admin.status },
    );
  }

  const jobs = await getAllJobsFromStore();
  return NextResponse.json({ ok: true, jobs });
}

export async function POST(request: NextRequest) {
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

  const slug =
    sanitizeField(body.slug, 140) ||
    createJobSlug(parsed.company, parsed.title, parsed.location);
  const postedAt = new Date().toISOString().slice(0, 10);

  const created = await createJobInMongo({
    ...parsed,
    slug,
    postedAt,
  });

  if (created.duplicate) {
    return NextResponse.json(
      { ok: false, error: "A job with that slug already exists." },
      { status: 409 },
    );
  }

  if (!created.ok || !created.job) {
    return NextResponse.json(
      { ok: false, error: "Could not create job in MongoDB." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, job: created.job });
}
