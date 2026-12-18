import { NextRequest, NextResponse } from "next/server";
import { formatJobDate } from "@/data/jobs";
import { requireAdminSession } from "@/lib/admin-auth";
import { sanitizeField } from "@/lib/api-utils";
import { approvePaymentInMongo } from "@/lib/mongodb";
import { PRO_PLANS } from "@/lib/pro";
import { SITE_CONFIG } from "@/lib/site";
import { escapeTelegramHtml, sendTelegramMessage } from "@/lib/telegram";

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

  const result = await approvePaymentInMongo(paymentId);
  if (!result.ok || !result.payment || !result.user) {
    return NextResponse.json(
      { ok: false, error: result.error || "Could not approve payment." },
      { status: 400 },
    );
  }

  let telegramNotified = false;
  if (result.user.telegramChatId) {
    const plan = PRO_PLANS[result.payment.planId];
    const expiryDate = result.user.proExpiresAt
      ? formatJobDate(result.user.proExpiresAt.slice(0, 10))
      : "";
    const dmResult = await sendTelegramMessage(
      result.user.telegramChatId,
      [
        `<b>HingedOut Pro Activated!</b>`,
        ``,
        `Your <b>${escapeTelegramHtml(plan.name)}</b> (₹${plan.amount}) is now active${
          expiryDate ? ` until <b>${escapeTelegramHtml(expiryDate)}</b>` : ""
        }.`,
        `You now have full access to Pro-exclusive roles, HR contacts, and instant Telegram alerts.`,
        ``,
        `<a href="${SITE_CONFIG.url}/account">Open Your Pro Account →</a>`,
      ].join("\n"),
    );
    telegramNotified = dmResult.ok;
  }

  return NextResponse.json({
    ok: true,
    payment: result.payment,
    telegramNotified,
  });
}
