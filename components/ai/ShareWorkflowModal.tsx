"use client";

import { CheckCircle2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useToast } from "@/components/ui/Toast";
import type { AiFeedPostRecord } from "@/lib/ai-invites";

interface ShareWorkflowModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (post: AiFeedPostRecord) => void;
}

export function ShareWorkflowModal({
  open,
  onClose,
  onCreated,
}: ShareWorkflowModalProps) {
  const { showToast } = useToast();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [agent, setAgent] = useState("ChatGPT Dots");
  const [category, setCategory] = useState("Email & Meetings");
  const [prompt, setPrompt] = useState("");
  const [tweetUrl, setTweetUrl] = useState("");
  const [handle, setHandle] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/ai/feed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          agent,
          category,
          prompt,
          tweetUrl,
          handle,
        }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        post?: AiFeedPostRecord;
      };

      if (!response.ok || !data.ok || !data.post) {
        setErrorMsg(data.error || "Could not publish workflow right now.");
        return;
      }

      setSubmitted(true);
      onCreated?.(data.post);
      router.refresh();
      showToast({
        tone: "success",
        title: "Published to community feed",
        description: "Your workflow is now live on HingeOut AI.",
      });
    } catch {
      setErrorMsg("Network error while publishing workflow. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg(null);
    setTitle("");
    setPrompt("");
    setTweetUrl("");
    setHandle("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-workflow-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-xs"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-medium text-blue-600">
              Community submission
            </p>
            <h2
              id="share-workflow-title"
              className="mt-1 text-xl font-semibold tracking-tight text-slate-900"
            >
              Submit a workflow
            </h2>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-4 py-6 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold text-slate-900">
              Workflow published live
            </h3>
            <p className="text-sm text-slate-600">
              Your prompt is now visible on the HingeOut AI community feed.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wf-agent"
                  className="block text-xs font-medium text-slate-700"
                >
                  Agent
                </label>
                <select
                  id="wf-agent"
                  value={agent}
                  onChange={(e) => setAgent(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  <option value="ChatGPT Dots">ChatGPT Dots</option>
                  <option value="Claude Duet">Claude Duet</option>
                  <option value="Instinct AI">Instinct AI</option>
                  <option value="Meta Muse">Meta Muse</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="wf-category"
                  className="block text-xs font-medium text-slate-700"
                >
                  Category
                </label>
                <select
                  id="wf-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  <option value="Email & Meetings">Email &amp; Meetings</option>
                  <option value="Money & Bills">Money &amp; Bills</option>
                  <option value="24/7 Schedules">24/7 Schedules</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="wf-tweet-url"
                className="block text-xs font-medium text-slate-700"
              >
                Import public X / Tweet URL (optional — auto-fills author &amp;
                text)
              </label>
              <input
                id="wf-tweet-url"
                type="url"
                value={tweetUrl}
                onChange={(e) => setTweetUrl(e.target.value)}
                placeholder="https://x.com/handle/status/..."
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="wf-title"
                className="block text-xs font-medium text-slate-700"
              >
                Workflow title {tweetUrl ? "(optional if importing tweet)" : ""}
              </label>
              <input
                id="wf-title"
                type="text"
                required={!tweetUrl.trim()}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., 7 AM Dotmail flight & calendar digest"
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="wf-prompt"
                className="block text-xs font-medium text-slate-700"
              >
                Copyable prompt or note{" "}
                {tweetUrl ? "(optional if importing tweet)" : ""}
              </label>
              <textarea
                id="wf-prompt"
                required={!tweetUrl.trim()}
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Paste the exact prompt or safety rule you use..."
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="wf-handle"
                className="block text-xs font-medium text-slate-700"
              >
                X or GitHub handle (optional)
              </label>
              <input
                id="wf-handle"
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@yourhandle"
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>

            {errorMsg ? (
              <p className="text-xs font-medium text-red-600">{errorMsg}</p>
            ) : null}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-55"
              >
                {submitting ? "Publishing..." : "Publish workflow"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
