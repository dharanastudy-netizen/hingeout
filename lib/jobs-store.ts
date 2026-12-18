import {
  getJobBySlug,
  getSortedJobs,
  isJobExpired,
  type Job,
  type JobLevel,
  type JobType,
  type WorkMode,
  jobs as staticJobs,
} from "@/data/jobs";
import { sanitizeField } from "@/lib/api-utils";
import {
  findJobByIdOrSlugFromMongo,
  isMongoConfigured,
  listJobsFromMongo,
  seedStaticJobsInMongo,
} from "@/lib/mongodb";

declare global {
  var __hingeoutJobsSeededPromise: Promise<void> | undefined;
}

async function ensureStaticJobsSeeded(): Promise<void> {
  if (!isMongoConfigured()) return;
  if (!globalThis.__hingeoutJobsSeededPromise) {
    globalThis.__hingeoutJobsSeededPromise = seedStaticJobsInMongo(
      staticJobs,
    ).catch((err) => {
      globalThis.__hingeoutJobsSeededPromise = undefined;
      console.error("[jobs-store] Seed error:", err);
    });
  }
  await globalThis.__hingeoutJobsSeededPromise;
}

/**
 * Returns all jobs sorted newest-first, combining MongoDB `jobs` with the
 * static `data/jobs.ts` fallback so builds and offline previews never break.
 */
export async function getAllJobsFromStore(): Promise<Job[]> {
  if (!isMongoConfigured()) {
    return getSortedJobs();
  }

  await ensureStaticJobsSeeded();
  const mongoJobs = await listJobsFromMongo();

  if (!mongoJobs) {
    return getSortedJobs();
  }

  const bySlug = new Map<string, Job>();
  for (const job of staticJobs) {
    bySlug.set(job.slug, job);
  }
  for (const job of mongoJobs) {
    bySlug.set(job.slug, job);
  }

  return Array.from(bySlug.values()).sort((a, b) => {
    const dateDiff = b.postedAt.localeCompare(a.postedAt);
    if (dateDiff !== 0) return dateDiff;
    return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
  });
}

export async function getActiveJobsFromStore(): Promise<Job[]> {
  const all = await getAllJobsFromStore();
  return all.filter((job) => !isJobExpired(job));
}

export async function getJobByIdOrSlugFromStore(
  idOrSlug: string,
): Promise<Job | null> {
  if (!idOrSlug) return null;

  if (isMongoConfigured()) {
    await ensureStaticJobsSeeded();
    const fromMongo = await findJobByIdOrSlugFromMongo(idOrSlug);
    if (fromMongo) return fromMongo;
  }

  return getJobBySlug(idOrSlug) ?? null;
}

export function createJobSlug(
  company: string,
  title: string,
  location: string,
): string {
  const base = `${company}-${title}-${location}`
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || "opportunity"}-${suffix}`;
}

const VALID_WORK_MODES = new Set<WorkMode>(["Remote", "Hybrid", "On-site"]);
const VALID_JOB_TYPES = new Set<JobType>([
  "Full-time",
  "Contract",
  "Part-time",
  "Internship",
]);
const VALID_JOB_LEVELS = new Set<JobLevel>([
  "Fresher",
  "Junior",
  "Mid-level",
  "Senior",
  "Staff",
  "Lead",
  "Founding",
]);

export function parseJobInputBody(body: Record<string, unknown>) {
  const company = sanitizeField(body.company, 120);
  const title = sanitizeField(body.title, 160);
  const location = sanitizeField(body.location, 160) || "India";
  const salary = sanitizeField(body.salary, 120);
  const applyUrl = sanitizeField(body.applyUrl, 500);
  const hrContact = sanitizeField(body.hrContact, 240);
  const descriptionInput = sanitizeField(body.description, 2000);
  const isPremium = Boolean(body.isPremium);

  const rawWorkMode = sanitizeField(body.workMode, 30) as WorkMode;
  const workMode: WorkMode = VALID_WORK_MODES.has(rawWorkMode)
    ? rawWorkMode
    : "On-site";

  const rawType = sanitizeField(body.type, 30) as JobType;
  const type: JobType = VALID_JOB_TYPES.has(rawType) ? rawType : "Full-time";

  const rawLevel = sanitizeField(body.level, 30) as JobLevel;
  const level: JobLevel = VALID_JOB_LEVELS.has(rawLevel)
    ? rawLevel
    : "Fresher";

  const eligibleBatches: string[] = [];
  if (Array.isArray(body.eligibleBatches)) {
    for (const item of body.eligibleBatches) {
      const val = sanitizeField(item, 20);
      if (val && !eligibleBatches.includes(val)) eligibleBatches.push(val);
    }
  } else if (typeof body.eligibleBatches === "string") {
    for (const part of body.eligibleBatches.split(",")) {
      const val = part.trim().slice(0, 20);
      if (val && !eligibleBatches.includes(val)) eligibleBatches.push(val);
    }
  }

  const requirements: string[] = [];
  if (Array.isArray(body.requirements)) {
    for (const item of body.requirements) {
      const val = sanitizeField(item, 300);
      if (val) requirements.push(val);
    }
  } else if (typeof body.requirements === "string") {
    for (const line of body.requirements.split("\n")) {
      const val = line.trim().slice(0, 300);
      if (val) requirements.push(val);
    }
  }

  const description =
    descriptionInput ||
    `${company} is hiring for ${title} (${location}).${
      eligibleBatches.length > 0
        ? ` Eligible batches: ${eligibleBatches.join(", ")}.`
        : ""
    }`;

  if (requirements.length === 0) {
    if (eligibleBatches.length > 0) {
      requirements.push(`Eligible Batches: ${eligibleBatches.join(", ")}`);
    }
    requirements.push(`Location: ${location} (${workMode})`);
    requirements.push(`Role Type: ${type}`);
  }

  return {
    company,
    title,
    location,
    workMode,
    type,
    level,
    salary: salary || undefined,
    description,
    requirements,
    applyUrl,
    hrContact: hrContact || undefined,
    isPremium,
    eligibleBatches,
    expiresAt: sanitizeField(body.expiresAt, 20) || undefined,
  };
}
