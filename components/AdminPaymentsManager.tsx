"use client";

import { Check, RefreshCw, X } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import type { MongoPaymentRecord, PaymentStatus } from "@/lib/mongodb";
import { PRO_PLANS } from "@/lib/pro";

interface AdminPaymentsManagerProps {
  initialPayments: MongoPaymentRecord[];
}

export function AdminPaymentsManager({
  initialPayments,
}: AdminPaymentsManagerProps) {
  const { showToast } = useToast();
  const [payments, setPayments] =
    useState<MongoPaymentRecord[]>(initialPayments);
  const [filter, setFilter] = useState<"all" | PaymentStatus>("pending");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const filtered =
    filter === "all"
      ? payments
      : payments.filter((item) => item.status === filter);

  const pendingCount = payments.filter((p) => p.status === "pending").length;

  const refreshPayments = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/payments", { cache: "no-store" });
      const payload = (await res.json()) as {
        ok?: boolean;
        payments?: MongoPaymentRecord[];
      };
      if (res.ok && payload.ok && payload.payments) {
        setPayments(payload.payments);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const handleAction = async (
    payment: MongoPaymentRecord,
    action: "approve" | "reject",
  ) => {
    if (!payment.id) return;
    setBusyId(payment.id);
    try {
      const res = await fetch(`/api/admin/payments/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentId: payment.id }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        payment?: MongoPaymentRecord;
        telegramNotified?: boolean;
      };

      if (!res.ok || !payload.ok || !payload.payment) {
        showToast({
          title: `Could not ${action} payment`,
          description: payload.error || "Please try again.",
          tone: "error",
        });
        return;
      }

      setPayments((prev) =>
        prev.map((item) =>
          item.id === payment.id ? payload.payment! : item,
        ),
      );

      showToast({
        title:
          action === "approve"
            ? "Pro access activated"
            : "Payment marked rejected",
        description:
          action === "approve"
            ? `${payment.userEmail} upgraded${payload.telegramNotified ? " + Telegram DM sent" : ""}.`
            : `UTR ${payment.utr} rejected.`,
        tone: action === "approve" ? "success" : "info",
      });
    } catch {
      showToast({
        title: "Network error",
        description: "Unable to update payment status.",
        tone: "error",
      });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["pending", "approved", "rejected", "all"] as const).map((tab) => (
            <Button
              key={tab}
              variant={filter === tab ? "primary" : "outline"}
              size="sm"
              onClick={() => setFilter(tab)}
            >
              <span className="capitalize">{tab}</span>
              {tab === "pending" && pendingCount > 0 ? (
                <span className="ml-1 rounded-full bg-white/20 px-1.5 text-xs">
                  {pendingCount}
                </span>
              ) : null}
            </Button>
          ))}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={refreshPayments}
          disabled={refreshing}
        >
          <RefreshCw
            aria-hidden="true"
            className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
          />
          <span>Refresh</span>
        </Button>
      </div>

      {filtered.length > 0 ? (
        <div className="table-wrapper mt-5 rounded-xl border border-[#E2E8F0]">
          <table className="responsive-table text-sm">
            <thead className="bg-[#F1F5F9] text-left text-xs font-semibold uppercase tracking-wider text-[#475569]">
              <tr>
                <th className="px-4 py-3">User Email</th>
                <th className="px-4 py-3">Plan &amp; Amount</th>
                <th className="px-4 py-3">UTR</th>
                <th className="px-4 py-3">Submitted Time</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {filtered.map((payment) => {
                const plan = PRO_PLANS[payment.planId];
                const isBusy = busyId === payment.id;
                return (
                  <tr
                    key={payment.id || payment.utr}
                    className="hover:bg-[#F8FAFC]"
                  >
                    <td
                      data-label="User Email"
                      className="px-4 py-3 font-medium text-[#0F172A]"
                    >
                      {payment.userEmail}
                    </td>
                    <td
                      data-label="Plan"
                      className="px-4 py-3 text-[#475569]"
                    >
                      <span className="font-semibold text-[#0F172A]">
                        ₹{payment.amount}
                      </span>{" "}
                      • {plan?.name ?? payment.planId}
                    </td>
                    <td data-label="UTR" className="px-4 py-3">
                      <code className="rounded bg-[#F1F5F9] px-2 py-1 text-xs font-semibold text-[#0F172A]">
                        {payment.utr}
                      </code>
                    </td>
                    <td
                      data-label="Submitted"
                      className="px-4 py-3 text-xs text-[#475569]"
                    >
                      {payment.createdAt
                        ? new Date(payment.createdAt).toLocaleString()
                        : "—"}
                    </td>
                    <td data-label="Status" className="px-4 py-3">
                      <Badge
                        variant={
                          payment.status === "approved"
                            ? "success"
                            : payment.status === "rejected"
                              ? "danger"
                              : "secondary"
                        }
                      >
                        {payment.status}
                      </Badge>
                    </td>
                    <td data-label="Actions" className="px-4 py-3 text-right">
                      {payment.status === "pending" ? (
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="softSuccess"
                            size="sm"
                            disabled={isBusy}
                            onClick={() => handleAction(payment, "approve")}
                          >
                            <Check aria-hidden="true" className="h-3.5 w-3.5" />
                            <span>Approve</span>
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={isBusy}
                            onClick={() => handleAction(payment, "reject")}
                          >
                            <X aria-hidden="true" className="h-3.5 w-3.5" />
                            <span>Reject</span>
                          </Button>
                        </div>
                      ) : (
                        <span className="text-xs text-[#94A3B8]">
                          Processed
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-5 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-6 text-center text-sm text-[#475569]">
          No {filter === "all" ? "" : `${filter} `}payments found.
        </p>
      )}
    </section>
  );
}
