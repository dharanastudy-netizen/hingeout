"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Repeat2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AiAgentLogo } from "@/components/ai/AiAgentLogo";
import { AiCreatorAvatar } from "@/components/ai/AiCreatorAvatar";
import {
  AI_COMMUNITY_POSTS,
  AI_CREATOR_PROFILES,
  type AiCreatorId,
  type AiCreatorProfile,
  getCreatorById,
} from "@/lib/ai-hub-data";
import type { SiteVisitorMetrics } from "@/lib/ai-invites";

type FeedTab = "All posts" | "Official" | "Community";

interface AiCommunityFeedProps {
  visitorStats: SiteVisitorMetrics;
}

function formatVisitorValue(count: number): string {
  if (count <= 0) return "Live";
  return count.toLocaleString("en-US");
}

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

export function AiCommunityFeed({ visitorStats }: AiCommunityFeedProps) {
  const [activeTab, setActiveTab] = useState<FeedTab>("All posts");
  const [selectedCreatorFilter, setSelectedCreatorFilter] =
    useState<AiCreatorId | null>(null);
  const [profileModal, setProfileModal] = useState<AiCreatorProfile | null>(
    null,
  );

  useEffect(() => {
    if (!profileModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [profileModal]);

  const featuredLead = AI_COMMUNITY_POSTS[0];
  const showFeaturedLead =
    activeTab === "All posts" && !selectedCreatorFilter;

  const filteredPosts = AI_COMMUNITY_POSTS.filter((post) => {
    if (showFeaturedLead && post.id === featuredLead.id) {
      return false;
    }
    if (selectedCreatorFilter && post.creatorId !== selectedCreatorFilter) {
      return false;
    }
    if (activeTab === "Official") return post.kind === "official";
    if (activeTab === "Community") return post.kind === "community";
    return true;
  });

  const activeCreatorFilterObj = selectedCreatorFilter
    ? getCreatorById(selectedCreatorFilter)
    : null;

  const profilePosts = profileModal
    ? AI_COMMUNITY_POSTS.filter((p) => p.creatorId === profileModal.id)
    : [];

  return (
    <>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Main Center Feed Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] lg:col-span-8">
          {/* Feed Top Header & Underline Tabs */}
          <div className="border-b border-slate-200/80 px-5 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-slate-950">X Feed</h2>

              {activeCreatorFilterObj ? (
                <button
                  type="button"
                  onClick={() => setSelectedCreatorFilter(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
                >
                  <span>Filtered: {activeCreatorFilterObj.name}</span>
                  <X aria-hidden="true" className="h-3 w-3" />
                </button>
              ) : null}
            </div>

            <div
              role="tablist"
              aria-label="Filter X posts"
              className="mt-3 grid grid-cols-3 text-center"
            >
              {(["All posts", "Official", "Community"] as const).map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab)}
                    className={`relative cursor-pointer pb-3 text-sm font-medium transition-colors ${
                      active
                        ? "font-semibold text-slate-950"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    <span>{tab}</span>
                    {active ? (
                      <motion.span
                        layoutId="muse-feed-underline"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-x-8 bottom-0 h-0.5 rounded-full bg-blue-600"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Official Announcement */}
          {showFeaturedLead ? (
            <div className="border-b border-slate-100 bg-blue-50/45 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-blue-700">
                  Featured announcement · {featuredLead.date}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-800">
                  <AiAgentLogo agent={featuredLead.agent} size="sm" />
                  <span>{featuredLead.agent}</span>
                </span>
              </div>

              {featuredLead.title ? (
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-slate-950">
                  {featuredLead.title}
                </h3>
              ) : null}
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {featuredLead.body}
              </p>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setProfileModal(getCreatorById(featuredLead.creatorId))
                  }
                  className="inline-flex cursor-pointer items-center gap-2 text-left hover:opacity-85"
                >
                  <AiCreatorAvatar
                    name={featuredLead.authorName}
                    initials={featuredLead.initials}
                    avatarSrc={featuredLead.avatarSrc}
                    size="sm"
                  />
                  <span className="text-xs font-semibold text-slate-900 hover:underline">
                    {featuredLead.authorName}
                  </span>
                  <span className="text-xs text-slate-600">
                    {featuredLead.handle} · {featuredLead.date}
                  </span>
                </button>

                <a
                  href={featuredLead.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  <span>View on X</span>
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : null}

          {/* Real X Timeline Posts */}
          <div className="divide-y divide-slate-100">
            {filteredPosts.map((post) => {
              const creator = getCreatorById(post.creatorId);
              return (
                <article
                  key={post.id}
                  className="p-5 transition-colors hover:bg-slate-50/60"
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => setProfileModal(creator)}
                      aria-label={`View profile for ${post.authorName}`}
                      className="shrink-0 cursor-pointer transition-transform hover:scale-105"
                    >
                      <AiCreatorAvatar
                        name={post.authorName}
                        initials={post.initials}
                        avatarSrc={post.avatarSrc}
                        size="md"
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setProfileModal(creator)}
                          className="inline-flex cursor-pointer flex-wrap items-center gap-1.5 text-left"
                        >
                          <span className="text-sm font-semibold text-slate-950 hover:underline">
                            {post.authorName}
                          </span>
                          {creator.verified ? (
                            <BadgeCheck
                              aria-label="Verified account"
                              className="h-4 w-4 text-blue-600"
                            />
                          ) : null}
                          <span className="text-xs text-slate-600">
                            {post.handle} · {post.date}
                          </span>
                        </button>

                        <div className="flex shrink-0 items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-800">
                            <AiAgentLogo agent={post.agent} size="sm" />
                            <span className="hidden sm:inline">{post.agent}</span>
                          </span>
                          <a
                            href={post.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${post.authorName}'s post on X`}
                            className="text-slate-700 hover:opacity-75"
                          >
                            <XBrandMark />
                          </a>
                        </div>
                      </div>

                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-800 sm:text-[15px]">
                        {post.body}
                      </p>

                      {post.imageSrc ? (
                        <div className="mt-3.5 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50">
                          <Image
                            src={post.imageSrc}
                            alt={post.imageAlt || post.title || post.authorName}
                            width={640}
                            height={360}
                            className="h-auto max-h-60 w-full object-cover"
                          />
                        </div>
                      ) : null}

                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
                        <div className="flex items-center gap-4">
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
                          className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:text-blue-700"
                        >
                          <span>View on X</span>
                          <ExternalLink
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="flex flex-col gap-5 lg:col-span-4">
          {/* Card 1: Safety Rules Quick CTA */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <h2 className="text-base font-semibold text-slate-950">
              Protect your personal agents
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              Copy-paste Dotmail draft guardrails, Wallet $25 spending caps,
              and Mac privacy rules before turning on background runs.
            </p>
            <Link
              href="/ai/chatgpt-dots-rules"
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Browse safety rules
            </Link>
          </div>

          {/* Card 2: People posting on X */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-950">
                People posting on X
              </h2>
              <span className="text-xs font-medium text-slate-600">
                Click profile
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {AI_CREATOR_PROFILES.map((creator) => {
                const isActive = selectedCreatorFilter === creator.id;
                return (
                  <button
                    key={creator.id}
                    type="button"
                    onClick={() => setProfileModal(creator)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${
                      isActive ? "bg-blue-50/70" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <AiCreatorAvatar
                        name={creator.name}
                        initials={creator.initials}
                        avatarSrc={creator.avatarSrc}
                        size="md"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="truncate text-sm font-semibold text-slate-950">
                            {creator.name}
                          </span>
                          {creator.verified ? (
                            <BadgeCheck
                              aria-hidden="true"
                              className="h-3.5 w-3.5 shrink-0 text-blue-600"
                            />
                          ) : null}
                        </div>
                        <p className="truncate text-xs text-slate-600">
                          {creator.handle}
                        </p>
                      </div>
                    </div>

                    <AiAgentLogo agent={creator.primaryAgent} size="sm" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Card 3: Real MongoDB Weekly/Monthly Visitor Reach */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-950">
                Website reach
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-600"
                />
                <span>Live</span>
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-3">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <Users
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-blue-600"
                  />
                  <span>Visitors (7d)</span>
                </div>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-950">
                  {formatVisitorValue(visitorStats.weeklyVisitors)}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200/70 bg-slate-50 p-3">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <TrendingUp
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-emerald-600"
                  />
                  <span>Visitors (30d)</span>
                </div>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-950">
                  {formatVisitorValue(visitorStats.monthlyVisitors)}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Interactive X Profile Modal */}
      <AnimatePresence>
        {profileModal ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="creator-profile-name"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-xs"
            onClick={() => setProfileModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <AiCreatorAvatar
                    name={profileModal.name}
                    initials={profileModal.initials}
                    avatarSrc={profileModal.avatarSrc}
                    size="lg"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h2
                        id="creator-profile-name"
                        className="text-lg font-semibold text-slate-950"
                      >
                        {profileModal.name}
                      </h2>
                      {profileModal.verified ? (
                        <BadgeCheck
                          aria-label="Verified account"
                          className="h-4.5 w-4.5 text-blue-600"
                        />
                      ) : null}
                    </div>
                    <p className="text-sm text-slate-600">
                      {profileModal.handle} · {profileModal.role}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-600">
                      <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{profileModal.location}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setProfileModal(null)}
                  aria-label="Close profile modal"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {profileModal.bio}
              </p>

              <div className="mt-4">
                <p className="text-xs font-semibold text-slate-700">
                  Featured AI agents
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {profileModal.agentStack.map((agent) => (
                    <span
                      key={agent}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800"
                    >
                      <AiAgentLogo agent={agent} size="sm" />
                      <span>{agent}</span>
                    </span>
                  ))}
                </div>
              </div>

              {profilePosts.length > 0 ? (
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold text-slate-700">
                    Recent post
                  </p>
                  <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-slate-700">
                    {profilePosts[0].body}
                  </p>
                </div>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={profileModal.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  <span>Open X profile</span>
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCreatorFilter(profileModal.id);
                    setProfileModal(null);
                  }}
                  className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Filter feed
                </button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
