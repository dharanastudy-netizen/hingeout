import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createRateLimiter, getClientIp, sanitizeField } from "@/lib/api-utils";
import { sendPasswordResetEmail } from "@/lib/email";
import {
  isMongoConfigured,
  setUserPasswordResetTokenInMongo,
} from "@/lib/mongodb";
import { SITE_CONFIG } from "@/lib/site";

const isRateLimited = createRateLimiter(15 * 60 * 1000, 6);
const RESET_TTL_MS = 30 * 60 * 1000;

export async function POST(request: NextRequest) {
  const now = Date.now();
  const rateCheck = isRateLimited(getClientIp(request), now);
  if (rateCheck.limited) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many reset requests. Please wait a few minutes.",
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

  const email = sanitizeField(body.email, 160).toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured on the server." },
      { status: 500 },
    );
  }

  const rawToken = randomBytes(32).toString("hex");
  const tokenHash = createHash("sha256").update(rawToken).digest("hex");
  const expiresAtIso = new Date(now + RESET_TTL_MS).toISOString();

  const updatedUser = await setUserPasswordResetTokenInMongo(
    email,
    tokenHash,
    expiresAtIso,
  );

  if (updatedUser) {
    const origin = request.nextUrl.origin || SITE_CONFIG.url;
    const resetUrl = `${origin}/reset-password?token=${encodeURIComponent(
      rawToken,
    )}`;
    const sent = await sendPasswordResetEmail({
      toEmail: updatedUser.email,
      toName: updatedUser.name,
      resetUrl,
    });
    if (!sent.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not send reset email right now. Please try again shortly.",
        },
        { status: 502 },
      );
    }
  }

  // Generic success response prevents email enumeration.
  return NextResponse.json({
    ok: true,
    message:
      "If an account exists for that email, a password reset link has been sent (valid for 30 minutes).",
  });
}
