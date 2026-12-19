"use client";

import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  FileText,
  Lock,
  Send,
  Sparkles,
  Unplug,
} from "lucide-react";
import { useState } from "react";
import { ProUpgradeModal } from "@/components/ProUpgradeModal";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatJobDate } from "@/data/jobs";
import type { PublicUserProfile } from "@/lib/auth";
import type { MongoPaymentRecord } from "@/lib/mongodb";
import { isUserPro, REFERRAL_SWIPE_TEMPLATES } from "@/lib/pro";

interface ProAccountCardProps {
  user: PublicUserProfile;
  recentPayments: MongoPaymentRecord[];
  onTelegramDisconnected: () => void;
}

export function ProAccountCard({
  user,
  recentPayments,
  onTelegramDisconnected,
}: ProAccountCardProps) {
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [swipeOpen, setSwipeOpen] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const proActive = isUserPro(user);
  const botUsername =
    process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME?.trim() || "HingedOutProBot";
  const telegramStartId = user.mongoId || user.id;
  const telegramConnectUrl = `https://t.me/${botUsername}?start=${encodeURIComponent(
    telegramStartId,
  )}`;

  const latestPending = recentPayments.find((p) => p.status === "pending");
  const latestRejected =
    !latestPending && recentPayments[0]?.status === "rejected"
      ? recentPayments[0]
      : null;

  const handleDisconnect = async () => {
    setDisconnecting(true);
    try {
      const res = await fetch("/api/telegram/disconnect", { method: "POST" });
      if (res.ok) {
        onTelegramDisconnected();
      }
    } finally {
      setDisconnecting(false);
    }
  };

  const handleCopyTemplate = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  if (!proActive) {
    return (
      <>
        <section className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-[#EEF2FF]/90 via-white to-[#F8FAFC] p-6 shadow-xs">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary">
                  <Crown aria-hidden="true" className="h-3 w-3" />
                  HingedOut Pro
                </Badge>
                {latestPending ? (
                  <Badge variant="secondary">
                    UTR {latestPending.utr} pending verification
                  </Badge>
                ) : null}
              </div>
              <h2 className="mt-2 text-lg font-bold text-[#0F172A]">
                Get 1-to-1 Telegram Job Alerts &amp; HR Contacts
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Unlock instant Telegram DMs when new jobs drop, Pro-exclusive
                openings, direct recruiter contacts, and our Referral Cold-DM
                Swipe File—starting at ₹99 one-time.
              </p>

              {latestPending ? (
                <div className="mt-3 space-y-2">
                  <p className="text-xs font-medium text-[#4F46E5]">
                    Payment received for verification (₹{latestPending.amount} •
                    UTR {latestPending.utr}). Pro access will be activated
                    within 1–2 hours.
                  </p>
                  {!user.telegramChatId ? (
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#0F172A]">
                        Important: Connect Telegram now so you receive your
                        activation update and Pro job notifications once your
                        UTR is approved.
                      </p>
                      <a
                        href={telegramConnectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonStyles({ variant: "outline", size: "sm" })}
                      >
                        <Send aria-hidden="true" className="h-3.5 w-3.5 text-[#4F46E5]" />
                        <span>Connect Telegram Bot (Required for Alerts)</span>
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ) : (
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16A34A]">
                      <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>
                        Telegram connected — you&apos;ll get an instant DM on
                        approval.
                      </span>
                    </p>
                  )}
                </div>
              ) : latestRejected ? (
                <p className="mt-2 text-xs font-medium text-[#DC2626]">
                  Your recent UTR submission ({latestRejected.utr}) could not be
                  verified. Please double-check your 12-digit UTR and resubmit.
                </p>
              ) : null}
            </div>

            <div className="shrink-0">
              <Button
                variant="primary"
                size="md"
                onClick={() => setUpgradeOpen(true)}
              >
                <Crown aria-hidden="true" className="h-4 w-4" />
                <span>Upgrade to Pro (₹99 / ₹249)</span>
              </Button>
            </div>
          </div>
        </section>

        <ProUpgradeModal
          open={upgradeOpen}
          onClose={() => setUpgradeOpen(false)}
          isLoggedIn
          loginRedirectPath="/account"
        />
      </>
    );
  }

  const expiryText = user.proExpiresAt
    ? formatJobDate(user.proExpiresAt.slice(0, 10))
    : "";

  return (
    <>
      <section className="space-y-4 rounded-2xl border border-indigo-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F5F9] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
              <Crown aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-[#0F172A]">
                  HingedOut Pro Active
                </h2>
                <Badge variant="success">Active</Badge>
              </div>
              <p className="text-xs text-[#475569]">
                Valid until {expiryText || "active period"} • Unlimited Pro
                jobs &amp; HR contacts unlocked
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setUpgradeOpen(true)}
          >
            Extend Pass
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Telegram Alerts Box */}
          {user.telegramChatId ? (
            <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
              <div>
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 text-[#16A34A]"
                  />
                  <span className="text-sm font-semibold text-[#0F172A]">
                    Telegram Alerts Active
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#475569]">
                  1-to-1 instant Pro job DMs are connected to your Telegram
                  account.
                </p>
              </div>
              <div className="mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDisconnect}
                  disabled={disconnecting}
                >
                  <Unplug aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{disconnecting ? "Disconnecting..." : "Disconnect"}</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between rounded-xl border border-indigo-200 bg-[#EEF2FF]/70 p-4">
              <div>
                <div className="flex items-center gap-2">
                  <Send aria-hidden="true" className="h-4 w-4 text-[#4F46E5]" />
                  <span className="text-sm font-semibold text-[#0F172A]">
                    Enable Instant Telegram Alerts
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#475569]">
                  Tap below, then press <strong>Start</strong> in Telegram to
                  receive 1-to-1 Pro job alerts in under 30 minutes.
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {telegramConnectUrl ? (
                  <a
                    href={telegramConnectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({ variant: "primary", size: "sm" })}
                  >
                    <Send aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Connect Telegram Bot</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D97706]">
                    <Lock aria-hidden="true" className="h-3.5 w-3.5" />
                    Set NEXT_PUBLIC_TELEGRAM_BOT_USERNAME in env
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Pro Welcome Box / Referral Cold-DM Swipe File */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles
                  aria-hidden="true"
                  className="h-4 w-4 text-[#4F46E5]"
                />
                <span className="text-sm font-semibold text-[#0F172A]">
                  Pro Welcome Box
                </span>
              </div>
              <p className="mt-1 text-xs text-[#475569]">
                Copy high-converting LinkedIn referral DMs and cold HR emails to
                pair with unlocked recruiter contacts.
              </p>
            </div>
            <div className="mt-4">
              <Button
                variant="softPrimary"
                size="sm"
                onClick={() => setSwipeOpen(true)}
              >
                <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Open Referral Cold-DM Swipe File</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Modal
        open={swipeOpen}
        onClose={() => setSwipeOpen(false)}
        title="Referral Cold-DM Swipe File"
        description="Customize the bracketed fields and send within 30 minutes of a job alert."
        maxWidthClass="max-w-2xl"
      >
        <div className="space-y-4">
          {REFERRAL_SWIPE_TEMPLATES.map((tpl) => {
            const isCopied = copiedId === tpl.id;
            return (
              <div
                key={tpl.id}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F172A]">
                      {tpl.title}
                    </h3>
                    <p className="text-xs text-[#475569]">{tpl.audience}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyTemplate(tpl.id, tpl.message)}
                  >
                    {isCopied ? (
                      <Check
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#16A34A]"
                      />
                    ) : (
                      <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                    )}
                    <span>{isCopied ? "Copied" : "Copy template"}</span>
                  </Button>
                </div>
                <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-[#E2E8F0] bg-white p-3 font-sans text-xs leading-relaxed text-[#0F172A]">
                  {tpl.message}
                </pre>
              </div>
            );
          })}
        </div>
      </Modal>

      <ProUpgradeModal
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        isLoggedIn
        loginRedirectPath="/account"
      />
    </>
  );
}
