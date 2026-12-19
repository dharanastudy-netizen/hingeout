"use client";

import { ArrowRight, Crown, Send, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProUpgradeModal } from "@/components/ProUpgradeModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export type ProPromoVariant = "headerPill" | "sidebar" | "banner" | "stickyBottom";

interface ProPromoCardProps {
  variant: ProPromoVariant;
  isLoggedIn: boolean;
  loginRedirectPath: string;
  company?: string;
}

export function ProPromoCard({
  variant,
  isLoggedIn,
  loginRedirectPath,
  company,
}: ProPromoCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const modal = (
    <ProUpgradeModal
      open={modalOpen}
      onClose={() => setModalOpen(false)}
      isLoggedIn={isLoggedIn}
      loginRedirectPath={loginRedirectPath}
    />
  );

  if (variant === "headerPill") {
    return (
      <>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-indigo-200 bg-white px-3.5 py-2.5 text-left shadow-xs transition hover:border-[#4F46E5] hover:bg-[#EEF2FF]/60"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#4F46E5]">
            <Send aria-hidden="true" className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
              <span>Apply First on Telegram</span>
              <Badge variant="primary" className="px-1.5 py-0 text-[10px]">
                ₹99
              </Badge>
            </span>
            <span className="block text-[11px] text-[#475569]">
              Beat 4,000+ applicants • Get alerts in 30 min
            </span>
          </span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#4F46E5] transition-transform group-hover:translate-x-0.5"
          />
        </button>
        {modal}
      </>
    );
  }

  if (variant === "sidebar") {
    return (
      <>
        <section className="rounded-2xl border border-indigo-200 bg-gradient-to-b from-[#EEF2FF]/80 to-white p-6 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="primary">
              <Crown aria-hidden="true" className="h-3 w-3" />
              HingedOut Pro
            </Badge>
            <span className="text-xs font-semibold text-[#4F46E5]">
              One-time ₹99
            </span>
          </div>

          <h2 className="mt-3 text-base font-semibold text-[#0F172A]">
            Be in the first 30 applicants, not #4,000
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
            Get verified off-campus openings, Pro-only links, and direct HR
            emails in 1-to-1 Telegram DMs before LinkedIn gets crowded.
          </p>

          <div className="mt-4 space-y-2">
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={() => setModalOpen(true)}
            >
              <Send aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Get Early Alerts — ₹99</span>
            </Button>
            <Link
              href="/pro"
              className="inline-flex w-full items-center justify-center gap-1 py-1 text-xs font-medium text-[#475569] transition hover:text-[#4F46E5]"
            >
              <span>See Pro benefits &amp; ₹249 sprint pass</span>
              <ArrowRight aria-hidden="true" className="h-3 w-3" />
            </Link>
          </div>
        </section>
        {modal}
      </>
    );
  }

  if (variant === "stickyBottom") {
    if (dismissed && !modalOpen) {
      return null;
    }

    return (
      <>
        {!dismissed ? (
          <div
            role="region"
            aria-label="HingedOut Pro early job alerts"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-indigo-200 bg-white/95 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.14)] backdrop-blur-md"
          >
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-3.5 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] sm:flex">
                  <Crown aria-hidden="true" className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex max-w-full items-center truncate rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[10px] font-semibold text-[#4F46E5]">
                      <span className="sm:hidden">30m early • Beat 4k+</span>
                      <span className="hidden sm:inline">
                        Apply in first 30 min • Beat 4,000+ crowd
                      </span>
                    </span>
                    <span className="hidden text-[11px] font-medium text-[#64748B] md:inline">
                      One-time ₹99 pass
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs font-semibold text-[#0F172A] sm:text-sm">
                    <span className="sm:hidden">
                      Telegram alerts &amp; HR
                    </span>
                    <span className="hidden sm:inline">
                      Get off-campus alerts &amp; direct HR contacts 1-to-1 on
                      Telegram
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setModalOpen(true)}
                  className="whitespace-nowrap shadow-xs"
                >
                  <Send
                    aria-hidden="true"
                    className="hidden h-3.5 w-3.5 sm:inline"
                  />
                  <span className="sm:hidden">Get Pro ₹99</span>
                  <span className="hidden sm:inline">
                    Get Early Alerts — ₹99
                  </span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Button>
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  aria-label="Dismiss HingedOut Pro bar"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
        {modal}
      </>
    );
  }

  return (
    <>
      <div className="mt-8 rounded-xl border border-indigo-200 bg-gradient-to-r from-[#EEF2FF]/80 via-white to-[#F8FAFC] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5]">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              <span>HingedOut Pro • Apply before the crowd</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Want {company ? `${company} & ` : ""}off-campus drives 30 min
              early on Telegram?
            </p>
            <p className="mt-0.5 text-xs text-[#475569]">
              Get 1-to-1 Telegram alerts + direct HR contacts &amp; Referral
              Cold-DM templates from ₹99 one-time.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button
              variant="softPrimary"
              size="sm"
              onClick={() => setModalOpen(true)}
            >
              <Crown aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Get Early Alerts — ₹99</span>
            </Button>
            <Link
              href="/pro"
              className="px-2 py-1 text-xs font-medium text-[#475569] transition hover:text-[#4F46E5]"
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>
      {modal}
    </>
  );
}
