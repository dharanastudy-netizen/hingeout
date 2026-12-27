import type { Job } from "@/data/jobs";
import { SITE_CONFIG } from "@/lib/site";

export function escapeTelegramHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function sendTelegramMessage(
  chatId: string,
  htmlText: string,
): Promise<{ ok: boolean; status: number }> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) {
    console.warn("[telegram] TELEGRAM_BOT_TOKEN is not configured.");
    return { ok: false, status: 500 };
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: htmlText,
          parse_mode: "HTML",
          disable_web_page_preview: false,
        }),
      },
    );

    return { ok: response.ok, status: response.status };
  } catch (error) {
    console.error("[telegram] Failed to send message:", error);
    return { ok: false, status: 502 };
  }
}

export function formatProJobTelegramHtml(
  job: Job,
  deliveryId?: string,
): string {
  const jobPathId = job.id || job.slug;
  const baseUrl = `${SITE_CONFIG.url}/jobs/${jobPathId}`;
  const url = deliveryId
    ? `${baseUrl}?tg=${encodeURIComponent(deliveryId)}`
    : baseUrl;
  const batches =
    job.eligibleBatches && job.eligibleBatches.length > 0
      ? job.eligibleBatches.join(", ")
      : job.level;

  const lines = [
    `<b>HingeOut Pro Alert</b>`,
    ``,
    `<b>Company:</b> ${escapeTelegramHtml(job.company)}`,
    `<b>Role:</b> ${escapeTelegramHtml(job.title)}`,
    `<b>Eligible Batches:</b> ${escapeTelegramHtml(batches)}`,
  ];

  if (job.salary) {
    lines.push(`<b>Stipend / CTC:</b> ${escapeTelegramHtml(job.salary)}`);
  }

  lines.push(`<b>Location:</b> ${escapeTelegramHtml(job.location)}`);
  lines.push(``);
  lines.push(
    `<a href="${escapeTelegramHtml(url)}">View &amp; Apply on HingeOut →</a>`,
  );

  return lines.join("\n");
}
