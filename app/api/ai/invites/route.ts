import { NextResponse } from "next/server";
import {
  addInstinctInviteToPool,
  getInstinctInvitePool,
} from "@/lib/ai-invites";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const claim = searchParams.get("claim") === "1";

  const pool = await getInstinctInvitePool({ claim });
  return NextResponse.json({
    ok: true,
    ...pool,
  });
}

export async function POST(request: Request) {
  let body: { url?: unknown };
  try {
    body = (await request.json()) as { url?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const rawUrl = typeof body.url === "string" ? body.url : "";
  const created = await addInstinctInviteToPool(rawUrl);

  if (!created.ok) {
    return NextResponse.json(
      { ok: false, error: created.error },
      { status: created.status },
    );
  }

  const pool = await getInstinctInvitePool({ claim: false });
  return NextResponse.json(
    {
      ok: true,
      invite: created.invite,
      counts: pool.counts,
    },
    { status: 201 },
  );
}
