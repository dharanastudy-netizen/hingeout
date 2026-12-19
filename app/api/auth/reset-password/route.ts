import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  attachUserSessionCookie,
  hashPassword,
  toPublicUserProfile,
} from "@/lib/auth";
import { createRateLimiter, getClientIp, sanitizeField } from "@/lib/api-utils";
import {
  isMongoConfigured,
  resetUserPasswordByTokenInMongo,
} from "@/lib/mongodb";

const isRateLimited = createRateLimiter(15 * 60 * 1000, 10);

export async function POST(request: NextRequest) {
  const now = Date.now();
  const rateCheck = isRateLimited(getClientIp(request), now);
  if (rateCheck.limited) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many attempts. Please wait a few minutes.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateCheck.retryAfterSec) },
      },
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

  const rawToken = sanitizeField(body.token, 128);
  const password = typeof body.password === "string" ? body.password : "";

  if (!rawToken || !/^[a-f0-9]{64}$/i.test(rawToken)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Reset link is invalid or incomplete. Please request a new one.",
      },
      { status: 400 },
    );
  }

  if (password.length < 8 || password.length > 128) {
    return NextResponse.json(
      { ok: false, error: "Password must be between 8 and 128 characters." },
      { status: 400 },
    );
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured on the server." },
      { status: 500 },
    );
  }

  const tokenHash = createHash("sha256").update(rawToken).digest("hex");
  const newPasswordHash = hashPassword(password);
  const result = await resetUserPasswordByTokenInMongo(
    tokenHash,
    newPasswordHash,
    new Date(now).toISOString(),
  );

  if (!result.ok || !result.user) {
    return NextResponse.json(
      {
        ok: false,
        error:
          result.error ||
          "Reset link is invalid or has expired. Please request a new one.",
      },
      { status: 400 },
    );
  }

  const response = NextResponse.json({
    ok: true,
    user: toPublicUserProfile(result.user),
    message: "Your password has been updated and you are now signed in.",
  });
  attachUserSessionCookie(response, result.user.id, result.user.email);
  return response;
}
