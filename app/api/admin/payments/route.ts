import { NextRequest, NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { listPaymentsForAdmin, type PaymentStatus } from "@/lib/mongodb";

const VALID_STATUSES = new Set<PaymentStatus>([
  "pending",
  "approved",
  "rejected",
]);

export async function GET(request: NextRequest) {
  const admin = await requireAdminSession();
  if (!admin.authorized) {
    return NextResponse.json(
      { ok: false, error: admin.error },
      { status: admin.status },
    );
  }

  const rawStatus = request.nextUrl.searchParams.get("status") as
    | PaymentStatus
    | null;
  const status =
    rawStatus && VALID_STATUSES.has(rawStatus) ? rawStatus : undefined;

  const payments = await listPaymentsForAdmin(status);
  if (payments === null) {
    return NextResponse.json(
      { ok: false, error: "Could not load payments from MongoDB." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, payments });
}
