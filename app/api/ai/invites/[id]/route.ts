import { NextResponse } from "next/server";
import {
  getInstinctInvitePool,
  updateInstinctInviteStatus,
} from "@/lib/ai-invites";

export const dynamic = "force-dynamic";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  let body: { status?: unknown; action?: unknown };
  try {
    body = (await request.json()) as { status?: unknown; action?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const rawAction = body.status ?? body.action;
  if (rawAction !== "verified" && rawAction !== "flagged") {
    return NextResponse.json(
      { ok: false, error: "Status must be 'verified' or 'flagged'." },
      { status: 400 },
    );
  }

  const result = await updateInstinctInviteStatus(id, rawAction);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status },
    );
  }

  const pool = await getInstinctInvitePool({ claim: false });
  return NextResponse.json({
    ok: true,
    invite: result.invite,
    autoHidden: result.autoHidden ?? false,
    counts: pool.counts,
    nextInvite: pool.nextInvite,
  });
}
