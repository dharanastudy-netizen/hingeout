import { NextResponse } from "next/server";
import { getInstinctInvitePool, joinInstinctWaitlist } from "@/lib/ai-invites";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { email?: unknown };
  try {
    body = (await request.json()) as { email?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const rawEmail = typeof body.email === "string" ? body.email : "";
  const result = await joinInstinctWaitlist(rawEmail);

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status },
    );
  }

  const pool = await getInstinctInvitePool({ claim: false });

  return NextResponse.json(
    {
      ok: true,
      alreadyJoined: result.alreadyJoined ?? false,
      message: result.message,
      counts: pool.counts,
    },
    { status: result.status },
  );
}
