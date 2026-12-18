import type { NextRequest } from "next/server";
import { getCurrentUserSession, type StoredUserRecord } from "@/lib/auth";
import { findUserByIdFromMongo, isMongoConfigured } from "@/lib/mongodb";

export async function getAuthenticatedUser(): Promise<StoredUserRecord | null> {
  const session = await getCurrentUserSession();
  if (!session || !isMongoConfigured()) return null;

  const lookup = await findUserByIdFromMongo(session.userId);
  if (!lookup.ok || !lookup.user) return null;
  return lookup.user;
}

export function isAdminEmail(email: string | null | undefined): boolean {
  const configured = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!configured || !email) return false;
  return email.trim().toLowerCase() === configured;
}

export async function requireAdminSession(): Promise<
  | { authorized: true; user: StoredUserRecord }
  | { authorized: false; status: 401 | 403; error: string }
> {
  const user = await getAuthenticatedUser();
  if (!user) {
    return {
      authorized: false,
      status: 401,
      error: "Please sign in with your admin account.",
    };
  }

  if (!isAdminEmail(user.email)) {
    return {
      authorized: false,
      status: 403,
      error: "Admin access is restricted to ADMIN_EMAIL.",
    };
  }

  return { authorized: true, user };
}

export async function isAdminOrCronRequest(
  request: NextRequest,
): Promise<boolean> {
  const cronKey = process.env.CRON_API_KEY?.trim();
  const headerKey = request.headers.get("x-api-key")?.trim();
  if (cronKey && headerKey && headerKey === cronKey) {
    return true;
  }

  const adminCheck = await requireAdminSession();
  return adminCheck.authorized;
}
