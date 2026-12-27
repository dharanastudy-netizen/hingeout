import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminAccessDenied, AdminShell } from "@/components/AdminShell";
import { AnalyticsDashboard } from "@/components/AnalyticsDashboard";
import { requireAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Visitor Analytics",
  description: "Private visitor, job view, and click analytics for HingeOut.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardPage() {
  const admin = await requireAdminSession();

  if (!admin.authorized) {
    if (admin.status === 401) {
      redirect("/login?next=/dashboard");
    }
    return <AdminAccessDenied />;
  }

  return (
    <AdminShell activeTab="analytics" adminEmail={admin.user.email}>
      <AnalyticsDashboard />
    </AdminShell>
  );
}
