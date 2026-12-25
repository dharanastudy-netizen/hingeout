"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  Check,
  Copy,
  Heart,
  MessageCircle,
  Repeat2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AiAgentLiveTerminal } from "@/components/ai/AiAgentLiveTerminal";
import { AiAgentLogo } from "@/components/ai/AiAgentLogo";
import { AiCreatorAvatar } from "@/components/ai/AiCreatorAvatar";
import { AiReveal } from "@/components/ai/AiMotion";
import { useToast } from "@/components/ui/Toast";
import {
  AI_COMMUNITY_POSTS,
  DOTS_SAFETY_RULES,
  getCreatorById,
} from "@/lib/ai-hub-data";

function XBrandMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 fill-slate-900"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function AiEditorialSections() {
  const { showToast } = useToast();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const featuredRules = DOTS_SAFETY_RULES.slice(0, 4);

  const handleCopyRule = async (id: string, text: string, title: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      showToast({
        tone: "success",
        title: "Rule copied",
        description: `"${title}" copied to clipboard.`,
      });
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 2000);
    } catch {
      showToast({
        tone: "error",
        title: "Copy failed",
        description: "Please copy the rule manually.",
      });
    }
  };

  return (
    <>
      {/* Live Agent Telemetry + Architecture Visual + Callout Strip + Featured Rules */}
      <section className="border-t border-slate-200/80 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6">
          {/* Interactive Terminal + Isometric Network Illustration */}
          <AiReveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between lg:col-span-7">
                <AiAgentLiveTerminal />
              </div>

              <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-[0_1px_3px_rgba(15,23,42,0.04)] lg:col-span-5">
                <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white">
                  <Image
                    src="/ai/hub-network.jpg"
                    alt="Minimalist diagram of personal AI agents routing across email, terminal, and chat nodes"
                    width={1280}
                    height={720}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-1 pt-2.5 text-xs text-slate-700">
                  <span className="font-semibold text-slate-900">
                    Multi-agent routing &amp; safety gates
                  </span>
                  <span className="font-mono text-xs font-medium text-slate-700">
                    4 US agents
                  </span>
                </div>
              </div>
            </div>
          </AiReveal>

          {/* Calm, High-Trust Callout Strip */}
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                Compare US personal AI agents before choosing a plan
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                See how Instinct AI, ChatGPT Dots, Claude Duet, and Meta Muse
                stack up across pricing in USD, channels, and payment safety.
              </p>
            </div>
            <Link
              href="/ai/compare"
              className="shrink-0 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Compare agents →
            </Link>
          </div>

          {/* Featured Safety Rules List */}
          <div>
            <div className="flex flex-col gap-2 border-b border-slate-200/80 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                  Featured safety rules
                </h2>
                <p className="mt-1 text-sm text-slate-700">
                  Copy-paste guardrails for Dotmail outbound drafts, Wallet
                  spending caps, and Mac meetings.
                </p>
              </div>
              <Link
                href="/ai/chatgpt-dots-rules"
                className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                See all rules →
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {featuredRules.map((rule) => {
                const isCopied = copiedId === rule.id;
                return (
                  <article
                    key={rule.id}
                    className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    <div className="max-w-3xl space-y-1.5">
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                        <AiAgentLogo agent="ChatGPT Dots" size="sm" />
                        <span>
                          {rule.category} · {rule.riskTag}
                        </span>
                      </p>
                      <h3 className="text-base font-semibold text-slate-950">
                        {rule.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-700">
                        {rule.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopyRule(rule.id, rule.ruleText, rule.title)
                      }
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                        isCopied
                          ? "border-emerald-200/60 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Copied ✓</span>
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Real X Posts Masonry Grid (Built With Muse Layout) */}
      <section className="border-t border-slate-200/80 bg-slate-50 py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                What people are posting on X
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                Real launch updates, invites, and hands-on comparisons across
                Instinct AI, ChatGPT Dots, Claude Duet, and Meta Muse.
              </p>
            </div>
            <Link
              href="/ai/feed"
              className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              All {AI_COMMUNITY_POSTS.length} posts →
            </Link>
          </div>

          <div className="mt-6 columns-1 gap-5 space-y-5 md:columns-2 lg:columns-3">
            {AI_COMMUNITY_POSTS.map((post) => {
              const creator = getCreatorById(post.creatorId);
              return (
                <motion.article
                  key={post.id}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="mb-5 break-inside-avoid rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <AiCreatorAvatar
                        name={post.authorName}
                        initials={post.initials}
                        avatarSrc={post.avatarSrc}
                        size="sm"
                      />
                      <div>
                        <div className="flex items-center gap-1">
                          <p className="text-sm font-semibold text-slate-950">
                            {post.authorName}
                          </p>
                          {creator.verified ? (
                            <BadgeCheck
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-blue-600"
                            />
                          ) : null}
                        </div>
                        <p className="text-xs text-slate-600">
                          {post.handle} · {post.date}
                        </p>
                      </div>
                    </div>

                    <a
                      href={post.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${post.authorName}'s post on X`}
                      className="text-slate-700 transition-opacity hover:opacity-75"
                    >
                      <XBrandMark />
                    </a>
                  </div>

                  <p className="mt-3.5 whitespace-pre-line text-sm leading-relaxed text-slate-800">
                    {post.body}
                  </p>

                  {post.imageSrc ? (
                    <div className="mt-3.5 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50">
                      <Image
                        src={post.imageSrc}
                        alt={post.imageAlt || post.title || post.authorName}
                        width={640}
                        height={360}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600">
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex items-center gap-1">
                        <MessageCircle
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-slate-400"
                        />
                        {post.replies}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Repeat2
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-slate-400"
                        />
                        {post.reposts}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Heart
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-slate-400"
                        />
                        {post.likes}
                      </span>
                    </div>

                    <a
                      href={post.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-600 hover:text-blue-700"
                    >
                      View on X
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
