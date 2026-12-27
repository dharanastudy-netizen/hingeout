import {
  type Collection,
  type Db,
  MongoClient,
  ObjectId,
  type WithId,
} from "mongodb";
import type { Job } from "@/data/jobs";
import type { TrackingEventRecord } from "@/lib/analytics";
import type {
  ApplicationStatus,
  StoredUserRecord,
  TrackedJobApplication,
} from "@/lib/auth";
import type {
  NewsletterFieldKey,
  NewsletterRolePreference,
} from "@/lib/newsletter";
import { PRO_PLANS, type ProPlanId } from "@/lib/pro";

export type PaymentStatus = "pending" | "approved" | "rejected";
export type TelegramDeliveryStatus = "delivered" | "blocked" | "failed";

export interface MongoTelegramDeliveryRecord {
  id?: string;
  jobSlug: string;
  jobTitle: string;
  company: string;
  userEmail: string;
  status: TelegramDeliveryStatus;
  sentAt: string;
  clickedAt?: string;
}

interface MongoTelegramDeliveryDoc {
  _id?: ObjectId;
  jobSlug: string;
  jobTitle: string;
  company: string;
  userEmail: string;
  status: TelegramDeliveryStatus;
  sentAt: Date;
  clickedAt?: string;
}

export interface TelegramBotMonitorData {
  stats: {
    totalConnectedUsers: number;
    activeProConnected: number;
    activeProTotal: number;
    freeConnected: number;
    delivered30d: number;
    clicked30d: number;
    blockedOrFailed30d: number;
  };
  users: Array<{
    email: string;
    isProActive: boolean;
    proExpiresAt: string | null;
    telegramConnected: boolean;
  }>;
  deliveries: MongoTelegramDeliveryRecord[];
}

export interface MongoPaymentRecord {
  id?: string;
  userId: string; // Stored as MongoDB _id hex string
  userUuid?: string;
  userEmail: string;
  planId: ProPlanId;
  amount: 99 | 249;
  utr: string;
  status: PaymentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface MongoJobDocument extends Omit<Job, "id"> {
  isPremium: boolean;
  hrContact?: string;
  eligibleBatches: string[];
  telegramBroadcasted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MongoEarlyAccessRecord {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  yearOfStudy: string;
  interest: string;
  message: string;
  submittedAt: string;
  source: string;
}

export interface MongoNewsletterSubscriberRecord {
  email: string;
  name?: string;
  college?: string;
  phone?: string;
  fields: NewsletterFieldKey[];
  rolePreference: NewsletterRolePreference;
  sourceJobSlug: string;
  sourceJobTitle: string;
  sourceCompany: string;
  sourceCategory: string;
  status: "active" | "unsubscribed";
  unsubscribeToken: string;
  createdAt: string;
  updatedAt: string;
}

declare global {
  var __hingeoutMongoClientPromise: Promise<MongoClient> | undefined;
  var __hingeoutMongoIndexesPromise: Promise<void> | undefined;
}

function getMongoUri(): string {
  return process.env.MONGODB_URI?.trim() || "";
}

function getMongoDbName(): string {
  return process.env.MONGODB_DB_NAME?.trim() || "hingeout";
}

export function isMongoConfigured(): boolean {
  return Boolean(getMongoUri());
}

async function getMongoClient(): Promise<MongoClient | null> {
  const uri = getMongoUri();
  if (!uri) return null;

  if (!globalThis.__hingeoutMongoClientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
    globalThis.__hingeoutMongoClientPromise = client.connect().catch((err) => {
      globalThis.__hingeoutMongoClientPromise = undefined;
      throw err;
    });
  }

  return globalThis.__hingeoutMongoClientPromise;
}

async function ensureIndexes(db: Db): Promise<void> {
  if (!globalThis.__hingeoutMongoIndexesPromise) {
    globalThis.__hingeoutMongoIndexesPromise = Promise.all([
      db
        .collection("early_access_signups")
        .createIndexes([
          { key: { submittedAt: -1 } },
          { key: { email: 1, submittedAt: -1 } },
        ]),
      db
        .collection("tracking_events")
        .createIndexes([
          { key: { timestamp: -1 } },
          { key: { event: 1, timestamp: -1 } },
          { key: { slug: 1, timestamp: -1 } },
          { key: { visitorId: 1 } },
        ]),
      db
        .collection("newsletter_subscribers")
        .createIndexes([
          { key: { email: 1 }, unique: true },
          { key: { status: 1, fields: 1 } },
          { key: { updatedAt: -1 } },
          { key: { unsubscribeToken: 1 } },
        ]),
      db
        .collection("users")
        .createIndexes([
          { key: { email: 1 }, unique: true },
          { key: { id: 1 }, unique: true },
          { key: { telegramChatId: 1 } },
          { key: { passwordResetTokenHash: 1 }, sparse: true },
          { key: { updatedAt: -1 } },
        ]),
      db
        .collection("jobs")
        .createIndexes([
          { key: { slug: 1 }, unique: true },
          { key: { postedAt: -1 } },
          { key: { isPremium: 1, telegramBroadcasted: 1 } },
        ]),
      db
        .collection("payments")
        .createIndexes([
          { key: { utr: 1 }, unique: true },
          { key: { status: 1, createdAt: -1 } },
          { key: { userId: 1, createdAt: -1 } },
        ]),
      db
        .collection("AiInviteLink")
        .createIndexes([
          { key: { url: 1 }, unique: true },
          { key: { agent: 1, status: 1, flags: 1, claimedAt: 1, createdAt: 1 } },
        ]),
      db
        .collection("AiWaitlist")
        .createIndexes([
          { key: { email: 1, agent: 1 }, unique: true },
          { key: { createdAt: -1 } },
        ]),
      db
        .collection("AiFeedPost")
        .createIndexes([
          { key: { createdAt: -1 } },
          { key: { agent: 1, createdAt: -1 } },
        ]),
      db
        .collection("telegram_deliveries")
        .createIndexes([
          { key: { sentAt: 1 }, expireAfterSeconds: 30 * 24 * 60 * 60 },
          { key: { status: 1, sentAt: -1 } },
          { key: { jobSlug: 1, sentAt: -1 } },
        ]),
    ])
      .then(() => undefined)
      .catch((err) => {
        globalThis.__hingeoutMongoIndexesPromise = undefined;
        throw err;
      });
  }

  return globalThis.__hingeoutMongoIndexesPromise;
}

export async function getMongoDb(): Promise<Db | null> {
  try {
    const client = await getMongoClient();
    if (!client) return null;
    const db = client.db(getMongoDbName());
    await ensureIndexes(db);
    return db;
  } catch (error) {
    console.error("[mongodb] Failed to get database handle:", error);
    return null;
  }
}

export async function saveEarlyAccessToMongo(
  record: MongoEarlyAccessRecord,
): Promise<boolean> {
  try {
    const db = await getMongoDb();
    if (!db) return false;

    const col: Collection<MongoEarlyAccessRecord> = db.collection(
      "early_access_signups",
    );
    await col.insertOne({ ...record });
    return true;
  } catch (error) {
    console.error("[mongodb] Failed to insert early-access signup:", error);
    return false;
  }
}

export async function saveTrackingEventToMongo(
  record: TrackingEventRecord,
): Promise<boolean> {
  try {
    const db = await getMongoDb();
    if (!db) return false;

    const col: Collection<TrackingEventRecord> =
      db.collection("tracking_events");
    await col.insertOne({ ...record });
    return true;
  } catch (error) {
    console.error("[mongodb] Failed to insert tracking event:", error);
    return false;
  }
}

export async function getTrackingEventsFromMongo(
  limit = 2500,
): Promise<TrackingEventRecord[] | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const docs = await db
      .collection<TrackingEventRecord>("tracking_events")
      .find({}, { projection: { _id: 0 } })
      .sort({ timestamp: -1 })
      .limit(limit)
      .toArray();

    return docs;
  } catch (error) {
    console.error("[mongodb] Failed to query tracking events:", error);
    return null;
  }
}

export interface EarlyAccessSignupsSummary {
  totalSignups: number;
  recentSignups: MongoEarlyAccessRecord[];
}

export async function getEarlyAccessSignupsFromMongo(
  limit = 50,
): Promise<EarlyAccessSignupsSummary | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const col = db.collection<MongoEarlyAccessRecord>("early_access_signups");
    const [totalSignups, recentSignups] = await Promise.all([
      col.countDocuments(),
      col
        .find({}, { projection: { _id: 0 } })
        .sort({ submittedAt: -1 })
        .limit(limit)
        .toArray(),
    ]);

    return {
      totalSignups,
      recentSignups,
    };
  } catch (error) {
    console.error("[mongodb] Failed to query early-access signups:", error);
    return null;
  }
}

export interface UpsertNewsletterInput {
  email: string;
  name?: string;
  college?: string;
  phone?: string;
  fields: NewsletterFieldKey[];
  rolePreference: NewsletterRolePreference;
  sourceJobSlug: string;
  sourceJobTitle: string;
  sourceCompany: string;
  sourceCategory: string;
  unsubscribeToken: string;
  nowIso: string;
}

export async function saveNewsletterSubscriberToMongo(
  input: UpsertNewsletterInput,
): Promise<{ saved: boolean; isNew: boolean }> {
  try {
    const db = await getMongoDb();
    if (!db) return { saved: false, isNew: false };

    const col = db.collection<MongoNewsletterSubscriberRecord>(
      "newsletter_subscribers",
    );

    const setFields: Partial<MongoNewsletterSubscriberRecord> = {
      rolePreference: input.rolePreference,
      sourceJobSlug: input.sourceJobSlug,
      sourceJobTitle: input.sourceJobTitle,
      sourceCompany: input.sourceCompany,
      sourceCategory: input.sourceCategory,
      status: "active",
      updatedAt: input.nowIso,
    };

    if (input.name) setFields.name = input.name;
    if (input.college) setFields.college = input.college;
    if (input.phone) setFields.phone = input.phone;

    const result = await col.updateOne(
      { email: input.email },
      {
        $addToSet: {
          fields: { $each: input.fields },
        },
        $set: setFields,
        $setOnInsert: {
          email: input.email,
          unsubscribeToken: input.unsubscribeToken,
          createdAt: input.nowIso,
        },
      },
      { upsert: true },
    );

    return {
      saved: true,
      isNew: result.upsertedCount > 0,
    };
  } catch (error) {
    console.error("[mongodb] Failed to upsert newsletter subscriber:", error);
    return { saved: false, isNew: false };
  }
}

export async function unsubscribeNewsletterByToken(
  token: string,
): Promise<boolean> {
  try {
    const db = await getMongoDb();
    if (!db) return false;

    const col = db.collection<MongoNewsletterSubscriberRecord>(
      "newsletter_subscribers",
    );
    const result = await col.updateOne(
      { unsubscribeToken: token },
      {
        $set: {
          status: "unsubscribed",
          updatedAt: new Date().toISOString(),
        },
      },
    );
    return result.matchedCount > 0;
  } catch (error) {
    console.error("[mongodb] Failed to unsubscribe newsletter token:", error);
    return false;
  }
}

export type PublicNewsletterSubscriber = Omit<
  MongoNewsletterSubscriberRecord,
  "unsubscribeToken"
>;

export interface NewsletterSubscribersSummary {
  totalSubscribers: number;
  activeSubscribers: number;
  fieldCounts: Record<NewsletterFieldKey, number>;
  recentSubscribers: PublicNewsletterSubscriber[];
}

export async function getNewsletterSubscribersFromMongo(
  limit = 50,
): Promise<NewsletterSubscribersSummary | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const col = db.collection<MongoNewsletterSubscriberRecord>(
      "newsletter_subscribers",
    );

    const [totalSubscribers, activeSubscribers, fieldBuckets, recentSubscribers] =
      await Promise.all([
        col.countDocuments(),
        col.countDocuments({ status: "active" }),
        col
          .aggregate<{ _id: NewsletterFieldKey; count: number }>([
            { $match: { status: "active" } },
            { $unwind: "$fields" },
            { $group: { _id: "$fields", count: { $sum: 1 } } },
          ])
          .toArray(),
        col
          .find({}, { projection: { _id: 0, unsubscribeToken: 0 } })
          .sort({ updatedAt: -1 })
          .limit(limit)
          .toArray(),
      ]);

    const fieldCounts: Record<NewsletterFieldKey, number> = {
      tech: 0,
      finance: 0,
      non_tech: 0,
      product_design: 0,
    };

    for (const bucket of fieldBuckets) {
      if (bucket._id in fieldCounts) {
        fieldCounts[bucket._id] = bucket.count;
      }
    }

    return {
      totalSubscribers,
      activeSubscribers,
      fieldCounts,
      recentSubscribers,
    };
  } catch (error) {
    console.error("[mongodb] Failed to query newsletter subscribers:", error);
    return null;
  }
}

function normalizeMongoUser(doc: WithId<StoredUserRecord>): StoredUserRecord {
  const { _id, ...rest } = doc;
  return {
    ...rest,
    mongoId: _id.toString(),
    isPro: Boolean(rest.isPro),
    proExpiresAt: rest.proExpiresAt ?? null,
    telegramChatId: rest.telegramChatId ?? null,
  };
}

export async function findUserByEmailFromMongo(
  email: string,
): Promise<{ ok: boolean; user: StoredUserRecord | null }> {
  try {
    const db = await getMongoDb();
    if (!db) return { ok: false, user: null };

    const doc = await db.collection<StoredUserRecord>("users").findOne({ email });
    return { ok: true, user: doc ? normalizeMongoUser(doc) : null };
  } catch (error) {
    console.error("[mongodb] Failed to find user by email:", error);
    return { ok: false, user: null };
  }
}

export async function findUserByIdFromMongo(
  id: string,
): Promise<{ ok: boolean; user: StoredUserRecord | null }> {
  try {
    const db = await getMongoDb();
    if (!db) return { ok: false, user: null };

    const doc = await db.collection<StoredUserRecord>("users").findOne({ id });
    return { ok: true, user: doc ? normalizeMongoUser(doc) : null };
  } catch (error) {
    console.error("[mongodb] Failed to find user by id:", error);
    return { ok: false, user: null };
  }
}

export async function setUserPasswordResetTokenInMongo(
  email: string,
  tokenHash: string,
  expiresAtIso: string,
): Promise<StoredUserRecord | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const updated = await db
      .collection<StoredUserRecord>("users")
      .findOneAndUpdate(
        { email },
        {
          $set: {
            passwordResetTokenHash: tokenHash,
            passwordResetExpiresAt: expiresAtIso,
            updatedAt: new Date().toISOString(),
          },
        },
        { returnDocument: "after" },
      );

    return updated ? normalizeMongoUser(updated) : null;
  } catch (error) {
    console.error("[mongodb] Failed to set password reset token:", error);
    return null;
  }
}

export async function resetUserPasswordByTokenInMongo(
  tokenHash: string,
  newPasswordHash: string,
  nowIso: string,
): Promise<{ ok: boolean; error?: string; user?: StoredUserRecord }> {
  try {
    const db = await getMongoDb();
    if (!db) {
      return { ok: false, error: "Database unavailable." };
    }

    const updated = await db
      .collection<StoredUserRecord>("users")
      .findOneAndUpdate(
        {
          passwordResetTokenHash: tokenHash,
          passwordResetExpiresAt: { $gt: nowIso },
        },
        {
          $set: {
            passwordHash: newPasswordHash,
            updatedAt: nowIso,
          },
          $unset: {
            passwordResetTokenHash: "",
            passwordResetExpiresAt: "",
          },
        },
        { returnDocument: "after" },
      );

    if (!updated) {
      return {
        ok: false,
        error: "Reset link is invalid or has expired. Please request a new one.",
      };
    }

    return { ok: true, user: normalizeMongoUser(updated) };
  } catch (error) {
    console.error("[mongodb] Failed to reset password:", error);
    return { ok: false, error: "Could not reset password right now." };
  }
}

export async function createUserInMongo(
  record: StoredUserRecord,
): Promise<{ ok: boolean; duplicate?: boolean; mongoId?: string }> {
  try {
    const db = await getMongoDb();
    if (!db) return { ok: false };

    const res = await db
      .collection<StoredUserRecord>("users")
      .insertOne({ ...record });
    return { ok: true, mongoId: res.insertedId.toString() };
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? (error as { code?: number }).code
        : undefined;
    if (code === 11000) {
      return { ok: false, duplicate: true };
    }
    console.error("[mongodb] Failed to create user:", error);
    return { ok: false };
  }
}

export async function mergeSavedSlugsInMongo(
  userId: string,
  slugs: string[],
  nowIso: string,
): Promise<StoredUserRecord | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const col = db.collection<StoredUserRecord>("users");
    const doc = await col.findOne({ id: userId });
    if (!doc) return null;

    const existing = normalizeMongoUser(doc);
    if (slugs.length === 0) return existing;

    const existingMap = new Map(
      existing.savedJobs.map((item) => [item.slug, item]),
    );
    let changed = false;

    for (const slug of slugs) {
      if (!existingMap.has(slug)) {
        existingMap.set(slug, {
          slug,
          status: "saved",
          note: "",
          updatedAt: nowIso,
        });
        changed = true;
      }
    }

    if (!changed) return existing;

    const nextSavedJobs = Array.from(existingMap.values());
    await col.updateOne(
      { id: userId },
      { $set: { savedJobs: nextSavedJobs, updatedAt: nowIso } },
    );

    return {
      ...existing,
      savedJobs: nextSavedJobs,
      updatedAt: nowIso,
    };
  } catch (error) {
    console.error("[mongodb] Failed to merge saved slugs:", error);
    return null;
  }
}

export async function updateUserProfileInMongo(
  userId: string,
  updates: {
    name: string;
    college: string;
    graduationYear: string;
    fields: NewsletterFieldKey[];
    rolePreference: NewsletterRolePreference;
  },
  nowIso: string,
): Promise<StoredUserRecord | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const col = db.collection<StoredUserRecord>("users");
    const updated = await col.findOneAndUpdate(
      { id: userId },
      {
        $set: {
          name: updates.name,
          college: updates.college,
          graduationYear: updates.graduationYear,
          fields: updates.fields,
          rolePreference: updates.rolePreference,
          updatedAt: nowIso,
        },
      },
      { returnDocument: "after" },
    );

    return updated ? normalizeMongoUser(updated) : null;
  } catch (error) {
    console.error("[mongodb] Failed to update user profile:", error);
    return null;
  }
}

export async function upsertUserSavedJobInMongo(
  userId: string,
  slug: string,
  status: ApplicationStatus,
  note: string,
  nowIso: string,
): Promise<TrackedJobApplication[] | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const col = db.collection<StoredUserRecord>("users");
    const existing = await col.findOne(
      { id: userId },
      { projection: { _id: 0 } },
    );
    if (!existing) return null;

    const nextEntry: TrackedJobApplication = {
      slug,
      status,
      note,
      updatedAt: nowIso,
    };

    const filtered = existing.savedJobs.filter((item) => item.slug !== slug);
    const nextSavedJobs = [nextEntry, ...filtered];

    await col.updateOne(
      { id: userId },
      { $set: { savedJobs: nextSavedJobs, updatedAt: nowIso } },
    );

    return nextSavedJobs;
  } catch (error) {
    console.error("[mongodb] Failed to upsert user saved job:", error);
    return null;
  }
}

export async function removeUserSavedJobInMongo(
  userId: string,
  slug: string,
  nowIso: string,
): Promise<TrackedJobApplication[] | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const col = db.collection<StoredUserRecord>("users");
    const existing = await col.findOne(
      { id: userId },
      { projection: { _id: 0 } },
    );
    if (!existing) return null;

    const nextSavedJobs = existing.savedJobs.filter(
      (item) => item.slug !== slug,
    );

    await col.updateOne(
      { id: userId },
      { $set: { savedJobs: nextSavedJobs, updatedAt: nowIso } },
    );

    return nextSavedJobs;
  } catch (error) {
    console.error("[mongodb] Failed to remove user saved job:", error);
    return null;
  }
}

/* -------------------------------------------------------------------------- */
/*  Telegram Connection Helpers                                               */
/* -------------------------------------------------------------------------- */

export async function connectUserTelegramInMongo(
  mongoUserId: string,
  chatId: string,
): Promise<StoredUserRecord | null> {
  try {
    if (!ObjectId.isValid(mongoUserId)) return null;
    const db = await getMongoDb();
    if (!db) return null;

    const updated = await db
      .collection<StoredUserRecord>("users")
      .findOneAndUpdate(
        { _id: new ObjectId(mongoUserId) },
        {
          $set: {
            telegramChatId: chatId,
            updatedAt: new Date().toISOString(),
          },
        },
        { returnDocument: "after" },
      );

    return updated ? normalizeMongoUser(updated) : null;
  } catch (error) {
    console.error("[mongodb] Failed to connect Telegram chatId:", error);
    return null;
  }
}

export async function disconnectUserTelegramInMongo(
  userId: string,
): Promise<boolean> {
  try {
    const db = await getMongoDb();
    if (!db) return false;

    const res = await db.collection<StoredUserRecord>("users").updateOne(
      { id: userId },
      {
        $set: {
          telegramChatId: null,
          updatedAt: new Date().toISOString(),
        },
      },
    );
    return res.matchedCount > 0;
  } catch (error) {
    console.error("[mongodb] Failed to disconnect Telegram:", error);
    return false;
  }
}

export async function clearTelegramChatIdByChatId(
  chatId: string,
): Promise<void> {
  try {
    const db = await getMongoDb();
    if (!db) return;

    await db.collection<StoredUserRecord>("users").updateMany(
      { telegramChatId: chatId },
      {
        $set: {
          telegramChatId: null,
          updatedAt: new Date().toISOString(),
        },
      },
    );
  } catch (error) {
    console.error("[mongodb] Failed to clear blocked Telegram chatId:", error);
  }
}

export async function getActiveProTelegramSubscribers(): Promise<
  Array<{ mongoId: string; email: string; telegramChatId: string }>
> {
  try {
    const db = await getMongoDb();
    if (!db) return [];

    const nowIso = new Date().toISOString();
    const docs = await db
      .collection<StoredUserRecord>("users")
      .find({
        isPro: true,
        proExpiresAt: { $gt: nowIso },
        telegramChatId: { $ne: null },
      })
      .toArray();

    return docs
      .filter((doc) => Boolean(doc.telegramChatId))
      .map((doc) => ({
        mongoId: doc._id.toString(),
        email: doc.email,
        telegramChatId: String(doc.telegramChatId),
      }));
  } catch (error) {
    console.error("[mongodb] Failed to list active Pro Telegram subscribers:", error);
    return [];
  }
}

/* -------------------------------------------------------------------------- */
/*  Jobs Collection Helpers                                                   */
/* -------------------------------------------------------------------------- */

function normalizeMongoJob(doc: WithId<MongoJobDocument>): Job {
  const { _id, ...rest } = doc;
  return {
    ...rest,
    id: _id.toString(),
    isPremium: Boolean(rest.isPremium),
    eligibleBatches: Array.isArray(rest.eligibleBatches)
      ? rest.eligibleBatches
      : [],
    telegramBroadcasted: Boolean(rest.telegramBroadcasted),
  };
}

export async function seedStaticJobsInMongo(staticJobs: Job[]): Promise<void> {
  try {
    const db = await getMongoDb();
    if (!db || staticJobs.length === 0) return;

    const nowIso = new Date().toISOString();
    const ops = staticJobs.map((job) => ({
      updateOne: {
        filter: { slug: job.slug },
        update: {
          $setOnInsert: {
            ...job,
            isPremium: Boolean(job.isPremium),
            eligibleBatches: job.eligibleBatches ?? [],
            telegramBroadcasted: Boolean(job.telegramBroadcasted),
            createdAt: job.createdAt ?? `${job.postedAt}T00:00:00.000Z`,
            updatedAt: nowIso,
          },
        },
        upsert: true,
      },
    }));

    await db.collection<MongoJobDocument>("jobs").bulkWrite(ops, { ordered: false });
  } catch (error) {
    console.error("[mongodb] Failed to seed static jobs:", error);
  }
}

export async function listJobsFromMongo(): Promise<Job[] | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const docs = await db
      .collection<MongoJobDocument>("jobs")
      .find({})
      .sort({ postedAt: -1, createdAt: -1 })
      .toArray();

    return docs.map(normalizeMongoJob);
  } catch (error) {
    console.error("[mongodb] Failed to list jobs:", error);
    return null;
  }
}

export async function findJobByIdOrSlugFromMongo(
  idOrSlug: string,
): Promise<Job | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const col = db.collection<MongoJobDocument>("jobs");
    const doc = ObjectId.isValid(idOrSlug)
      ? await col.findOne({
          $or: [{ _id: new ObjectId(idOrSlug) }, { slug: idOrSlug }],
        })
      : await col.findOne({ slug: idOrSlug });

    return doc ? normalizeMongoJob(doc) : null;
  } catch (error) {
    console.error("[mongodb] Failed to find job:", error);
    return null;
  }
}

export async function createJobInMongo(
  input: Omit<MongoJobDocument, "createdAt" | "updatedAt" | "telegramBroadcasted">,
): Promise<{ ok: boolean; duplicate?: boolean; job?: Job }> {
  try {
    const db = await getMongoDb();
    if (!db) return { ok: false };

    const nowIso = new Date().toISOString();
    const doc: MongoJobDocument = {
      ...input,
      telegramBroadcasted: false,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    const res = await db.collection<MongoJobDocument>("jobs").insertOne(doc);
    return {
      ok: true,
      job: {
        ...doc,
        id: res.insertedId.toString(),
      },
    };
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? (error as { code?: number }).code
        : undefined;
    if (code === 11000) {
      return { ok: false, duplicate: true };
    }
    console.error("[mongodb] Failed to create job:", error);
    return { ok: false };
  }
}

export async function updateJobInMongo(
  idOrSlug: string,
  updates: Partial<Omit<MongoJobDocument, "createdAt">>,
): Promise<Job | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const filter = ObjectId.isValid(idOrSlug)
      ? { $or: [{ _id: new ObjectId(idOrSlug) }, { slug: idOrSlug }] }
      : { slug: idOrSlug };

    const updated = await db
      .collection<MongoJobDocument>("jobs")
      .findOneAndUpdate(
        filter,
        {
          $set: {
            ...updates,
            updatedAt: new Date().toISOString(),
          },
        },
        { returnDocument: "after" },
      );

    return updated ? normalizeMongoJob(updated) : null;
  } catch (error) {
    console.error("[mongodb] Failed to update job:", error);
    return null;
  }
}

export async function findUnbroadcastedProJobsSince(
  sinceHours: number,
): Promise<Job[]> {
  try {
    const db = await getMongoDb();
    if (!db) return [];

    const cutoffIso = new Date(
      Date.now() - sinceHours * 60 * 60 * 1000,
    ).toISOString();

    const docs = await db
      .collection<MongoJobDocument>("jobs")
      .find({
        isPremium: true,
        telegramBroadcasted: { $ne: true },
        createdAt: { $gte: cutoffIso },
      })
      .sort({ createdAt: -1 })
      .toArray();

    return docs.map(normalizeMongoJob);
  } catch (error) {
    console.error("[mongodb] Failed to find unbroadcasted Pro jobs:", error);
    return [];
  }
}

export async function markJobsTelegramBroadcasted(
  jobIds: string[],
): Promise<void> {
  try {
    const db = await getMongoDb();
    if (!db || jobIds.length === 0) return;

    const objectIds = jobIds
      .filter((id) => ObjectId.isValid(id))
      .map((id) => new ObjectId(id));

    if (objectIds.length === 0) return;

    await db.collection<MongoJobDocument>("jobs").updateMany(
      { _id: { $in: objectIds } },
      {
        $set: {
          telegramBroadcasted: true,
          updatedAt: new Date().toISOString(),
        },
      },
    );
  } catch (error) {
    console.error("[mongodb] Failed to mark jobs as broadcasted:", error);
  }
}

/* -------------------------------------------------------------------------- */
/*  Payments Collection Helpers (Manual UPI UTR Verification)                 */
/* -------------------------------------------------------------------------- */

function normalizePayment(
  doc: WithId<MongoPaymentRecord>,
): MongoPaymentRecord {
  const { _id, ...rest } = doc;
  return {
    ...rest,
    id: _id.toString(),
  };
}

export async function createPendingPaymentInMongo(input: {
  userId: string;
  userUuid?: string;
  userEmail: string;
  planId: ProPlanId;
  amount: 99 | 249;
  utr: string;
}): Promise<{ ok: boolean; duplicate?: boolean; payment?: MongoPaymentRecord }> {
  try {
    const db = await getMongoDb();
    if (!db) return { ok: false };

    const nowIso = new Date().toISOString();
    const record: MongoPaymentRecord = {
      userId: input.userId,
      userUuid: input.userUuid,
      userEmail: input.userEmail,
      planId: input.planId,
      amount: input.amount,
      utr: input.utr,
      status: "pending",
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    const res = await db
      .collection<MongoPaymentRecord>("payments")
      .insertOne(record);

    return {
      ok: true,
      payment: {
        ...record,
        id: res.insertedId.toString(),
      },
    };
  } catch (error: unknown) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? (error as { code?: number }).code
        : undefined;
    if (code === 11000) {
      return { ok: false, duplicate: true };
    }
    console.error("[mongodb] Failed to create pending payment:", error);
    return { ok: false };
  }
}

export async function listPaymentsForAdmin(
  status?: PaymentStatus,
  limit = 100,
): Promise<MongoPaymentRecord[] | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const filter = status ? { status } : {};
    const docs = await db
      .collection<MongoPaymentRecord>("payments")
      .find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    return docs.map(normalizePayment);
  } catch (error) {
    console.error("[mongodb] Failed to list payments:", error);
    return null;
  }
}

export async function listPaymentsForUser(
  userId: string,
  userEmail: string,
): Promise<MongoPaymentRecord[]> {
  try {
    const db = await getMongoDb();
    if (!db) return [];

    const docs = await db
      .collection<MongoPaymentRecord>("payments")
      .find({ $or: [{ userId }, { userEmail }] })
      .sort({ createdAt: -1 })
      .limit(10)
      .toArray();

    return docs.map(normalizePayment);
  } catch (error) {
    console.error("[mongodb] Failed to list user payments:", error);
    return [];
  }
}

export async function approvePaymentInMongo(paymentId: string): Promise<{
  ok: boolean;
  error?: string;
  payment?: MongoPaymentRecord;
  user?: StoredUserRecord;
}> {
  try {
    if (!ObjectId.isValid(paymentId)) {
      return { ok: false, error: "Invalid payment ID." };
    }
    const db = await getMongoDb();
    if (!db) return { ok: false, error: "Database unavailable." };

    const paymentsCol = db.collection<MongoPaymentRecord>("payments");
    const usersCol = db.collection<StoredUserRecord>("users");

    const paymentDoc = await paymentsCol.findOne({
      _id: new ObjectId(paymentId),
    });
    if (!paymentDoc) {
      return { ok: false, error: "Payment record not found." };
    }
    if (paymentDoc.status === "approved") {
      return { ok: false, error: "Payment has already been approved." };
    }

    const plan = PRO_PLANS[paymentDoc.planId];
    if (!plan) {
      return { ok: false, error: "Invalid plan on payment record." };
    }

    const userFilter = ObjectId.isValid(paymentDoc.userId)
      ? { _id: new ObjectId(paymentDoc.userId) }
      : { email: paymentDoc.userEmail };

    const userDoc = await usersCol.findOne(userFilter);
    if (!userDoc) {
      return { ok: false, error: "Associated user not found." };
    }

    const nowMs = Date.now();
    const currentExpiryMs = userDoc.proExpiresAt
      ? new Date(userDoc.proExpiresAt).getTime()
      : 0;
    const baseMs =
      userDoc.isPro && Number.isFinite(currentExpiryMs) && currentExpiryMs > nowMs
        ? currentExpiryMs
        : nowMs;
    const nextExpiryIso = new Date(
      baseMs + plan.durationDays * 24 * 60 * 60 * 1000,
    ).toISOString();
    const nowIso = new Date(nowMs).toISOString();

    const updatedUser = await usersCol.findOneAndUpdate(
      { _id: userDoc._id },
      {
        $set: {
          isPro: true,
          proExpiresAt: nextExpiryIso,
          updatedAt: nowIso,
        },
      },
      { returnDocument: "after" },
    );

    const updatedPayment = await paymentsCol.findOneAndUpdate(
      { _id: paymentDoc._id },
      {
        $set: {
          status: "approved",
          updatedAt: nowIso,
        },
      },
      { returnDocument: "after" },
    );

    return {
      ok: true,
      payment: updatedPayment ? normalizePayment(updatedPayment) : undefined,
      user: updatedUser ? normalizeMongoUser(updatedUser) : undefined,
    };
  } catch (error) {
    console.error("[mongodb] Failed to approve payment:", error);
    return { ok: false, error: "Failed to approve payment." };
  }
}

export async function rejectPaymentInMongo(paymentId: string): Promise<{
  ok: boolean;
  error?: string;
  payment?: MongoPaymentRecord;
  user?: StoredUserRecord;
}> {
  try {
    if (!ObjectId.isValid(paymentId)) {
      return { ok: false, error: "Invalid payment ID." };
    }
    const db = await getMongoDb();
    if (!db) return { ok: false, error: "Database unavailable." };

    const paymentsCol = db.collection<MongoPaymentRecord>("payments");
    const usersCol = db.collection<StoredUserRecord>("users");
    const paymentDoc = await paymentsCol.findOne({
      _id: new ObjectId(paymentId),
    });
    if (!paymentDoc) {
      return { ok: false, error: "Payment record not found." };
    }
    if (paymentDoc.status === "approved") {
      return { ok: false, error: "Cannot reject an already approved payment." };
    }

    const updated = await paymentsCol.findOneAndUpdate(
      { _id: paymentDoc._id },
      {
        $set: {
          status: "rejected",
          updatedAt: new Date().toISOString(),
        },
      },
      { returnDocument: "after" },
    );

    const userFilter = ObjectId.isValid(paymentDoc.userId)
      ? { _id: new ObjectId(paymentDoc.userId) }
      : { email: paymentDoc.userEmail };
    const userDoc = await usersCol.findOne(userFilter);

    return {
      ok: true,
      payment: updated ? normalizePayment(updated) : undefined,
      user: userDoc ? normalizeMongoUser(userDoc) : undefined,
    };
  } catch (error) {
    console.error("[mongodb] Failed to reject payment:", error);
    return { ok: false, error: "Failed to reject payment." };
  }
}

/* -------------------------------------------------------------------------- */
/*  Minimal Telegram Delivery & Bot Usage Helpers (30-Day TTL Auto-Cleanup)   */
/* -------------------------------------------------------------------------- */

export async function recordTelegramDeliveriesInMongo(
  entries: Array<{
    _id: ObjectId;
    jobSlug: string;
    jobTitle: string;
    company: string;
    userEmail: string;
    status: TelegramDeliveryStatus;
    sentAt: Date;
  }>,
): Promise<void> {
  if (entries.length === 0) return;
  try {
    const db = await getMongoDb();
    if (!db) return;

    await db
      .collection<MongoTelegramDeliveryDoc>("telegram_deliveries")
      .insertMany(entries, { ordered: false });
  } catch (error) {
    console.error("[mongodb] Failed to log Telegram deliveries:", error);
  }
}

export async function markTelegramDeliveryClickedInMongo(
  deliveryId: string,
  jobSlug: string,
): Promise<void> {
  if (!ObjectId.isValid(deliveryId) || !jobSlug) return;
  try {
    const db = await getMongoDb();
    if (!db) return;

    await db
      .collection<MongoTelegramDeliveryDoc>("telegram_deliveries")
      .updateOne(
        {
          _id: new ObjectId(deliveryId),
          jobSlug,
          clickedAt: { $exists: false },
        },
        {
          $set: { clickedAt: new Date().toISOString() },
        },
      );
  } catch (error) {
    console.error("[mongodb] Failed to mark Telegram click:", error);
  }
}

export async function getTelegramBotMonitorData(
  limit = 50,
): Promise<TelegramBotMonitorData | null> {
  try {
    const db = await getMongoDb();
    if (!db) return null;

    const nowMs = Date.now();
    const deliveriesCol = db.collection<MongoTelegramDeliveryDoc>(
      "telegram_deliveries",
    );

    const [
      userDocs,
      recentDeliveryDocs,
      delivered30d,
      clicked30d,
      blockedOrFailed30d,
    ] = await Promise.all([
      db
        .collection<StoredUserRecord>("users")
        .find({
          $or: [{ telegramChatId: { $ne: null } }, { isPro: true }],
        })
        .project<{
          email: string;
          isPro?: boolean;
          proExpiresAt?: string | null;
          telegramChatId?: string | null;
        }>({
          email: 1,
          isPro: 1,
          proExpiresAt: 1,
          telegramChatId: 1,
        })
        .sort({ updatedAt: -1 })
        .limit(100)
        .toArray(),
      deliveriesCol.find({}).sort({ sentAt: -1 }).limit(limit).toArray(),
      deliveriesCol.countDocuments({ status: "delivered" }),
      deliveriesCol.countDocuments({ clickedAt: { $exists: true } }),
      deliveriesCol.countDocuments({ status: { $in: ["blocked", "failed"] } }),
    ]);

    let totalConnectedUsers = 0;
    let activeProConnected = 0;
    let activeProTotal = 0;
    let freeConnected = 0;

    const users = userDocs.map((doc) => {
      const expiresMs = doc.proExpiresAt
        ? new Date(doc.proExpiresAt).getTime()
        : 0;
      const isProActive = Boolean(
        doc.isPro && Number.isFinite(expiresMs) && expiresMs > nowMs,
      );
      const telegramConnected = Boolean(doc.telegramChatId);

      if (isProActive) activeProTotal += 1;
      if (telegramConnected) {
        totalConnectedUsers += 1;
        if (isProActive) {
          activeProConnected += 1;
        } else {
          freeConnected += 1;
        }
      }

      return {
        email: doc.email,
        isProActive,
        proExpiresAt: doc.proExpiresAt ?? null,
        telegramConnected,
      };
    });

    const deliveries: MongoTelegramDeliveryRecord[] = recentDeliveryDocs.map(
      (doc) => ({
        id: doc._id?.toString(),
        jobSlug: doc.jobSlug,
        jobTitle: doc.jobTitle,
        company: doc.company,
        userEmail: doc.userEmail,
        status: doc.status,
        sentAt:
          doc.sentAt instanceof Date
            ? doc.sentAt.toISOString()
            : String(doc.sentAt),
        clickedAt: doc.clickedAt,
      }),
    );

    return {
      stats: {
        totalConnectedUsers,
        activeProConnected,
        activeProTotal,
        freeConnected,
        delivered30d,
        clicked30d,
        blockedOrFailed30d,
      },
      users,
      deliveries,
    };
  } catch (error) {
    console.error("[mongodb] Failed to load Telegram monitor data:", error);
    return null;
  }
}
