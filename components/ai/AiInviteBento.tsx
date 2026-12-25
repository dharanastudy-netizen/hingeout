"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Flag,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AiAgentLogo } from "@/components/ai/AiAgentLogo";
import { useToast } from "@/components/ui/Toast";
import type {
  AiInviteLinkRecord,
  AiInvitePoolCounts,
  SiteVisitorMetrics,
} from "@/lib/ai-invites";

interface AiInviteBentoProps {
  initialCounts: AiInvitePoolCounts;
  visitorStats: SiteVisitorMetrics;
}

const CORE_AGENT_TOOLS = [
  {
    label: "ChatGPT Dots Safety Rules",
    href: "/ai/chatgpt-dots-rules",
  },
  {
    label: "2026 Agent Comparison",
    href: "/ai/compare",
  },
  {
    label: "Instinct Error Decoder",
    href: "/ai/instinct-invites#error-decoder",
  },
  {
    label: "Community Feed",
    href: "/ai/feed",
  },
] as const;

const CIPHER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789abcdefghijkmnopqrstuvwxyz";

function formatCompactCount(count: number): string {
  if (count <= 0) return "Live";
  return count.toLocaleString("en-US");
}

export function AiInviteBento({
  initialCounts,
  visitorStats,
}: AiInviteBentoProps) {
  const { showToast } = useToast();
  const [counts, setCounts] = useState<AiInvitePoolCounts>(initialCounts);

  const [claimedInvite, setClaimedInvite] =
    useState<AiInviteLinkRecord | null>(null);
  const [decryptText, setDecryptText] = useState<string | null>(null);
  const [claiming, setClaiming] = useState(false);
  const [claimFeedback, setClaimFeedback] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState<
    "verified" | "flagged" | null
  >(null);

  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [joiningWaitlist, setJoiningWaitlist] = useState(false);
  const [waitlistFeedback, setWaitlistFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [shareOpen, setShareOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [sharing, setSharing] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const isPoolEmpty = counts.available === 0;

  // Brief cipher-scramble animation while revealing a link
  useEffect(() => {
    if (!decryptText || !claimedInvite) return;

    const target = claimedInvite.url;
    let frame = 0;
    const totalFrames = 10;

    const interval = window.setInterval(() => {
      frame += 1;
      if (frame >= totalFrames) {
        setDecryptText(null);
        window.clearInterval(interval);
        return;
      }

      const resolvedCount = Math.floor((frame / totalFrames) * target.length);
      const nextPreview = target
        .split("")
        .map((char, idx) => {
          if (idx < resolvedCount || char === "/" || char === ":" || char === ".") {
            return char;
          }
          return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
        })
        .join("");

      setDecryptText(nextPreview);
    }, 36);

    return () => window.clearInterval(interval);
  }, [decryptText, claimedInvite]);

  const handleRevealLink = async () => {
    setClaiming(true);
    setClaimFeedback(null);
    setCopiedUrl(false);

    try {
      const response = await fetch("/api/ai/invites?claim=1", {
        cache: "no-store",
      });
      const data = (await response.json()) as {
        ok: boolean;
        counts?: AiInvitePoolCounts;
        nextInvite?: AiInviteLinkRecord | null;
      };

      if (data.counts) {
        setCounts(data.counts);
      }

      if (data.nextInvite) {
        setClaimedInvite(data.nextInvite);
        setDecryptText(data.nextInvite.url);
        setWaitlistOpen(false);
      } else {
        setClaimedInvite(null);
        setDecryptText(null);
        setWaitlistOpen(true);
        setClaimFeedback(
          "No open links are available right now. Join the waitlist below to get notified when a fresh link drops.",
        );
      }
    } catch {
      showToast({
        tone: "error",
        title: "Pool lookup failed",
        description: "Please try again in a moment.",
      });
    } finally {
      setClaiming(false);
    }
  };

  const handleCopyInvite = async () => {
    if (!claimedInvite) return;
    try {
      await navigator.clipboard.writeText(claimedInvite.url);
      setCopiedUrl(true);
      showToast({
        tone: "success",
        title: "Invite link copied",
      });
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      showToast({
        tone: "error",
        title: "Copy failed",
        description: "Select and copy the URL directly.",
      });
    }
  };

  const handleInviteVote = async (status: "verified" | "flagged") => {
    if (!claimedInvite) return;
    setUpdatingStatus(status);
    setClaimFeedback(null);

    try {
      const response = await fetch(`/api/ai/invites/${claimedInvite.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        autoHidden?: boolean;
        invite?: AiInviteLinkRecord;
        counts?: AiInvitePoolCounts;
      };

      if (!response.ok || !data.ok) {
        setClaimFeedback(data.error || "Could not update invite status.");
        return;
      }

      if (data.counts) {
        setCounts(data.counts);
      }

      if (status === "verified") {
        if (data.invite) setClaimedInvite(data.invite);
        setClaimFeedback("Marked verified. Thanks for confirming this link.");
      } else {
        setClaimedInvite(null);
        setClaimFeedback(
          data.autoHidden
            ? "Thanks for reporting. This link reached 2 flags and was auto-hidden."
            : "Link flagged (1/2). Try another link or join the waitlist.",
        );
      }
    } catch {
      setClaimFeedback("Network error while updating status.");
    } finally {
      setUpdatingStatus(null);
    }
  };

  const handleShareSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSharing(true);
    setShareFeedback(null);

    try {
      const response = await fetch("/api/ai/invites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: shareUrl }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        counts?: AiInvitePoolCounts;
      };

      if (!response.ok || !data.ok) {
        setShareFeedback({
          type: "error",
          text: data.error || "Could not submit invite link.",
        });
        return;
      }

      if (data.counts) {
        setCounts(data.counts);
      }
      setShareUrl("");
      setShareFeedback({
        type: "success",
        text: "Added to the live pool. Thank you for passing your invite forward.",
      });
    } catch {
      setShareFeedback({
        type: "error",
        text: "Network error while saving invite link.",
      });
    } finally {
      setSharing(false);
    }
  };

  const handleWaitlistSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setJoiningWaitlist(true);
    setWaitlistFeedback(null);

    try {
      const response = await fetch("/api/ai/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: waitlistEmail }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
        counts?: AiInvitePoolCounts;
      };

      if (!response.ok || !data.ok) {
        setWaitlistFeedback({
          type: "error",
          text: data.error || "Could not join waitlist.",
        });
        return;
      }

      if (data.counts) {
        setCounts(data.counts);
      }
      setWaitlistEmail("");
      setWaitlistFeedback({
        type: "success",
        text:
          data.message ||
          "You're on the waitlist. We'll email you when a fresh Instinct link drops.",
      });
    } catch {
      setWaitlistFeedback({
        type: "error",
        text: "Network error while joining waitlist.",
      });
    } finally {
      setJoiningWaitlist(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-8 sm:py-12">
      {/* Subtle Linear/Vercel tech coordinate grid + scanning beam */}
      <div
        aria-hidden="true"
        className="ai-tech-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 h-px overflow-hidden"
      >
        <div className="ai-beam-line h-full w-48 bg-gradient-to-r from-transparent via-blue-500/45 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top Trust Bar */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex items-center gap-2 text-sm font-medium text-slate-700"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-600"
          />
          <span>Live community pool · Verified daily · Free &amp; no spam</span>
        </motion.div>

        {/* 2-Column Utility Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Primary Card (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-8 lg:col-span-7"
          >
            <div>
              {/* Top Row with Animated Instinct AI Logo */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
                    <AiAgentLogo agent="Instinct AI" size="md" />
                  </span>
                  <div>
                    <span className="block text-sm font-semibold text-slate-950">
                      Instinct AI Invite Pool
                    </span>
                    <span className="block text-xs text-slate-600">
                      iMessage &amp; RCS beta links
                    </span>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200/60 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600"
                  />
                  <span>{isPoolEmpty ? "Waitlist open" : "Live"}</span>
                </span>
              </div>

              {/* Clean Sentence-Case H1 */}
              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                Get a free Instinct AI invite link
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                Claim a verified community link, redeem it in the app, and pass
                your own invite forward.
              </p>

              {/* Interactive Claim Bar */}
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-2">
                {claimedInvite ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-3 p-1.5"
                  >
                    <div className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
                      {decryptText ? (
                        <span className="min-w-0 truncate font-mono text-sm text-blue-600">
                          {decryptText}
                        </span>
                      ) : (
                        <a
                          href={claimedInvite.url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="inline-flex min-w-0 items-center gap-1.5 break-all font-mono text-sm text-blue-600 hover:underline"
                        >
                          <span>{claimedInvite.url}</span>
                          <ExternalLink
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                          />
                        </a>
                      )}

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyInvite}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            copiedUrl
                              ? "border-emerald-200/60 bg-emerald-50 text-emerald-700"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {copiedUrl ? (
                            <>
                              <Check
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                              />
                              <span>Copied ✓</span>
                            </>
                          ) : (
                            <>
                              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={handleRevealLink}
                          disabled={claiming}
                          className="cursor-pointer rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-55"
                        >
                          {claiming ? "..." : "Next"}
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={updatingStatus !== null}
                        onClick={() => handleInviteVote("verified")}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-55"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-emerald-600"
                        />
                        <span>
                          {updatingStatus === "verified"
                            ? "Saving..."
                            : "Worked / Verified"}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={updatingStatus !== null}
                        onClick={() => handleInviteVote("flagged")}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-55"
                      >
                        <Flag
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-slate-500"
                        />
                        <span>
                          {updatingStatus === "flagged"
                            ? "Flagging..."
                            : "Not working / Flag"}
                        </span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="relative flex flex-col justify-between gap-3 overflow-hidden sm:flex-row sm:items-center">
                    <div
                      aria-hidden="true"
                      className="ai-cipher-shimmer pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                    />
                    <div className="min-w-0 flex-1">
                      <span
                        aria-hidden="true"
                        className="block select-none truncate px-3 font-mono text-sm font-medium tracking-wide text-slate-700"
                      >
                        https://instinct.ai/invite/••••••••••••
                      </span>
                      <span className="sr-only">
                        Masked Instinct invite preview until revealed
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleRevealLink}
                      disabled={claiming}
                      className="relative shrink-0 cursor-pointer rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-55"
                    >
                      {claiming ? "Decrypting..." : "Reveal invite link"}
                    </button>
                  </div>
                )}
              </div>

              {claimFeedback ? (
                <p className="mt-3 text-sm font-medium text-slate-700">
                  {claimFeedback}
                </p>
              ) : null}

              {/* Inline Waitlist Form */}
              <AnimatePresence>
                {waitlistOpen ? (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleWaitlistSubmit}
                    className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <label
                      htmlFor="bento-waitlist-email"
                      className="block text-sm font-medium text-slate-900"
                    >
                      Get notified when a fresh Instinct invite link drops
                    </label>
                    <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                      <input
                        id="bento-waitlist-email"
                        type="email"
                        required
                        value={waitlistEmail}
                        onChange={(e) => setWaitlistEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="h-10 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={joiningWaitlist}
                        className="shrink-0 cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-55"
                      >
                        {joiningWaitlist ? "Joining..." : "Join waitlist"}
                      </button>
                    </div>
                    {waitlistFeedback ? (
                      <p
                        className={`mt-2 text-xs font-medium ${
                          waitlistFeedback.type === "success"
                            ? "text-emerald-700"
                            : "text-red-600"
                        }`}
                      >
                        {waitlistFeedback.text}
                      </p>
                    ) : null}
                  </motion.form>
                ) : null}
              </AnimatePresence>

              {/* 3-Step Row */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                    1
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      1. Claim
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600">
                      Reveal one open link
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                    2
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      2. Redeem
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600">
                      Verify in Instinct AI
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                    3
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      3. Pass it on
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600">
                      Share 1 spare invite
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pool Stats + Weekly/Monthly Website Visitor Credibility */}
            <div className="mt-6 space-y-3">
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-3.5">
                  <p className="font-mono text-xl font-semibold text-slate-950">
                    {counts.available}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-700">
                    Active links
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-3.5">
                  <p className="font-mono text-xl font-semibold text-slate-950">
                    {counts.linksShared}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-700">
                    Shared
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-3.5">
                  <p className="font-mono text-xl font-semibold text-slate-950">
                    {counts.waitlist}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-700">
                    Waitlist
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-white px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <Users
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-blue-600"
                    />
                    <span className="text-xs font-medium text-slate-700">
                      Visitors (7d)
                    </span>
                  </div>
                  <span className="font-mono text-sm font-semibold text-slate-950">
                    {formatCompactCount(visitorStats.weeklyVisitors)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-white px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <TrendingUp
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-emerald-600"
                    />
                    <span className="text-xs font-medium text-slate-700">
                      Visitors (30d)
                    </span>
                  </div>
                  <span className="font-mono text-sm font-semibold text-slate-950">
                    {formatCompactCount(visitorStats.monthlyVisitors)}
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-700">
                Instinct not in your country yet or pool empty?{" "}
                <button
                  type="button"
                  onClick={() => setWaitlistOpen((prev) => !prev)}
                  className="cursor-pointer font-semibold text-blue-600 hover:underline"
                >
                  Join the waitlist
                </button>{" "}
                for launch-day email alerts.
              </p>
            </div>
          </motion.div>

          {/* Right Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.38,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Top Card: Have an unused invite? */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <h2 className="text-base font-semibold text-slate-950">
                Have an unused invite?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Members get up to 10 private invite links. Add one unused link
                so someone can join free without buying reseller codes.
              </p>

              <AnimatePresence mode="wait">
                {shareOpen ? (
                  <motion.form
                    key="share-form"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    onSubmit={handleShareSubmit}
                    className="mt-4 space-y-2.5"
                  >
                    <input
                      type="url"
                      required
                      value={shareUrl}
                      onChange={(e) => setShareUrl(e.target.value)}
                      placeholder="https://instinct.ai/invite/..."
                      className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        disabled={sharing}
                        className="flex-1 cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-55"
                      >
                        {sharing ? "Submitting..." : "Submit link"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShareOpen(false)}
                        className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                    </div>
                    {shareFeedback ? (
                      <p
                        className={`text-xs font-medium ${
                          shareFeedback.type === "success"
                            ? "text-emerald-700"
                            : "text-red-600"
                        }`}
                      >
                        {shareFeedback.text}
                      </p>
                    ) : null}
                  </motion.form>
                ) : (
                  <motion.button
                    key="share-btn"
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setShareOpen(true)}
                    className="mt-4 w-full cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Add your link to the pool
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

              {/* Bottom Card: Core Agent Tools */}
            <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-950">
                  Core Agent Tools
                </h2>
                <div className="flex items-center gap-1.5">
                  <AiAgentLogo agent="Instinct AI" size="sm" />
                  <AiAgentLogo agent="ChatGPT Dots" size="sm" />
                  <AiAgentLogo agent="Claude Duet" size="sm" />
                  <AiAgentLogo agent="Meta Muse" size="sm" />
                </div>
              </div>
              <p className="mt-1 text-sm text-slate-700">
                Practical resources for US personal AI workflows.
              </p>

              <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
                {CORE_AGENT_TOOLS.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group flex items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-slate-800 transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-slate-50 hover:text-slate-950"
                  >
                    <span className="truncate">{tool.label}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
