import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { connectUserTelegramInMongo } from "@/lib/mongodb";
import { isUserPro } from "@/lib/pro";
import { sendTelegramMessage } from "@/lib/telegram";

export async function POST(request: NextRequest) {
  const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
  const headerSecret = request.headers
    .get("x-telegram-bot-api-secret-token")
    ?.trim();

  if (!expectedSecret || headerSecret !== expectedSecret) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized webhook request." },
      { status: 401 },
    );
  }

  try {
    const body = (await request.json()) as {
      message?: {
        text?: string;
        chat?: { id?: number | string };
      };
    };

    const text = body.message?.text?.trim() || "";
    const rawChatId = body.message?.chat?.id;
    const chatId =
      rawChatId !== undefined && rawChatId !== null ? String(rawChatId) : "";

    if (chatId && text.startsWith("/start ")) {
      const userId = text.slice("/start ".length).trim();

      if (ObjectId.isValid(userId)) {
        const updatedUser = await connectUserTelegramInMongo(userId, chatId);
        if (updatedUser) {
          const replyText = isUserPro(updatedUser)
            ? "You're connected! You'll now receive instant HingedOut Pro job alerts right here."
            : "Your Telegram is linked! Once your HingedOut Pro payment (12-digit UTR) is verified & approved, you'll receive an activation message and instant job alerts right here.";
          await sendTelegramMessage(chatId, replyText);
        } else {
          await sendTelegramMessage(
            chatId,
            "We couldn't find that HingedOut account. Please open your Account page on hingeout.com and try the link again.",
          );
        }
      } else {
        await sendTelegramMessage(
          chatId,
          "Invalid connection link. Please click <b>Enable Instant Telegram Alerts</b> from your HingedOut Account page.",
        );
      }
    } else if (chatId && text === "/start") {
      await sendTelegramMessage(
        chatId,
        "Welcome to HingedOut Pro! To link your account, sign in on hingeout.com/account and click <b>Enable Instant Telegram Alerts</b>.",
      );
    }
  } catch (error) {
    console.error("[telegram/webhook] Error handling update:", error);
  }

  // Always return 200 to prevent Telegram webhook retry loops.
  return NextResponse.json({ ok: true });
}
