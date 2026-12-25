"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AiAgentLogo } from "@/components/ai/AiAgentLogo";
import { useToast } from "@/components/ui/Toast";
import {
  AI_FEATURED_WORKFLOWS,
  WORKFLOW_CATEGORIES,
  type WorkflowCategory,
} from "@/lib/ai-hub-data";

type FilterValue = "All" | WorkflowCategory;

interface AiWorkflowsExplorerProps {
  showAll?: boolean;
  limit?: number;
  hideDirectoryLink?: boolean;
}

export function AiWorkflowsExplorer({
  showAll = false,
  limit = 6,
  hideDirectoryLink = false,
}: AiWorkflowsExplorerProps) {
  const { showToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const tabs: FilterValue[] = ["All", ...WORKFLOW_CATEGORIES];

  const matchingWorkflows =
    selectedCategory === "All"
      ? AI_FEATURED_WORKFLOWS
      : AI_FEATURED_WORKFLOWS.filter(
          (item) => item.category === selectedCategory,
        );

  const visibleWorkflows =
    showAll || selectedCategory !== "All"
      ? matchingWorkflows
      : matchingWorkflows.slice(0, limit);

  const handleCopyPrompt = async (
    id: string,
    prompt: string,
    title: string,
  ) => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedId(id);
      showToast({
        tone: "success",
        title: "Prompt copied",
        description: `"${title}" copied to clipboard.`,
      });
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      showToast({
        tone: "error",
        title: "Copy failed",
        description: "Please select and copy the prompt manually.",
      });
    }
  };

  return (
    <section
      id="workflows"
      className="border-t border-slate-200/80 bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
              Copyable cross-agent workflows
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              Ready-to-use prompts for Dotmail triage, USD spend caps, Mac
              meetings, 24/7 schedules, and US shopping alerts.
            </p>
          </div>

          {!hideDirectoryLink ? (
            <Link
              href="/ai/workflows"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              <span>Browse all {AI_FEATURED_WORKFLOWS.length} workflows</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </div>

        <div
          role="tablist"
          aria-label="Filter AI workflows by category"
          className="mt-5 inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
        >
          {tabs.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab)}
                className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "text-slate-900"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="workflow-tab-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-md bg-white shadow-2xs"
                  />
                ) : null}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleWorkflows.map((workflow) => {
              const isCopied = copiedId === workflow.id;
              return (
                <motion.article
                  layout
                  key={workflow.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                          <AiAgentLogo agent={workflow.agent} size="sm" />
                          <span>{workflow.agent}</span>
                        </span>
                        <span className="text-xs font-medium text-slate-600">
                          {workflow.category}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopyPrompt(
                            workflow.id,
                            workflow.prompt,
                            workflow.title,
                          )
                        }
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          isCopied
                            ? "border-emerald-200/60 bg-emerald-50 text-emerald-700"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {isCopied ? (
                          <span>Copied ✓</span>
                        ) : (
                          <>
                            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <h3 className="mt-3 text-base font-semibold text-slate-950">
                      <Link
                        href={`/ai/workflows/${workflow.slug}`}
                        className="hover:text-blue-700"
                      >
                        {workflow.title}
                      </Link>
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {workflow.problem}
                    </p>

                    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-900">
                      {workflow.prompt}
                    </div>
                  </div>

                  <div className="mt-4 space-y-3 border-t border-slate-100 pt-3.5">
                    <p className="text-sm leading-relaxed text-slate-700">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                        <Check
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-emerald-600"
                        />
                        Expected result:
                      </span>{" "}
                      {workflow.expectedResult}
                    </p>

                    <Link
                      href={`/ai/workflows/${workflow.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
                    >
                      <span>Full setup guide</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {!showAll &&
        selectedCategory === "All" &&
        matchingWorkflows.length > limit &&
        !hideDirectoryLink ? (
          <div className="mt-8 flex justify-center">
            <Link
              href="/ai/workflows"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
            >
              <span>
                View all {AI_FEATURED_WORKFLOWS.length} US workflows &amp; setup
                guides
              </span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
