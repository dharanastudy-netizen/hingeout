import { NextRequest, NextResponse } from "next/server";
import type { Job } from "@/data/jobs";
import { isAdminOrCronRequest } from "@/lib/admin-auth";
import { getJobByIdOrSlugFromStore } from "@/lib/jobs-store";
import {
  clearTelegramChatIdByChatId,
  findUnbroadcastedProJobsSince,
  getActiveProTelegramSubscribers,
  markJobsTelegramBroadcasted,
} from "@/lib/mongodb";
import { formatProJobTelegramHtml, sendTelegramMessage } from "@/lib/telegram";

const TELEGRAM_THROTTLE_MS = 50;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(request: NextRequest) {
  const authorized = await isAdminOrCronRequest(request);
  if (!authorized) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 },
    );
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    // Allow empty body when triggered with default batch behavior
  }

  const rawJobId = typeof body.jobId === "string" ? body.jobId.trim() : "";
  const rawSinceHours =
    typeof body.sinceHours === "number" && Number.isFinite(body.sinceHours)
      ? Math.max(1, Math.min(168, body.sinceHours))
      : 12;

  let jobsToBroadcast: Job[] = [];

  if (rawJobId) {
    const job = await getJobByIdOrSlugFromStore(rawJobId);
    if (!job) {
      return NextResponse.json(
        { ok: false, error: "Job not found." },
        { status: 404 },
      );
    }
    jobsToBroadcast = [job];
  } else {
    jobsToBroadcast = await findUnbroadcastedProJobsSince(rawSinceHours);
  }

  if (jobsToBroadcast.length === 0) {
    return NextResponse.json({
      ok: true,
      jobsCount: 0,
      subscribersCount: 0,
      sentCount: 0,
      failedCount: 0,
      clearedBlockedCount: 0,
      message: "No unbroadcasted Pro jobs found in this window.",
    });
  }

  const subscribers = await getActiveProTelegramSubscribers();
  const blockedChatIds = new Set<string>();
  let sentCount = 0;
  let failedCount = 0;

  for (const job of jobsToBroadcast) {
    const htmlMessage = formatProJobTelegramHtml(job);

    for (const sub of subscribers) {
      if (blockedChatIds.has(sub.telegramChatId)) continue;

      const result = await sendTelegramMessage(sub.telegramChatId, htmlMessage);
      if (result.ok) {
        sentCount += 1;
      } else if (result.status === 403) {
        blockedChatIds.add(sub.telegramChatId);
        await clearTelegramChatIdByChatId(sub.telegramChatId);
      } else {
        failedCount += 1;
      }

      await sleep(TELEGRAM_THROTTLE_MS);
    }
  }

  const broadcastedIds = jobsToBroadcast
    .map((job) => job.id)
    .filter((id): id is string => Boolean(id));
  await markJobsTelegramBroadcasted(broadcastedIds);

  return NextResponse.json({
    ok: true,
    jobsCount: jobsToBroadcast.length,
    subscribersCount: subscribers.length,
    sentCount,
    failedCount,
    clearedBlockedCount: blockedChatIds.size,
  });
}
