import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminPaymentsManager } from "@/components/AdminPaymentsManager";
import { AdminAccessDenied, AdminShell } from "@/components/AdminShell";
import { requireAdminSession } from "@/lib/admin-auth";
import { listPaymentsForAdmin } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Payments",
  robots: { index: false, follow: false },
};

export default async function AdminPaymentsPage() {
  const admin = await requireAdminSession();

  if (!admin.authorized) {
    if (admin.status === 401) {
      redirect("/login?next=/admin/payments");
    }
    return <AdminAccessDenied />;
  }

  const payments = (await listPaymentsForAdmin()) ?? [];

  return (
    <AdminShell activeTab="payments" adminEmail={admin.user.email}>
      <AdminPaymentsManager initialPayments={payments} />
    </AdminShell>
  );
}
