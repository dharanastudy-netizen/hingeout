import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { getTelegramBotMonitorData } from "@/lib/mongodb";

export async function GET() {
  const admin = await requireAdminSession();
  if (!admin.authorized) {
    return NextResponse.json(
      { ok: false, error: admin.error },
      { status: admin.status },
    );
  }

  const data = await getTelegramBotMonitorData(50);
  if (!data) {
    return NextResponse.json(
      { ok: false, error: "Could not load Telegram monitor data." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, data });
}
