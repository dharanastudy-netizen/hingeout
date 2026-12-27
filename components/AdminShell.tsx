import { BarChart3, Briefcase, CreditCard, Send, ShieldAlert } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui/Button";

export function AdminAccessDenied({
  userEmail,
}: {
  userEmail?: string | null;
}) {
  return (
    <div className="bg-[#F8FAFC] py-14">
      <div className="mx-auto max-w-lg px-4 sm:px-6">
        <div className="rounded-2xl border border-[#FECACA] bg-white p-8 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-[#DC2626]">
            <ShieldAlert aria-hidden="true" className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-[#0F172A]">
            Admin Access Required
          </h1>
          <p className="mt-2 text-sm text-[#475569]">
            {userEmail ? (
              <>
                Signed in as <strong>{userEmail}</strong>, which does not match{" "}
                <code>ADMIN_EMAIL</code>.
              </>
            ) : (
              <>Please sign in with your configured admin email account.</>
            )}
          </p>
          <div className="mt-6 flex justify-center gap-2.5">
            <Link
              href="/account"
              className={buttonStyles({ variant: "outline", size: "sm" })}
            >
              Back to Account
            </Link>
            <Link
              href="/"
              className={buttonStyles({ variant: "primary", size: "sm" })}
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminShell({
  activeTab,
  adminEmail,
  children,
}: {
  activeTab: "jobs" | "payments" | "telegram" | "analytics";
  adminEmail: string;
  children: ReactNode;
}) {
  const titleByTab = {
    jobs: "Manage Jobs & Telegram Alerts",
    payments: "Verify UPI Payments",
    telegram: "Telegram Bot & Delivery Log",
    analytics: "Visitor & Conversion Analytics",
  } as const;

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              HingeOut Pro Admin
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0F172A]">
              {titleByTab[activeTab]}
            </h1>
            <p className="mt-1 text-xs text-[#475569]">
              Signed in as <strong>{adminEmail}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/jobs"
              className={buttonStyles({
                variant: activeTab === "jobs" ? "primary" : "outline",
                size: "sm",
              })}
            >
              <Briefcase aria-hidden="true" className="h-4 w-4" />
              <span>Jobs</span>
            </Link>
            <Link
              href="/admin/payments"
              className={buttonStyles({
                variant: activeTab === "payments" ? "primary" : "outline",
                size: "sm",
              })}
            >
              <CreditCard aria-hidden="true" className="h-4 w-4" />
              <span>Pending Payments</span>
            </Link>
            <Link
              href="/admin/telegram"
              className={buttonStyles({
                variant: activeTab === "telegram" ? "primary" : "outline",
                size: "sm",
              })}
            >
              <Send aria-hidden="true" className="h-4 w-4" />
              <span>Telegram Bot</span>
            </Link>
            <Link
              href="/dashboard"
              className={buttonStyles({
                variant: activeTab === "analytics" ? "primary" : "outline",
                size: "sm",
              })}
            >
              <BarChart3 aria-hidden="true" className="h-4 w-4" />
              <span>Analytics</span>
            </Link>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
