import type { Job } from "@/data/jobs";

export type ProPlanId = "pro_1m" | "pro_3m";

export interface ProPlanConfig {
  id: ProPlanId;
  name: string;
  amount: 99 | 249;
  durationDays: 30 | 90;
  badge?: string;
  tagline: string;
  features: string[];
}

export const PRO_PLANS: Record<ProPlanId, ProPlanConfig> = {
  pro_1m: {
    id: "pro_1m",
    name: "1-Month Pass",
    amount: 99,
    durationDays: 30,
    tagline: "30 days of instant Telegram alerts & Pro exclusives",
    features: [
      "1-to-1 Telegram Bot DM alerts within minutes of posting",
      "Full access to Pro-exclusive off-campus jobs & internships",
      "Direct HR / Recruiter emails & LinkedIn contacts",
      "Referral Cold-DM Swipe File included",
    ],
  },
  pro_3m: {
    id: "pro_3m",
    name: "3-Month Sprint",
    amount: 249,
    durationDays: 90,
    badge: "Most Popular",
    tagline: "90 days for placement season — save ₹48",
    features: [
      "Everything in 1-Month Pass for 90 full days",
      "Priority 1-to-1 Telegram DM alerts for all batches",
      "All HR contacts & Pro-exclusive job links unlocked",
      "Referral Cold-DM Swipe File & placement templates",
    ],
  },
};

export function isProPlanId(value: unknown): value is ProPlanId {
  return value === "pro_1m" || value === "pro_3m";
}

export interface ProCapableUser {
  isPro?: boolean;
  proExpiresAt?: string | Date | null;
  email?: string | null;
}

/**
 * Strict server & client helper to verify active Pro access.
 */
export function isUserPro(user: ProCapableUser | null | undefined): boolean {
  if (!user || user.isPro !== true || !user.proExpiresAt) {
    return false;
  }
  const expiresMs = new Date(user.proExpiresAt).getTime();
  if (Number.isNaN(expiresMs)) return false;
  return expiresMs > Date.now();
}

/**
 * Returns true if the user can view Pro-exclusive job listings (active Pro
 * member or configured ADMIN_EMAIL on the server).
 */
export function canViewProJobs(user: ProCapableUser | null | undefined): boolean {
  if (!user) return false;
  if (isUserPro(user)) return true;
  const adminEmail =
    typeof process !== "undefined"
      ? process.env.ADMIN_EMAIL?.trim().toLowerCase()
      : undefined;
  return Boolean(adminEmail && user.email?.trim().toLowerCase() === adminEmail);
}

/**
 * Removes Pro-exclusive listings (`isPremium: true`) unless the user has Pro
 * or admin access.
 */
export function filterVisibleJobsForUser<T extends { isPremium?: boolean }>(
  jobs: T[],
  user: ProCapableUser | null | undefined,
): T[] {
  if (canViewProJobs(user)) return jobs;
  return jobs.filter((job) => !job.isPremium);
}

export function buildUpiPaymentUri(planId: ProPlanId): string {
  const plan = PRO_PLANS[planId];
  const upiId = process.env.NEXT_PUBLIC_UPI_ID?.trim() || "";
  const upiName = process.env.NEXT_PUBLIC_UPI_NAME?.trim() || "HingeOut";
  return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
    upiName,
  )}&am=${plan.amount}.00&cu=INR&tn=HingedOutPro`;
}

export interface ClientSafeJob {
  id?: string;
  slug: string;
  title: string;
  company: string;
  location: string;
  country?: string;
  workMode: Job["workMode"];
  type: Job["type"];
  level: Job["level"];
  salary?: string;
  description: string;
  requirements: string[];
  postedAt: string;
  expiresAt?: string;
  isPremium: boolean;
  eligibleBatches: string[];
  hasHrContact: boolean;
  locked: boolean;
  hrContactLocked: boolean;
  applyUrl?: string;
  applyLinks?: Array<{ label: string; url: string }>;
  hrContact?: string;
  createdAt?: string;
}

/**
 * Strictly strips applyUrl, applyLinks, and hrContact when locked for the current user.
 * Regular jobs (`isPremium: false`) remain open to all visitors; `isPremium: true` jobs
 * and `hrContact` require an active Pro membership (`isUserPro(user)`).
 */
export function sanitizeJobForUser(
  job: Job,
  user: ProCapableUser | null | undefined,
): ClientSafeJob {
  const proActive = isUserPro(user);
  const isPremium = Boolean(job.isPremium);
  const locked = isPremium && !proActive;
  const hasHrContact = Boolean(job.hrContact?.trim());

  const base: ClientSafeJob = {
    id: job.id,
    slug: job.slug,
    title: job.title,
    company: job.company,
    location: job.location,
    ...(job.country ? { country: job.country } : {}),
    workMode: job.workMode,
    type: job.type,
    level: job.level,
    salary: job.salary,
    description: job.description,
    requirements: job.requirements,
    postedAt: job.postedAt,
    expiresAt: job.expiresAt,
    isPremium,
    eligibleBatches: job.eligibleBatches ?? [],
    hasHrContact,
    locked,
    hrContactLocked: hasHrContact && !proActive,
    createdAt: job.createdAt,
  };

  if (!locked) {
    base.applyUrl = job.applyUrl;
    if (job.applyLinks && job.applyLinks.length > 0) {
      base.applyLinks = job.applyLinks;
    }
  }

  if (proActive && hasHrContact) {
    base.hrContact = job.hrContact?.trim();
  }

  return base;
}

export const PRO_PAYMENT_DISCLAIMER =
  "Curated off-campus alerts & HR contacts to help you apply first—not a job guarantee.";

export const REFERRAL_SWIPE_TEMPLATES: ReadonlyArray<{
  id: string;
  title: string;
  audience: string;
  message: string;
}> = [
  {
    id: "employee-referral",
    title: "LinkedIn Referral Cold DM (Employees)",
    audience: "Send to engineers/analysts at the target company within 30 mins of job drop",
    message: `Hi [Name], hope you're doing well!

I saw the [Role] opening at [Company] (Req ID / Link: [Job Link]) and noticed you're on the [Team/Org] team. I'm a [Batch/Degree] grad with hands-on work in [1–2 relevant skills/projects, e.g., TypeScript, Python, SQL].

If you have 2 minutes and think my profile fits, would you be open to referring me? Happy to share my 1-page resume right away.

Thanks so much!`,
  },
  {
    id: "hr-recruiter-email",
    title: "Direct HR / Recruiter Email Pitch",
    audience: "Use with the unlocked HR Contact email on Pro job listings",
    message: `Subject: Application for [Role] — [Your Name] ([College / Batch])

Hi [Recruiter Name],

I just applied for the [Role] opening at [Company] and wanted to reach out directly.

A quick snapshot of my fit:
• Education: [Degree & Batch, e.g., B.Tech CSE '26]
• Key Skills: [3–4 skills from the JD]
• Highlight: [1 concrete project or internship metric]

I've attached my resume for your review. Would appreciate a chance to interview if my profile aligns!

Best regards,
[Your Name] | [Phone] | [LinkedIn / GitHub]`,
  },
  {
    id: "follow-up",
    title: "48-Hour Polite Follow-Up DM",
    audience: "Send once if there is no reply after 2 days",
    message: `Hi [Name], just following up briefly on my note above regarding the [Role] opening at [Company]. Totally understand you're busy—if there's someone else on the hiring team I should connect with, I'd really appreciate the pointer. Thanks again!`,
  },
];
