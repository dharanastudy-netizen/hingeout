import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminJobsManager } from "@/components/AdminJobsManager";
import { AdminAccessDenied, AdminShell } from "@/components/AdminShell";
import { requireAdminSession } from "@/lib/admin-auth";
import { getAllJobsFromStore } from "@/lib/jobs-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Jobs",
  robots: { index: false, follow: false },
};

export default async function AdminJobsPage() {
  const admin = await requireAdminSession();

  if (!admin.authorized) {
    if (admin.status === 401) {
      redirect("/login?next=/admin/jobs");
    }
    return <AdminAccessDenied />;
  }

  const allJobs = await getAllJobsFromStore();

  return (
    <AdminShell activeTab="jobs" adminEmail={admin.user.email}>
      <AdminJobsManager initialJobs={allJobs} />
    </AdminShell>
  );
}
