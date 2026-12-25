"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { AiAgentLogo } from "@/components/ai/AiAgentLogo";
import { useToast } from "@/components/ui/Toast";
import {
  DOTS_RULE_CATEGORIES,
  DOTS_SAFETY_RULES,
  type DotsRuleCategory,
} from "@/lib/ai-hub-data";

type RuleTab = "All Rules" | DotsRuleCategory;

export function DotsSafetyRulesLibrary() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<RuleTab>("All Rules");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const tabs: RuleTab[] = ["All Rules", ...DOTS_RULE_CATEGORIES];

  const visibleRules =
    activeTab === "All Rules"
      ? DOTS_SAFETY_RULES
      : DOTS_SAFETY_RULES.filter((rule) => rule.category === activeTab);

  const handleCopy = async (id: string, text: string, title: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      showToast({
        tone: "success",
        title: "Rule copied",
        description: `Paste "${title}" into your ChatGPT Dots custom rules.`,
      });
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      showToast({
        tone: "error",
        title: "Copy failed",
        description: "Please select and copy the rule text manually.",
      });
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter ChatGPT Dots rules by category"
          className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`relative cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "text-slate-900"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="rules-tab-pill"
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

        <p className="font-mono text-xs font-medium text-slate-700">
          {visibleRules.length} rules
        </p>
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleRules.map((rule) => {
            const isCopied = copiedId === rule.id;
            return (
              <motion.article
                layout
                key={rule.id}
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
                        <AiAgentLogo agent="ChatGPT Dots" size="sm" />
                        <span>{rule.riskTag}</span>
                      </span>
                      <span className="text-xs font-medium text-slate-600">
                        {rule.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(rule.id, rule.ruleText, rule.title)
                      }
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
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
                  </div>

                  <h2 className="mt-3 text-base font-semibold text-slate-950">
                    {rule.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {rule.summary}
                  </p>

                  <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-900">
                    {rule.ruleText}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
