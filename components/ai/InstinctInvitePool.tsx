"use client";

import { CheckCircle2, Copy, ExternalLink, Flag } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import type {
  AiInviteLinkRecord,
  AiInvitePoolCounts,
} from "@/lib/ai-invites";

interface InstinctInvitePoolProps {
  initialCounts: AiInvitePoolCounts;
}

type PoolMode = "claim" | "share" | "waitlist";

export function InstinctInvitePool({ initialCounts }: InstinctInvitePoolProps) {
  const { showToast } = useToast();
  const [counts, setCounts] = useState<AiInvitePoolCounts>(initialCounts);
  const [mode, setMode] = useState<PoolMode>(
    initialCounts.available === 0 ? "waitlist" : "claim",
  );

  const [claimedInvite, setClaimedInvite] =
    useState<AiInviteLinkRecord | null>(null);
  const [claiming, setClaiming] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState<
    "verified" | "flagged" | null
  >(null);
  const [claimFeedback, setClaimFeedback] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const [shareUrl, setShareUrl] = useState("");
  const [sharing, setSharing] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [joiningWaitlist, setJoiningWaitlist] = useState(false);
  const [waitlistFeedback, setWaitlistFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const isPoolEmpty = counts.available === 0;

  const handleClaim = async () => {
    setMode("claim");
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
      } else {
        setClaimedInvite(null);
        setMode("waitlist");
        setClaimFeedback(
          "No open links are available right now—join the waitlist below to get emailed when a fresh link drops.",
        );
      }
    } catch {
      showToast({
        tone: "error",
        title: "Pool lookup failed",
        description: "Please try claiming again in a moment.",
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
        title: "Copy blocked",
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
        if (data.invite) {
          setClaimedInvite(data.invite);
        }
        setClaimFeedback(
          "Marked verified. Thanks for helping keep the pool reliable.",
        );
      } else {
        setClaimedInvite(null);
        setClaimFeedback(
          data.autoHidden
            ? "Link reached 2 flags and was auto-hidden from the pool."
            : "Flagged (1/2). Try another link or switch to the waitlist.",
        );
      }
    } catch {
      setClaimFeedback("Network error while updating invite status.");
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
          text: data.error || "Could not add invite link.",
        });
        return;
      }

      if (data.counts) {
        setCounts(data.counts);
      }
      setShareUrl("");
      setShareFeedback({
        type: "success",
        text: "Invite link added to the live pool. Thank you for passing it on.",
      });
    } catch {
      setShareFeedback({
        type: "error",
        text: "Network error while submitting link. Please try again.",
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
          "You're on the list! We'll email you when a fresh Instinct invite link drops.",
      });
    } catch {
      setWaitlistFeedback({
        type: "error",
        text: "Network error while joining waitlist. Please try again.",
      });
    } finally {
      setJoiningWaitlist(false);
    }
  };

  return (
    <section
      aria-label="Live Instinct AI Invite Pool"
      className="rounded-xl border border-neutral-200 bg-white p-6"
    >
      {/* Top Bar: Live Pool Stats + Tool Mode Actions */}
      <div className="flex flex-col gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-neutral-700">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              isPoolEmpty ? "bg-amber-600" : "bg-emerald-600"
            }`}
          />
          <span>
            • {counts.open} Open · {counts.verified} Verified ·{" "}
            {counts.waitlist} Waitlist
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleClaim}
            disabled={claiming}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-neutral-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-55"
          >
            {claiming ? "Fetching link..." : "Claim an Invite Link"}
          </button>

          <button
            type="button"
            onClick={() =>
              setMode((prev) => (prev === "share" ? "claim" : "share"))
            }
            className={`inline-flex cursor-pointer items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              mode === "share"
                ? "border-neutral-950 bg-neutral-50 text-neutral-950"
                : "border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50"
            }`}
          >
            Share Your Invite Link
          </button>

          <button
            type="button"
            onClick={() => setMode("waitlist")}
            className={`inline-flex cursor-pointer items-center justify-center rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
              mode === "waitlist"
                ? "bg-neutral-100 text-neutral-950"
                : "text-neutral-500 hover:text-neutral-950"
            }`}
          >
            Waitlist
          </button>
        </div>
      </div>

      {/* Active Tool Workspace */}
      <div className="py-5">
        {mode === "share" ? (
          <form onSubmit={handleShareSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="share-instinct-url"
                className="block text-sm font-medium text-neutral-950"
              >
                Pass It On: Share Your Instinct AI Invite Link
              </label>
              <p className="mt-1 text-xs text-neutral-600">
                Members currently get up to 10 invite slots. Submit an unused{" "}
                <code className="font-mono">https://</code> invite link to add
                it to the free rotation.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="share-instinct-url"
                type="url"
                required
                value={shareUrl}
                onChange={(e) => setShareUrl(e.target.value)}
                placeholder="https://instinct.ai/invite/..."
                className="min-h-10 flex-1 rounded-lg border border-neutral-200 bg-neutral-50 px-3 font-mono text-xs text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={sharing}
                className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-neutral-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-55"
              >
                {sharing ? "Submitting..." : "Add to Pool"}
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
          </form>
        ) : mode === "waitlist" || (isPoolEmpty && !claimedInvite) ? (
          <form onSubmit={handleWaitlistSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="waitlist-email"
                className="block text-sm font-medium text-neutral-950"
              >
                Notify me when a fresh Instinct invite link drops
              </label>
              <p className="mt-1 text-xs text-neutral-600">
                {isPoolEmpty
                  ? "The live pool has 0 open links right now. Enter your email to get notified when new member links arrive or capacity reopens."
                  : "Seeing an 'at capacity' prompt? Join the waitlist for the next drop."}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="waitlist-email"
                type="email"
                required
                value={waitlistEmail}
                onChange={(e) => setWaitlistEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-h-10 flex-1 rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={joiningWaitlist}
                className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-neutral-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-55"
              >
                {joiningWaitlist ? "Joining..." : "Join Waitlist"}
              </button>
            </div>

            {waitlistFeedback ? (
              <p
                className={`text-xs font-medium ${
                  waitlistFeedback.type === "success"
                    ? "text-emerald-700"
                    : "text-red-600"
                }`}
              >
                {waitlistFeedback.text}
              </p>
            ) : null}
          </form>
        ) : claimedInvite ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-neutral-700">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-emerald-600"
                />
                {claimedInvite.status === "verified"
                  ? "Community Verified Link"
                  : "Open Invite Link"}
              </span>

              <button
                type="button"
                onClick={handleClaim}
                disabled={claiming}
                className="cursor-pointer font-mono text-xs text-neutral-500 hover:text-neutral-950"
              >
                {claiming ? "Rotating..." : "Try next link →"}
              </button>
            </div>

            <div className="flex flex-col gap-2 rounded-md border border-neutral-200 bg-neutral-50 p-3 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={claimedInvite.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex min-w-0 items-center gap-1.5 break-all font-mono text-xs text-neutral-950 underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-950"
              >
                <span>{claimedInvite.url}</span>
                <ExternalLink
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-neutral-500"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyInvite}
                className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  copiedUrl
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:text-neutral-950"
                }`}
              >
                {copiedUrl ? (
                  <span>Copied ✓</span>
                ) : (
                  <>
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={updatingStatus !== null}
                onClick={() => handleInviteVote("verified")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-50 disabled:opacity-55"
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
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-50 disabled:opacity-55"
              >
                <Flag aria-hidden="true" className="h-3.5 w-3.5 text-red-600" />
                <span>
                  {updatingStatus === "flagged"
                    ? "Flagging..."
                    : "Not Working / Flag"}
                </span>
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-neutral-600">
            Click <strong>Claim an Invite Link</strong> above to reveal an open
            member link from the pool. Dead links auto-hide after 2 flags.
          </p>
        )}

        {claimFeedback ? (
          <p className="mt-3 font-mono text-xs text-neutral-600">
            {claimFeedback}
          </p>
        ) : null}
      </div>

      {/* 3-Step Horizontal Micro-Guide */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-neutral-200 pt-4 font-mono text-xs text-neutral-500">
        <span>1. Claim</span>
        <span aria-hidden="true">→</span>
        <span>2. Redeem in Instinct</span>
        <span aria-hidden="true">→</span>
        <span>3. Pass it on</span>
      </div>
    </section>
  );
}
