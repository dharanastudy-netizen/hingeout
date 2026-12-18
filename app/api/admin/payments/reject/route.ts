import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { sanitizeField } from "@/lib/api-utils";
import { rejectPaymentInMongo } from "@/lib/mongodb";

export async function POST(request: NextRequest) {
  const admin = await requireAdminSession();
  if (!admin.authorized) {
    return NextResponse.json(
      { ok: false, error: admin.error },
      { status: admin.status },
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

  const paymentId = sanitizeField(body.paymentId, 80);
  if (!paymentId) {
    return NextResponse.json(
      { ok: false, error: "Missing paymentId." },
      { status: 400 },
    );
  }

  const result = await rejectPaymentInMongo(paymentId);
  if (!result.ok || !result.payment) {
    return NextResponse.json(
      { ok: false, error: result.error || "Could not reject payment." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    ok: true,
    payment: result.payment,
  });
}
