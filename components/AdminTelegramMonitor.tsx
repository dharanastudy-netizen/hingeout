"use client";

import {
  CheckCircle2,
  MousePointerClick,
  RefreshCw,
  Send,
  ShieldAlert,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type {
  TelegramBotMonitorData,
  TelegramDeliveryStatus,
} from "@/lib/mongodb";

type DeliveryFilter = "all" | "delivered" | "clicked" | "failed";

function formatShortTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function renderStatusBadge(status: TelegramDeliveryStatus) {
  if (status === "delivered") {
    return (
      <Badge variant="success">
        <CheckCircle2 aria-hidden="true" className="h-3 w-3" />
        Delivered
      </Badge>
    );
  }
  if (status === "blocked") {
    return (
      <Badge variant="danger">
        <ShieldAlert aria-hidden="true" className="h-3 w-3" />
        Blocked bot
      </Badge>
    );
  }
  return <Badge variant="warning">Failed</Badge>;
}

export function AdminTelegramMonitor({
  initialData,
}: {
  initialData: TelegramBotMonitorData;
}) {
  const [data, setData] = useState<TelegramBotMonitorData>(initialData);
  const [filter, setFilter] = useState<DeliveryFilter>("all");
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/telegram", { cache: "no-store" });
      const payload = (await res.json()) as {
        ok?: boolean;
        data?: TelegramBotMonitorData;
      };
      if (res.ok && payload.ok && payload.data) {
        setData(payload.data);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const filteredDeliveries = data.deliveries.filter((item) => {
    if (filter === "delivered") return item.status === "delivered";
    if (filter === "clicked") return Boolean(item.clickedAt);
    if (filter === "failed") {
      return item.status === "blocked" || item.status === "failed";
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Compact Stats Row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#475569]">
            <span>Bot Users Connected</span>
            <Users aria-hidden="true" className="h-4 w-4 text-[#4F46E5]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0F172A]">
            {data.stats.totalConnectedUsers}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            {data.stats.activeProConnected} of {data.stats.activeProTotal}{" "}
            active Pro • {data.stats.freeConnected} free/expired
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#475569]">
            <span>Job DMs Delivered (30d)</span>
            <Send aria-hidden="true" className="h-4 w-4 text-[#16A34A]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0F172A]">
            {data.stats.delivered30d}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            {data.stats.blockedOrFailed30d} blocked / failed
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#475569]">
            <span>Opened from Telegram (30d)</span>
            <MousePointerClick
              aria-hidden="true"
              className="h-4 w-4 text-[#2563EB]"
            />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0F172A]">
            {data.stats.clicked30d}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            Logs auto-delete after 30 days
          </p>
        </div>
      </div>

      {/* Connected Bot & Pro Users */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-[#0F172A]">
              Bot Subscribers &amp; Pro Status
            </h2>
            <p className="text-xs text-[#64748B]">
              Read directly from existing user profiles (zero extra DB storage).
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw
              aria-hidden="true"
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>Refresh</span>
          </Button>
        </div>

        <div className="table-wrapper mt-4 rounded-xl border border-[#E2E8F0]">
          <table className="responsive-table text-sm">
            <thead className="bg-[#F1F5F9] text-left text-xs font-semibold uppercase tracking-wider text-[#475569]">
              <tr>
                <th className="px-4 py-3">User Email</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Telegram Bot</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {data.users.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-6 text-center text-xs text-[#64748B]"
                  >
                    No Pro or Telegram-connected users yet.
                  </td>
                </tr>
              ) : (
                data.users.map((user) => (
                  <tr key={user.email} className="hover:bg-[#F8FAFC]">
                    <td
                      data-label="Email"
                      className="px-4 py-3 font-medium text-[#0F172A]"
                    >
                      {user.email}
                    </td>
                    <td data-label="Plan" className="px-4 py-3">
                      <Badge variant={user.isProActive ? "primary" : "neutral"}>
                        {user.isProActive ? "Pro Active" : "Free / Expired"}
                      </Badge>
                    </td>
                    <td data-label="Telegram" className="px-4 py-3">
                      <Badge
                        variant={user.telegramConnected ? "success" : "warning"}
                      >
                        {user.telegramConnected
                          ? "Connected"
                          : "Not connected yet"}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Latest 50 Minimal Job Deliveries */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#0F172A]">
              Recent Job Deliveries (Latest 50)
            </h2>
            <p className="text-xs text-[#64748B]">
              Shows exact Pro users who received each job alert and whether they
              opened the link.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { key: "all", label: "All" },
                { key: "delivered", label: "Delivered" },
                { key: "clicked", label: "Opened" },
                { key: "failed", label: "Blocked / Failed" },
              ] as const
            ).map((tab) => (
              <Button
                key={tab.key}
                size="sm"
                variant={filter === tab.key ? "primary" : "outline"}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="table-wrapper mt-4 rounded-xl border border-[#E2E8F0]">
          <table className="responsive-table text-sm">
            <thead className="bg-[#F1F5F9] text-left text-xs font-semibold uppercase tracking-wider text-[#475569]">
              <tr>
                <th className="px-4 py-3">Job Delivered</th>
                <th className="px-4 py-3">Recipient</th>
                <th className="px-4 py-3">Delivery Status</th>
                <th className="px-4 py-3">Sent (IST)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {filteredDeliveries.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-xs text-[#64748B]"
                  >
                    No delivery logs matching this filter yet. Future{" "}
                    <strong>Send Telegram Alert</strong> broadcasts will appear
                    here.
                  </td>
                </tr>
              ) : (
                filteredDeliveries.map((row) => (
                  <tr
                    key={row.id || `${row.jobSlug}-${row.userEmail}-${row.sentAt}`}
                    className="hover:bg-[#F8FAFC]"
                  >
                    <td data-label="Job" className="px-4 py-3">
                      <Link
                        href={`/jobs/${row.jobSlug}`}
                        className="font-semibold text-[#0F172A] hover:text-[#4F46E5]"
                      >
                        {row.jobTitle}
                      </Link>
                      <p className="text-xs text-[#64748B]">{row.company}</p>
                    </td>
                    <td
                      data-label="Recipient"
                      className="px-4 py-3 text-xs font-medium text-[#0F172A]"
                    >
                      {row.userEmail}
                    </td>
                    <td data-label="Status" className="px-4 py-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {renderStatusBadge(row.status)}
                        {row.clickedAt ? (
                          <Badge variant="primary">
                            Opened {formatShortTime(row.clickedAt)}
                          </Badge>
                        ) : null}
                      </div>
                    </td>
                    <td
                      data-label="Sent"
                      className="px-4 py-3 text-xs text-[#475569]"
                    >
                      {formatShortTime(row.sentAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
