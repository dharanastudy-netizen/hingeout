import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/admin-auth";
import { createRateLimiter, getClientIp, sanitizeField } from "@/lib/api-utils";
import {
  createPendingPaymentInMongo,
  isMongoConfigured,
} from "@/lib/mongodb";
import { isProPlanId, PRO_PLANS } from "@/lib/pro";

const isRateLimited = createRateLimiter(15 * 60 * 1000, 10);

export async function POST(request: NextRequest) {
  const now = Date.now();
  const rateCheck = isRateLimited(getClientIp(request), now);
  if (rateCheck.limited) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many payment submissions. Please wait a few minutes.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSec) },
      },
    );
  }

  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Please sign in before submitting your UTR." },
      { status: 401 },
    );
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured on the server." },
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

  const planId = body.planId;
  if (!isProPlanId(planId)) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid Pro pass." },
      { status: 400 },
    );
  }

  const utr = sanitizeField(body.utr, 24).replace(/\s+/g, "");
  if (!/^\d{12}$/.test(utr)) {
    return NextResponse.json(
      { ok: false, error: "UTR must be a valid 12-digit UPI transaction ID." },
      { status: 400 },
    );
  }

  const plan = PRO_PLANS[planId];
  const created = await createPendingPaymentInMongo({
    userId: user.mongoId || user.id,
    userUuid: user.id,
    userEmail: user.email,
    planId: plan.id,
    amount: plan.amount,
    utr,
  });

  if (created.duplicate) {
    return NextResponse.json(
      {
        ok: false,
        error: "This 12-digit UTR has already been submitted.",
      },
      { status: 409 },
    );
  }

  if (!created.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "Could not save your payment submission. Please try again.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    payment: created.payment,
    telegramStartId: user.mongoId || user.id,
    telegramConnected: Boolean(user.telegramChatId),
    message:
      "Payment received for verification! Your Pro access will be activated within 1–2 hours.",
  });
}
