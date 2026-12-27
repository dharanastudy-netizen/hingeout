import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminAccessDenied, AdminShell } from "@/components/AdminShell";
import { AdminTelegramMonitor } from "@/components/AdminTelegramMonitor";
import { requireAdminSession } from "@/lib/admin-auth";
import { getTelegramBotMonitorData } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Telegram Bot",
  robots: { index: false, follow: false },
};

export default async function AdminTelegramPage() {
  const admin = await requireAdminSession();

  if (!admin.authorized) {
    if (admin.status === 401) {
      redirect("/login?next=/admin/telegram");
    }
    return <AdminAccessDenied />;
  }

  const monitorData = (await getTelegramBotMonitorData(50)) ?? {
    stats: {
      totalConnectedUsers: 0,
      activeProConnected: 0,
      activeProTotal: 0,
      freeConnected: 0,
      delivered30d: 0,
      clicked30d: 0,
      blockedOrFailed30d: 0,
    },
    users: [],
    deliveries: [],
  };

  return (
    <AdminShell activeTab="telegram" adminEmail={admin.user.email}>
      <AdminTelegramMonitor initialData={monitorData} />
    </AdminShell>
  );
}
