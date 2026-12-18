import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/admin-auth";
import { disconnectUserTelegramInMongo, isMongoConfigured } from "@/lib/mongodb";

export async function POST() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Please sign in first." },
      { status: 401 },
    );
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not configured." },
      { status: 500 },
    );
  }

  const disconnected = await disconnectUserTelegramInMongo(user.id);
  if (!disconnected) {
    return NextResponse.json(
      { ok: false, error: "Could not disconnect Telegram right now." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
