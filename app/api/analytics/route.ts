import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import {
  getLocalTrackingEvents,
  summarizeTrackingEvents,
  type TimeframeKey,
  type TrackingEventRecord,
} from "@/lib/analytics";
import {
  getEarlyAccessSignupsFromMongo,
  getNewsletterSubscribersFromMongo,
  getTrackingEventsFromMongo,
  isMongoConfigured,
} from "@/lib/mongodb";

const VALID_TIMEFRAMES = new Set<TimeframeKey>(["7d", "30d", "all"]);

function normalizeRow(raw: Record<string, unknown>): TrackingEventRecord {
  const str = (key: string) =>
    typeof raw[key] === "string" ? raw[key].trim() : String(raw[key] ?? "");

  return {
    timestamp: str("timestamp"),
    event: str("event"),
    slug: str("slug"),
    jobTitle: str("jobTitle"),
    company: str("company"),
    label: str("label"),
    targetUrl: str("targetUrl"),
    ref: str("ref"),
    utmMedium: str("utmMedium"),
    utmCampaign: str("utmCampaign"),
    referrer: str("referrer"),
    path: str("path"),
    userAgent: str("userAgent"),
    visitorId: str("visitorId"),
  };
}

export async function GET(request: NextRequest) {
  const admin = await requireAdminSession();
  if (!admin.authorized) {
    return NextResponse.json(
      {
        ok: false,
        locked: true,
        error: admin.error,
      },
      { status: admin.status },
    );
  }

  const rawRange = request.nextUrl.searchParams.get("range") as TimeframeKey | null;
  const timeframe: TimeframeKey =
    rawRange && VALID_TIMEFRAMES.has(rawRange) ? rawRange : "30d";

  if (isMongoConfigured()) {
    const [mongoEvents, signupsSummary, newsletterSummary] = await Promise.all([
      getTrackingEventsFromMongo(2500),
      getEarlyAccessSignupsFromMongo(50),
      getNewsletterSubscribersFromMongo(50),
    ]);
    if (mongoEvents !== null) {
      const summary = summarizeTrackingEvents(mongoEvents, timeframe);
      return NextResponse.json({
        ok: true,
        source: "mongodb",
        needsWebhookSetup: false,
        needsDoGetSetup: false,
        summary,
        signupsSummary,
        newsletterSummary,
      });
    }
  }

  const webhookUrl = process.env.GOOGLE_SHEET_TRACKING_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    const localSummary = summarizeTrackingEvents(
      getLocalTrackingEvents(),
      timeframe
    );
    return NextResponse.json({
      ok: true,
      source: "local",
      needsWebhookSetup: true,
      needsDoGetSetup: false,
      summary: localSummary,
    });
  }

  try {
    const url = new URL(webhookUrl);
    url.searchParams.set("action", "analytics");
    url.searchParams.set("limit", "2500");

    const sheetResponse = await fetch(url.toString(), {
      method: "GET",
      redirect: "follow",
      cache: "no-store",
    });

    const contentType = sheetResponse.headers.get("content-type") ?? "";
    const text = await sheetResponse.text();

    // Google Apps Script returns an HTML page when doGet() is missing.
    if (!sheetResponse.ok || !contentType.includes("application/json")) {
      const localSummary = summarizeTrackingEvents(
        getLocalTrackingEvents(),
        timeframe
      );
      return NextResponse.json({
        ok: true,
        source: "local",
        needsWebhookSetup: false,
        needsDoGetSetup: true,
        summary: localSummary,
      });
    }

    const parsed = JSON.parse(text) as {
      ok?: boolean;
      rows?: Array<Record<string, unknown>>;
      events?: Array<Record<string, unknown>>;
    };

    const rawList = Array.isArray(parsed.rows)
      ? parsed.rows
      : Array.isArray(parsed.events)
        ? parsed.events
        : [];

    const normalized = rawList.map(normalizeRow);
    const summary = summarizeTrackingEvents(normalized, timeframe);

    return NextResponse.json({
      ok: true,
      source: "google_sheet",
      needsWebhookSetup: false,
      needsDoGetSetup: false,
      summary,
    });
  } catch (error) {
    console.error("[analytics] Failed to read Google Sheet:", error);
    const localSummary = summarizeTrackingEvents(
      getLocalTrackingEvents(),
      timeframe
    );
    return NextResponse.json({
      ok: true,
      source: "local",
      needsWebhookSetup: false,
      needsDoGetSetup: true,
      summary: localSummary,
    });
  }
}
