"use client";

import {
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  Crown,
  Lock,
  Mail,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ProUpgradeModal } from "@/components/ProUpgradeModal";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonStyles } from "@/components/ui/Button";
import {
  PRO_PAYMENT_DISCLAIMER,
  PRO_PLANS,
  type ProPlanId,
} from "@/lib/pro";
import { SITE_CONFIG } from "@/lib/site";

export interface ProProofJob {
  id: string;
  slug: string;
  company: string;
  title: string;
  location: string;
  postedAtFormatted: string;
  isPremium: boolean;
}

interface ProLandingClientProps {
  isLoggedIn: boolean;
  isProActive: boolean;
  proExpiresAtFormatted: string | null;
  proofJobs: ProProofJob[];
  autoOpenModal?: boolean;
  initialPlan?: ProPlanId;
}

export function ProLandingClient({
  isLoggedIn,
  isProActive,
  proExpiresAtFormatted,
  proofJobs,
  autoOpenModal = false,
  initialPlan = "pro_3m",
}: ProLandingClientProps) {
  const [modalOpen, setModalOpen] = useState(autoOpenModal);
  const [selectedPlan, setSelectedPlan] = useState<ProPlanId>(initialPlan);

  const openModalForPlan = (planId: ProPlanId) => {
    setSelectedPlan(planId);
    setModalOpen(true);
  };

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-linear-to-b from-indigo-50/80 to-transparent"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="primary" className="mb-4 px-3 py-1">
              <Crown aria-hidden="true" className="h-3.5 w-3.5" />
              HingedOut Pro • Direct 1-to-1 Telegram Alerts
            </Badge>

            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl sm:leading-[1.12]">
              Apply First. Get More Interview Calls.
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Get verified off-campus jobs, Pro-exclusive openings, and direct HR
              contacts delivered straight to your Telegram in 1-to-1 DMs—within
              minutes of posting. One-time UPI pass starting at ₹99.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {isProActive ? (
                <Link
                  href="/account"
                  className={buttonStyles({ variant: "primary", size: "lg" })}
                >
                  <Crown aria-hidden="true" className="h-4 w-4" />
                  <span>
                    Pro Active
                    {proExpiresAtFormatted
                      ? ` (until ${proExpiresAtFormatted})`
                      : ""}{" "}
                    — Open Account
                  </span>
                </Link>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => openModalForPlan("pro_3m")}
                >
                  <Crown aria-hidden="true" className="h-4 w-4" />
                  <span>Get HingedOut Pro — ₹99 / ₹249</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              )}

              <Link
                href="/jobs"
                className={buttonStyles({ variant: "outline", size: "lg" })}
              >
                Browse Free Listings
              </Link>
            </div>

            <p className="mt-4 text-xs font-medium text-[#475569]">
              One-time UPI payment • No auto-renewal • Instant 1-to-1 Telegram
              bot connection after approval
            </p>
          </div>

          {/* Stats Strip */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-center">
              <p className="text-2xl font-bold text-[#4F46E5]">₹99</p>
              <p className="mt-0.5 text-xs font-medium text-[#475569]">
                1-Month UPI Pass
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-center">
              <p className="text-2xl font-bold text-[#4F46E5]">1-to-1</p>
              <p className="mt-0.5 text-xs font-medium text-[#475569]">
                Telegram DM Alerts
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-center">
              <p className="text-2xl font-bold text-[#0F172A]">Direct</p>
              <p className="mt-0.5 text-xs font-medium text-[#475569]">
                HR Emails &amp; Contacts
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-center">
              <p className="text-2xl font-bold text-[#16A34A]">Zero</p>
              <p className="mt-0.5 text-xs font-medium text-[#475569]">
                Recurring Subscriptions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              The Problem
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Why most off-campus applications get ignored
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-[#D97706]">
                <Clock aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
                You&apos;re Always Late
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                By the time a role goes viral on LinkedIn or Instagram, 800+
                applicants have already submitted. Your resume sits at the
                bottom.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                <RefreshCw aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
                Hours Wasted Checking Portals
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Refreshing career pages across dozens of companies every evening
                takes hours—and you still miss short-window drives.
              </p>
            </div>

            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F46E5] text-white">
                <Users aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#0F172A]">
                4 Applicants vs. 4,000
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Same resume, dramatically better timing. Applying in the first
                30 minutes—and DMing the right recruiter—puts you at the front
                of the queue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-[#E2E8F0] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              How It Works
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              From job drop to your Telegram in 3 steps
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white">
                1
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#0F172A]">
                Pick Your UPI Pass
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                Pay ₹99 (30 days) or ₹249 (90 days) via UPI QR and submit your
                12-digit UTR number for quick verification.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white">
                2
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#0F172A]">
                Connect Telegram in 1 Tap
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                Click <strong>Enable Instant Telegram Alerts</strong> in your
                Account page and press Start in our Telegram Bot.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white">
                3
              </span>
              <h3 className="mt-4 text-base font-semibold text-[#0F172A]">
                Apply First with HR Contacts
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                Receive instant DM alerts, unlock Pro-exclusive roles &amp; HR
                emails, and use the Referral Cold-DM Swipe File.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Proof */}
      {proofJobs.length > 0 ? (
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                  Live Proof
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                  Real jobs recently curated on HingeOut
                </h2>
              </div>
              <Link
                href="/jobs"
                className="text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA]"
              >
                Explore all jobs →
              </Link>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {proofJobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/jobs/${job.slug}`}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition hover:border-[#CBD5E1] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#4F46E5]">
                        {job.company}
                      </span>
                      {job.isPremium ? (
                        <Badge variant="primary">
                          <Lock aria-hidden="true" className="h-3 w-3" />
                          Pro Exclusive
                        </Badge>
                      ) : (
                        <Badge variant="neutral">Verified</Badge>
                      )}
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-[#0F172A]">
                      {job.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569]">
                      {job.location}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-medium text-[#94A3B8]">
                    Posted {job.postedAtFormatted}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Pricing */}
      <section
        id="pricing"
        className="border-t border-[#E2E8F0] bg-white py-14 sm:py-18"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              Simple One-Time Passes
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Choose your HingedOut Pro pass
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Zero hidden fees or auto-renewals. Pay once via UPI QR.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {(["pro_1m", "pro_3m"] as const).map((planId) => {
              const plan = PRO_PLANS[planId];
              const featured = planId === "pro_3m";
              return (
                <div
                  key={planId}
                  className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                    featured
                      ? "border-[#4F46E5] bg-[#EEF2FF]/45 shadow-md"
                      : "border-[#E2E8F0] bg-[#F8FAFC] shadow-xs"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#0F172A]">
                        {plan.name}
                      </h3>
                      {plan.badge ? (
                        <Badge variant="primary">
                          <Sparkles aria-hidden="true" className="h-3 w-3" />
                          {plan.badge}
                        </Badge>
                      ) : null}
                    </div>
                    <p className="mt-1 text-xs text-[#475569]">
                      {plan.tagline}
                    </p>
                    <p className="mt-5 text-4xl font-bold text-[#0F172A]">
                      ₹{plan.amount}
                      <span className="ml-1.5 text-sm font-medium text-[#475569]">
                        / {plan.durationDays} days
                      </span>
                    </p>

                    <ul className="mt-6 space-y-2.5 text-sm text-[#475569]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Button
                      variant={featured ? "primary" : "outline"}
                      size="lg"
                      fullWidth
                      onClick={() => openModalForPlan(planId)}
                    >
                      <Send aria-hidden="true" className="h-4 w-4" />
                      <span>Get {plan.name} — ₹{plan.amount}</span>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-[#475569]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#16A34A]" />
              Direct NPCI UPI QR
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bell aria-hidden="true" className="h-4 w-4 text-[#4F46E5]" />
              1-to-1 Telegram DM Alerts
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail aria-hidden="true" className="h-4 w-4 text-[#2563EB]" />
              HR Contacts &amp; Cold-DM Templates
            </span>
          </div>

          <p className="mt-5 text-center text-xs text-[#64748B]">
            {PRO_PAYMENT_DISCLAIMER}
          </p>
          <p className="mt-2 text-center text-xs text-[#64748B]">
            In any case or query, write to us on{" "}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-[#4F46E5] hover:underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            .
          </p>
        </div>
      </section>

      <ProUpgradeModal
        key={selectedPlan}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialPlan={selectedPlan}
        isLoggedIn={isLoggedIn}
        loginRedirectPath={`/pro?upgrade=1&plan=${selectedPlan}`}
      />
    </div>
  );
}
