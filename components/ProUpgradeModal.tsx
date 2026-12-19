"use client";

import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  ExternalLink,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { useMemo, useState } from "react";
import { AUTH_CHANGE_EVENT } from "@/components/AuthForm";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { TelegramConnectActions } from "@/components/TelegramConnectActions";
import type { PublicUserProfile } from "@/lib/auth";
import {
  buildUpiPaymentUri,
  PRO_PAYMENT_DISCLAIMER,
  PRO_PLANS,
  type ProPlanId,
} from "@/lib/pro";
import { SITE_CONFIG } from "@/lib/site";
import { readSavedSlugs, replaceSavedSlugs } from "@/lib/saved-jobs";

export interface ProUpgradeModalProps {
  open: boolean;
  onClose: () => void;
  initialPlan?: ProPlanId;
  isLoggedIn: boolean;
  loginRedirectPath?: string;
}

export function ProUpgradeModal({
  open,
  onClose,
  initialPlan = "pro_3m",
  isLoggedIn,
  loginRedirectPath: _loginRedirectPath = "/pro",
}: ProUpgradeModalProps) {
  void _loginRedirectPath;
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<ProPlanId>(initialPlan);
  const [justAuthenticated, setJustAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<"register" | "login">("register");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authPending, setAuthPending] = useState(false);
  const [authError, setAuthError] = useState<string | undefined>();

  const [utr, setUtr] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [utrError, setUtrError] = useState<string | undefined>();
  const [serverError, setServerError] = useState<string | undefined>();
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [telegramConnectInfo, setTelegramConnectInfo] = useState<{
    startId: string;
    connected: boolean;
  } | null>(null);

  const authenticated = isLoggedIn || justAuthenticated;
  const botUsername =
    process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME?.trim() || "HingedOutProBot";

  const upiId = process.env.NEXT_PUBLIC_UPI_ID?.trim() || "";
  const upiName = process.env.NEXT_PUBLIC_UPI_NAME?.trim() || "HingeOut";
  const upiUri = useMemo(
    () => buildUpiPaymentUri(selectedPlan),
    [selectedPlan],
  );
  const activePlan = PRO_PLANS[selectedPlan];

  const handleQuickAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(undefined);

    const trimmedEmail = authEmail.trim().toLowerCase();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setAuthError("Please enter a valid email address.");
      return;
    }

    if (authMode === "register") {
      if (authName.trim().length < 2) {
        setAuthError("Please enter your full name.");
        return;
      }
      if (authPassword.length < 8) {
        setAuthError("Password must be at least 8 characters.");
        return;
      }
    } else if (!authPassword) {
      setAuthError("Please enter your password.");
      return;
    }

    setAuthPending(true);
    try {
      const endpoint =
        authMode === "register" ? "/api/auth/register" : "/api/auth/login";
      const localSavedSlugs = readSavedSlugs();
      const body =
        authMode === "register"
          ? {
              name: authName.trim(),
              email: trimmedEmail,
              password: authPassword,
              fields: ["tech"],
              rolePreference: "both",
              subscribeAlerts: true,
              localSavedSlugs,
            }
          : {
              email: trimmedEmail,
              password: authPassword,
              localSavedSlugs,
            };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        user?: PublicUserProfile;
      };

      if (!res.ok || !payload.ok || !payload.user) {
        setAuthError(
          payload.error || "Could not sign in right now. Please try again.",
        );
        return;
      }

      replaceSavedSlugs(payload.user.savedJobs.map((item) => item.slug));
      window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
      setJustAuthenticated(true);
      router.refresh();
    } catch {
      setAuthError("Network error while connecting. Please try again.");
    } finally {
      setAuthPending(false);
    }
  };

  const handleCopyUpi = async () => {
    if (!upiId) return;
    try {
      await navigator.clipboard.writeText(upiId);
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmitUtr = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setUtrError(undefined);
    setServerError(undefined);

    const cleanUtr = utr.trim();
    if (!/^\d{12}$/.test(cleanUtr)) {
      setUtrError("Please enter a valid 12-digit UPI Transaction ID (UTR).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/payments/submit-utr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: selectedPlan,
          utr: cleanUtr,
        }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        telegramStartId?: string;
        telegramConnected?: boolean;
      };

      if (!res.ok || !payload.ok) {
        setServerError(
          payload.error || "Could not submit your UTR. Please try again.",
        );
        return;
      }

      setSubmittedMessage(
        payload.message ||
          "Payment received for verification! Your Pro access will be activated within 1–2 hours.",
      );
      if (payload.telegramStartId) {
        setTelegramConnectInfo({
          startId: payload.telegramStartId,
          connected: Boolean(payload.telegramConnected),
        });
      }
      setUtr("");
    } catch {
      setServerError("Network error while submitting UTR. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Unlock HingedOut Pro"
      description="One-time UPI pass — instant 1-to-1 Telegram alerts, Pro exclusives & HR contacts."
      maxWidthClass="max-w-xl"
    >
      {submittedMessage ? (
        <div className="space-y-4 py-4 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
            <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-semibold text-[#0F172A]">
            UTR Submitted for Verification
          </h3>
          <p className="mx-auto max-w-md rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm font-medium text-[#15803D]">
            {submittedMessage}
          </p>
          {telegramConnectInfo && !telegramConnectInfo.connected ? (
            <div className="mx-auto max-w-md rounded-xl border border-indigo-200 bg-[#EEF2FF]/70 p-4 text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                Important — Required to Receive Notifications
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                Connect Telegram Bot Now
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                Without connecting Telegram, we cannot send your instant 1-to-1
                job alerts or payment approval updates. Tap below and press{" "}
                <strong>Start</strong> in Telegram (alerts begin as soon as your
                UTR is verified &amp; approved).
              </p>
              <div className="mt-3">
                <TelegramConnectActions
                  botUsername={botUsername}
                  startId={telegramConnectInfo.startId}
                />
              </div>
            </div>
          ) : null}
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            <Link
              href="/account"
              onClick={onClose}
              className={buttonStyles({ variant: "outline", size: "md" })}
            >
              Go to My Account
            </Link>
            <Button variant="ghost" size="md" onClick={onClose}>
              Done
            </Button>
          </div>
          <p className="pt-2 text-xs text-[#64748B]">
            {PRO_PAYMENT_DISCLAIMER}
          </p>
          <p className="text-xs text-[#64748B]">
            Need help or have any query? Write to us at{" "}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-[#4F46E5] hover:underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* 3-Step Indicator */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-[11px] font-medium text-[#64748B]">
            <span
              className={
                !authenticated ? "font-semibold text-[#4F46E5]" : "text-[#16A34A]"
              }
            >
              1. {authenticated ? "Account Ready ✓" : "Create Account"}
            </span>
            <span aria-hidden="true">→</span>
            <span
              className={
                authenticated ? "font-semibold text-[#4F46E5]" : undefined
              }
            >
              2. Pay UPI &amp; UTR
            </span>
            <span aria-hidden="true">→</span>
            <span>3. Connect Telegram</span>
          </div>

          {/* Plan Selector */}
          <div className="grid gap-3 sm:grid-cols-2">
            {(["pro_1m", "pro_3m"] as const).map((planId) => {
              const plan = PRO_PLANS[planId];
              const selected = selectedPlan === planId;
              return (
                <button
                  key={planId}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setSelectedPlan(planId);
                    setServerError(undefined);
                  }}
                  className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? "border-[#4F46E5] bg-[#EEF2FF]/75 shadow-xs"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">
                        {plan.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        {plan.durationDays} days access
                      </p>
                    </div>
                    {plan.badge ? (
                      <Badge variant="primary">{plan.badge}</Badge>
                    ) : null}
                  </div>
                  <p className="mt-3 text-2xl font-bold text-[#0F172A]">
                    ₹{plan.amount}
                    <span className="ml-1 text-xs font-normal text-[#475569]">
                      one-time
                    </span>
                  </p>
                </button>
              );
            })}
          </div>

          {!authenticated ? (
            <form
              onSubmit={handleQuickAuth}
              className="space-y-3 rounded-2xl border border-indigo-200 bg-[#F8FAFC] p-4"
              noValidate
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {authMode === "register"
                      ? "Step 1: Create your HingeOut account (15 sec)"
                      : "Step 1: Sign in to your HingeOut account"}
                  </p>
                  <p className="text-xs text-[#475569]">
                    We link your Pro pass &amp; Telegram alerts to this account
                    before UPI payment.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode((prev) =>
                      prev === "register" ? "login" : "register",
                    );
                    setAuthError(undefined);
                  }}
                  className="cursor-pointer text-xs font-semibold text-[#4F46E5] underline underline-offset-4 hover:text-[#4338CA]"
                >
                  {authMode === "register"
                    ? "Already have an account? Sign in"
                    : "New here? Create account"}
                </button>
              </div>

              {authMode === "register" ? (
                <Input
                  id="pro-auth-name"
                  type="text"
                  label="Full name"
                  placeholder="Aarav Sharma"
                  value={authName}
                  onChange={(e) => {
                    setAuthName(e.target.value);
                    if (authError) setAuthError(undefined);
                  }}
                  required
                />
              ) : null}

              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  id="pro-auth-email"
                  type="email"
                  label="Email address"
                  placeholder="you@college.edu"
                  value={authEmail}
                  onChange={(e) => {
                    setAuthEmail(e.target.value);
                    if (authError) setAuthError(undefined);
                  }}
                  required
                />
                <Input
                  id="pro-auth-password"
                  type="password"
                  label={
                    authMode === "register"
                      ? "Create password (min 8 chars)"
                      : "Password"
                  }
                  placeholder="••••••••"
                  value={authPassword}
                  onChange={(e) => {
                    setAuthPassword(e.target.value);
                    if (authError) setAuthError(undefined);
                  }}
                  required
                />
              </div>

              {authError ? (
                <p
                  role="alert"
                  className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2 text-xs font-medium text-[#DC2626]"
                >
                  {authError}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                {authMode === "login" ? (
                  <Link
                    href="/forgot-password"
                    onClick={onClose}
                    className="text-xs font-medium text-[#4F46E5] hover:text-[#4338CA] hover:underline"
                  >
                    Forgot password?
                  </Link>
                ) : (
                  <span />
                )}
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={authPending}
                >
                  <span>
                    {authPending
                      ? "Continuing..."
                      : authMode === "register"
                        ? `Create Account & Pay ₹${activePlan.amount}`
                        : `Sign In & Pay ₹${activePlan.amount}`}
                  </span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              </div>
            </form>
          ) : (
            <>
              {/* UPI QR + Mobile App Pay */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                  <div className="flex shrink-0 flex-col items-center rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-xs">
                    {upiId ? (
                      <QRCodeSVG
                        value={upiUri}
                        size={140}
                        level="M"
                        includeMargin={false}
                      />
                    ) : (
                      <div className="flex h-[140px] w-[140px] items-center justify-center text-center text-xs text-[#64748B]">
                        Set NEXT_PUBLIC_UPI_ID in .env.local
                      </div>
                    )}
                    <span className="mt-2 text-[11px] font-medium text-[#475569]">
                      Scan with any UPI app
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-3 text-center sm:text-left">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
                        <Crown aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>
                          Pay ₹{activePlan.amount}.00 to {upiName}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#475569]">
                        Scan the QR using GPay, PhonePe, Paytm, or BHIM, or tap
                        the button below on mobile.
                      </p>
                    </div>

                    {upiId ? (
                      <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                        <code className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]">
                          {upiId}
                        </code>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCopyUpi}
                        >
                          {copiedUpi ? (
                            <Check
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-[#16A34A]"
                            />
                          ) : (
                            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                          )}
                          <span>{copiedUpi ? "Copied" : "Copy UPI ID"}</span>
                        </Button>
                      </div>
                    ) : null}

                    {upiId ? (
                      <div>
                        <a
                          href={upiUri}
                          className={buttonStyles({
                            variant: "softPrimary",
                            size: "sm",
                          })}
                        >
                          <Smartphone aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Pay ₹{activePlan.amount} via UPI App</span>
                          <ExternalLink
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                          />
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* UTR Submission Form */}
              <form onSubmit={handleSubmitUtr} className="space-y-3" noValidate>
                <Input
                  id="pro-utr-input"
                  name="utr"
                  type="text"
                  inputMode="numeric"
                  maxLength={12}
                  label="Enter 12-digit UPI Transaction ID (UTR)"
                  placeholder="e.g. 432198765432"
                  hint="Find the 12-digit UTR / UPI Ref No. in your payment receipt."
                  value={utr}
                  onChange={(e) => {
                    const digitsOnly = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 12);
                    setUtr(digitsOnly);
                    if (utrError) setUtrError(undefined);
                    if (serverError) setServerError(undefined);
                  }}
                  error={utrError}
                  required
                />

                {serverError ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#DC2626]"
                  >
                    {serverError}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#475569]">
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-4 w-4 text-[#16A34A]"
                    />
                    <span>Manual verification within 1–2 hours</span>
                  </span>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting UTR..." : "Submit UTR"}
                  </Button>
                </div>
              </form>
            </>
          )}

          <div className="space-y-1 border-t border-[#F1F5F9] pt-3 text-center text-xs text-[#64748B]">
            <p>{PRO_PAYMENT_DISCLAIMER}</p>
            <p>
              Any query? Write to us on{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-semibold text-[#4F46E5] hover:underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </p>
          </div>
        </div>
      )}
    </Modal>
  );
}
