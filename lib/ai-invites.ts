import { ObjectId, type WithId } from "mongodb";
import { getMongoDb } from "@/lib/mongodb";

export type AiInviteAgent = "instinct";
export type AiInviteStatus = "open" | "verified" | "flagged";

export interface AiInviteLinkDocument {
  url: string;
  agent: AiInviteAgent;
  status: AiInviteStatus;
  flags: number;
  createdAt: string;
  claimedAt: string | null;
}

export interface AiInviteLinkRecord extends AiInviteLinkDocument {
  id: string;
}

export interface AiInvitePoolCounts {
  open: number;
  verified: number;
  flagged: number;
  available: number;
  linksShared: number;
  waitlist: number;
}

export interface AiInvitePoolResponse {
  counts: AiInvitePoolCounts;
  nextInvite: AiInviteLinkRecord | null;
  dbAvailable: boolean;
}

export interface AiWaitlistDocument {
  email: string;
  agent: AiInviteAgent;
  createdAt: string;
}

function normalizeInviteDoc(
  doc: WithId<AiInviteLinkDocument>,
): AiInviteLinkRecord {
  return {
    id: doc._id.toHexString(),
    url: doc.url,
    agent: doc.agent,
    status: doc.status,
    flags: typeof doc.flags === "number" ? doc.flags : 0,
    createdAt: doc.createdAt,
    claimedAt: doc.claimedAt ?? null,
  };
}

export function validateInstinctInviteUrl(
  rawUrl: string,
): { ok: true; normalizedUrl: string } | { ok: false; error: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { ok: false, error: "Please paste an Instinct invite URL." };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      ok: false,
      error: "Please enter a valid https:// Instinct invite link.",
    };
  }

  if (parsed.protocol !== "https:") {
    return {
      ok: false,
      error: "Invite links must use https://.",
    };
  }

  const host = parsed.hostname.toLowerCase();
  const isInstinctHost =
    host === "instinct.ai" ||
    host.endsWith(".instinct.ai") ||
    host.includes("instinct");

  if (!isInstinctHost) {
    return {
      ok: false,
      error: "Please submit an official https:// Instinct AI invite link.",
    };
  }

  const hasInviteToken =
    parsed.pathname.replaceAll("/", "").length > 0 ||
    parsed.search.length > 1;
  if (!hasInviteToken) {
    return {
      ok: false,
      error: "Include the full invite path or token from your share link.",
    };
  }

  parsed.hash = "";
  return { ok: true, normalizedUrl: parsed.toString() };
}

export async function getInstinctInvitePool({
  claim = false,
}: {
  claim?: boolean;
} = {}): Promise<AiInvitePoolResponse> {
  const empty: AiInvitePoolResponse = {
    counts: {
      open: 0,
      verified: 0,
      flagged: 0,
      available: 0,
      linksShared: 0,
      waitlist: 0,
    },
    nextInvite: null,
    dbAvailable: false,
  };

  try {
    const db = await getMongoDb();
    if (!db) return empty;

    const col = db.collection<AiInviteLinkDocument>("AiInviteLink");
    const waitlistCol = db.collection<AiWaitlistDocument>("AiWaitlist");

    const [
      openCount,
      verifiedCount,
      flaggedCount,
      totalSharedCount,
      waitlistCount,
      candidates,
    ] = await Promise.all([
      col.countDocuments({
        agent: "instinct",
        status: "open",
        flags: { $lt: 2 },
      }),
      col.countDocuments({
        agent: "instinct",
        status: "verified",
        flags: { $lt: 2 },
      }),
      col.countDocuments({
        agent: "instinct",
        $or: [{ status: "flagged" }, { flags: { $gte: 2 } }],
      }),
      col.countDocuments({
        agent: "instinct",
      }),
      waitlistCol.countDocuments({
        agent: "instinct",
      }),
      col
        .find({
          agent: "instinct",
          status: { $in: ["open", "verified"] },
          flags: { $lt: 2 },
        })
        .sort({ claimedAt: 1, createdAt: 1 })
        .limit(20)
        .toArray(),
    ]);

    const selectedDoc =
      candidates.find((item) => item.status === "open") ??
      candidates[0] ??
      null;

    let finalDoc = selectedDoc;
    if (claim && selectedDoc) {
      const nowIso = new Date().toISOString();
      const updated = await col.findOneAndUpdate(
        { _id: selectedDoc._id, flags: { $lt: 2 } },
        { $set: { claimedAt: nowIso } },
        { returnDocument: "after" },
      );
      if (updated) {
        finalDoc = updated;
      }
    }

    return {
      counts: {
        open: openCount,
        verified: verifiedCount,
        flagged: flaggedCount,
        available: openCount + verifiedCount,
        linksShared: totalSharedCount,
        waitlist: waitlistCount,
      },
      nextInvite: finalDoc ? normalizeInviteDoc(finalDoc) : null,
      dbAvailable: true,
    };
  } catch (error) {
    console.error("[ai-invites] Failed to query Instinct invite pool:", error);
    return empty;
  }
}

export async function addInstinctInviteToPool(rawUrl: string): Promise<{
  ok: boolean;
  status: number;
  error?: string;
  invite?: AiInviteLinkRecord;
}> {
  const validation = validateInstinctInviteUrl(rawUrl);
  if (!validation.ok) {
    return { ok: false, status: 400, error: validation.error };
  }

  try {
    const db = await getMongoDb();
    if (!db) {
      return {
        ok: false,
        status: 503,
        error: "Invite pool database is temporarily unavailable.",
      };
    }

    const col = db.collection<AiInviteLinkDocument>("AiInviteLink");
    const doc: AiInviteLinkDocument = {
      url: validation.normalizedUrl,
      agent: "instinct",
      status: "open",
      flags: 0,
      createdAt: new Date().toISOString(),
      claimedAt: null,
    };

    const result = await col.insertOne(doc);
    return {
      ok: true,
      status: 201,
      invite: {
        id: result.insertedId.toHexString(),
        ...doc,
      },
    };
  } catch (error) {
    const err = error as { code?: number };
    if (err?.code === 11000) {
      return {
        ok: false,
        status: 409,
        error: "That invite link is already in the community pool.",
      };
    }
    console.error("[ai-invites] Failed to insert invite link:", error);
    return {
      ok: false,
      status: 500,
      error: "Could not save your invite link. Please try again.",
    };
  }
}

export async function updateInstinctInviteStatus(
  id: string,
  action: "verified" | "flagged",
): Promise<{
  ok: boolean;
  status: number;
  error?: string;
  invite?: AiInviteLinkRecord;
  autoHidden?: boolean;
}> {
  if (!ObjectId.isValid(id)) {
    return { ok: false, status: 400, error: "Invalid invite ID." };
  }

  try {
    const db = await getMongoDb();
    if (!db) {
      return {
        ok: false,
        status: 503,
        error: "Invite pool database is temporarily unavailable.",
      };
    }

    const col = db.collection<AiInviteLinkDocument>("AiInviteLink");
    const objectId = new ObjectId(id);

    if (action === "verified") {
      const updated = await col.findOneAndUpdate(
        { _id: objectId, agent: "instinct" },
        {
          $set: {
            status: "verified",
            flags: 0,
            claimedAt: new Date().toISOString(),
          },
        },
        { returnDocument: "after" },
      );
      if (!updated) {
        return { ok: false, status: 404, error: "Invite link not found." };
      }
      return {
        ok: true,
        status: 200,
        invite: normalizeInviteDoc(updated),
        autoHidden: false,
      };
    }

    const incremented = await col.findOneAndUpdate(
      { _id: objectId, agent: "instinct" },
      { $inc: { flags: 1 } },
      { returnDocument: "after" },
    );

    if (!incremented) {
      return { ok: false, status: 404, error: "Invite link not found." };
    }

    let finalDoc = incremented;
    const shouldHide = (incremented.flags ?? 0) >= 2;
    if (shouldHide && incremented.status !== "flagged") {
      const flaggedDoc = await col.findOneAndUpdate(
        { _id: objectId },
        { $set: { status: "flagged" } },
        { returnDocument: "after" },
      );
      if (flaggedDoc) {
        finalDoc = flaggedDoc;
      }
    }

    return {
      ok: true,
      status: 200,
      invite: normalizeInviteDoc(finalDoc),
      autoHidden: shouldHide,
    };
  } catch (error) {
    console.error("[ai-invites] Failed to update invite status:", error);
    return {
      ok: false,
      status: 500,
      error: "Could not update invite link status.",
    };
  }
}

export async function joinInstinctWaitlist(rawEmail: string): Promise<{
  ok: boolean;
  status: number;
  alreadyJoined?: boolean;
  message?: string;
  error?: string;
}> {
  const email = rawEmail.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, status: 400, error: "Please enter a valid email." };
  }

  try {
    const db = await getMongoDb();
    if (!db) {
      return {
        ok: false,
        status: 503,
        error: "Waitlist database is temporarily unavailable.",
      };
    }

    const col = db.collection<AiWaitlistDocument>("AiWaitlist");
    await col.insertOne({
      email,
      agent: "instinct",
      createdAt: new Date().toISOString(),
    });

    return {
      ok: true,
      status: 201,
      alreadyJoined: false,
      message:
        "You're on the list! We'll email you when a fresh Instinct invite link drops.",
    };
  } catch (error) {
    const err = error as { code?: number };
    if (err?.code === 11000) {
      return {
        ok: true,
        status: 200,
        alreadyJoined: true,
        message:
          "You're already on the waitlist — we'll notify you as soon as a fresh Instinct invite link drops.",
      };
    }
    console.error("[ai-invites] Failed to save waitlist email:", error);
    return {
      ok: false,
      status: 500,
      error: "Could not join waitlist right now. Please try again.",
    };
  }
}

export interface SiteVisitorMetrics {
  weeklyVisitors: number;
  monthlyVisitors: number;
  weeklyVisits: number;
  monthlyVisits: number;
  dbAvailable: boolean;
}

export async function getSiteVisitorMetrics(): Promise<SiteVisitorMetrics> {
  const empty: SiteVisitorMetrics = {
    weeklyVisitors: 0,
    monthlyVisitors: 0,
    weeklyVisits: 0,
    monthlyVisits: 0,
    dbAvailable: false,
  };

  try {
    const db = await getMongoDb();
    if (!db) return empty;

    const nowMs = Date.now();
    const sevenDaysIso = new Date(nowMs - 7 * 24 * 60 * 60 * 1000).toISOString();
    const thirtyDaysIso = new Date(
      nowMs - 30 * 24 * 60 * 60 * 1000,
    ).toISOString();

    const col = db.collection("tracking_events");
    const visitEvents = ["page_view", "job_view"];

    const [weeklyIds, monthlyIds, weeklyCount, monthlyCount] =
      await Promise.all([
        col.distinct("visitorId", {
          event: { $in: visitEvents },
          timestamp: { $gte: sevenDaysIso },
          visitorId: { $type: "string", $ne: "" },
        }),
        col.distinct("visitorId", {
          event: { $in: visitEvents },
          timestamp: { $gte: thirtyDaysIso },
          visitorId: { $type: "string", $ne: "" },
        }),
        col.countDocuments({
          event: { $in: visitEvents },
          timestamp: { $gte: sevenDaysIso },
        }),
        col.countDocuments({
          event: { $in: visitEvents },
          timestamp: { $gte: thirtyDaysIso },
        }),
      ]);

    return {
      weeklyVisitors: weeklyIds.length > 0 ? weeklyIds.length : weeklyCount,
      monthlyVisitors:
        monthlyIds.length > 0 ? monthlyIds.length : monthlyCount,
      weeklyVisits: weeklyCount,
      monthlyVisits: monthlyCount,
      dbAvailable: true,
    };
  } catch (error) {
    console.error("[ai-invites] Failed to query site visitor metrics:", error);
    return empty;
  }
}

export type AiFeedAgent =
  | "Instinct AI"
  | "ChatGPT Dots"
  | "Claude Duet"
  | "Meta Muse";

export interface AiFeedPostDocument {
  title: string;
  agent: AiFeedAgent;
  category: string;
  body: string;
  authorName: string;
  handle: string;
  sourceUrl?: string;
  createdAt: string;
}

export interface AiFeedPostRecord extends AiFeedPostDocument {
  id: string;
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

export async function resolveTweetOembed(rawUrl: string): Promise<{
  ok: true;
  authorName: string;
  handle: string;
  body: string;
  sourceUrl: string;
} | null> {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (
    parsed.protocol !== "https:" ||
    (!host.endsWith("x.com") && !host.endsWith("twitter.com")) ||
    !parsed.pathname.includes("/status/")
  ) {
    return null;
  }

  try {
    const endpoint = `https://publish.twitter.com/oembed?url=${encodeURIComponent(
      parsed.toString(),
    )}&omit_script=true&dnt=true`;
    const response = await fetch(endpoint, {
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return null;

    const data = (await response.json()) as {
      author_name?: string;
      author_url?: string;
      html?: string;
    };

    const rawParagraph =
      data.html?.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? "";
    const body = stripHtmlTags(rawParagraph);
    if (!body) return null;

    const handleSlug = data.author_url
      ? new URL(data.author_url).pathname.replaceAll("/", "").trim()
      : "";
    const handle = handleSlug ? `@${handleSlug}` : "@x_user";

    return {
      ok: true,
      authorName: (data.author_name || handleSlug || "X Creator").trim(),
      handle,
      body: body.slice(0, 1200),
      sourceUrl: parsed.toString(),
    };
  } catch {
    return null;
  }
}

export async function getCommunityFeedPosts(
  limit = 20,
): Promise<AiFeedPostRecord[]> {
  try {
    const db = await getMongoDb();
    if (!db) return [];

    const docs = await db
      .collection<AiFeedPostDocument>("AiFeedPost")
      .find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    return docs.map((doc) => ({
      id: doc._id.toHexString(),
      title: doc.title,
      agent: doc.agent,
      category: doc.category,
      body: doc.body,
      authorName: doc.authorName,
      handle: doc.handle,
      sourceUrl: doc.sourceUrl,
      createdAt: doc.createdAt,
    }));
  } catch (error) {
    console.error("[ai-feed] Failed to load community posts:", error);
    return [];
  }
}

export async function createCommunityFeedPost(input: {
  title: string;
  agent: string;
  category: string;
  body: string;
  handle?: string;
  tweetUrl?: string;
}): Promise<{
  ok: boolean;
  status: number;
  error?: string;
  post?: AiFeedPostRecord;
}> {
  const tweetData = input.tweetUrl
    ? await resolveTweetOembed(input.tweetUrl)
    : null;

  const title = (
    input.title.trim() ||
    (tweetData ? `${tweetData.authorName} on ${input.agent}` : "")
  ).slice(0, 120);
  const body = (input.body.trim() || tweetData?.body || "").slice(0, 1200);
  const category = input.category.trim().slice(0, 60) || "Workflow";
  const rawHandle = (input.handle || "").trim().slice(0, 48);

  if (title.length < 4 || body.length < 12) {
    return {
      ok: false,
      status: 400,
      error:
        "Please include a title + prompt, or paste a valid public x.com/.../status/... link.",
    };
  }

  const validAgents: AiFeedAgent[] = [
    "Instinct AI",
    "ChatGPT Dots",
    "Claude Duet",
    "Meta Muse",
  ];
  const agent: AiFeedAgent = validAgents.includes(input.agent as AiFeedAgent)
    ? (input.agent as AiFeedAgent)
    : "ChatGPT Dots";

  const cleanHandle = tweetData
    ? tweetData.handle
    : rawHandle
      ? rawHandle.startsWith("@")
        ? rawHandle
        : `@${rawHandle}`
      : "@community";
  const authorName = tweetData
    ? tweetData.authorName
    : rawHandle
      ? cleanHandle.replace(/^@/, "")
      : "Community Member";

  try {
    const db = await getMongoDb();
    if (!db) {
      return {
        ok: false,
        status: 503,
        error: "Community database is temporarily unavailable.",
      };
    }

    const doc: AiFeedPostDocument = {
      title,
      agent,
      category,
      body,
      authorName,
      handle: cleanHandle,
      ...(tweetData?.sourceUrl ? { sourceUrl: tweetData.sourceUrl } : {}),
      createdAt: new Date().toISOString(),
    };

    const result = await db
      .collection<AiFeedPostDocument>("AiFeedPost")
      .insertOne(doc);

    return {
      ok: true,
      status: 201,
      post: {
        id: result.insertedId.toHexString(),
        ...doc,
      },
    };
  } catch (error) {
    console.error("[ai-feed] Failed to insert community post:", error);
    return {
      ok: false,
      status: 500,
      error: "Could not publish workflow right now.",
    };
  }
}
