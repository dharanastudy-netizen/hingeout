"use client";

import { ArrowRight, Bell, Crown, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProUpgradeModal } from "@/components/ProUpgradeModal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export type ProPromoVariant = "headerPill" | "heroNudge" | "sidebar" | "banner";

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
              <span>Get Instant Telegram Alerts</span>
              <Badge variant="primary" className="px-1.5 py-0 text-[10px]">
                ₹99
              </Badge>
            </span>
            <span className="block text-[11px] text-[#475569]">
              HingedOut Pro • Apply before 4,000 others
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

  if (variant === "heroNudge") {
    return (
      <>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-100 bg-[#EEF2FF]/50 px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-[#334155]">
            <Bell aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />
            <span>
              Want off-campus roles like this delivered to your{" "}
              <strong className="font-semibold text-[#0F172A]">
                Telegram in 1-to-1 DMs
              </strong>{" "}
              within minutes?
            </span>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#4F46E5] transition hover:text-[#4338CA]"
          >
            <span>Get HingedOut Pro (₹99)</span>
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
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
              From ₹99
            </span>
          </div>

          <h2 className="mt-3 text-base font-semibold text-[#0F172A]">
            Apply first via 1-to-1 Telegram alerts
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
            Get verified off-campus openings, Pro-only links, and direct HR
            contacts sent straight to your Telegram before crowd hits.
          </p>

          <div className="mt-4 space-y-2">
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={() => setModalOpen(true)}
            >
              <Send aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Unlock Telegram Alerts — ₹99</span>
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

  return (
    <>
      <div className="mt-8 rounded-xl border border-indigo-200 bg-gradient-to-r from-[#EEF2FF]/80 via-white to-[#F8FAFC] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5]">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              <span>HingedOut Pro • One-time pass</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Never miss the next {company ? `${company} or ` : ""}fresher drive
            </p>
            <p className="mt-0.5 text-xs text-[#475569]">
              Instant 1-to-1 Telegram alerts + direct HR contacts &amp; Referral
              Cold-DM templates from ₹99.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button
              variant="softPrimary"
              size="sm"
              onClick={() => setModalOpen(true)}
            >
              <Crown aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Get Pro (₹99)</span>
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
