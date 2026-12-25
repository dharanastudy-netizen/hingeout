"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  type AgentBrandId,
  AiAgentLogo,
} from "@/components/ai/AiAgentLogo";
import {
  AGENT_COMPARISON_DATA,
  AGENT_SELECTOR_OPTIONS,
  type SelectorNeedId,
} from "@/lib/ai-hub-data";

export function AgentComparisonExplorer() {
  const [selectedNeed, setSelectedNeed] =
    useState<SelectorNeedId>("text-personal");

  const activeSelector =
    AGENT_SELECTOR_OPTIONS.find((item) => item.id === selectedNeed) ??
    AGENT_SELECTOR_OPTIONS[0];

  return (
    <div className="space-y-10">
      {/* Interactive Selector */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-8">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
            Which agent fits you?
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            Select your primary US workflow to highlight the best match below.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Which agent fits you?"
          className="mt-5 grid gap-1 rounded-lg bg-slate-100 p-1 sm:grid-cols-3"
        >
          {AGENT_SELECTOR_OPTIONS.map((option) => {
            const selected = option.id === selectedNeed;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setSelectedNeed(option.id)}
                className={`relative cursor-pointer rounded-md px-3.5 py-2.5 text-left transition-colors ${
                  selected
                    ? "text-slate-950"
                    : "text-slate-700 hover:text-slate-950"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="compare-selector-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-md bg-white shadow-2xs"
                  />
                ) : null}
                <div className="relative z-10 text-sm font-semibold text-slate-950">
                  {option.label}
                </div>
                <div className="relative z-10 mt-0.5 text-xs text-slate-600">
                  {option.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeSelector.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-blue-100 bg-blue-50/60 p-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-200/80 bg-white">
              <AiAgentLogo
                agent={activeSelector.recommendedAgentName as AgentBrandId}
                size="md"
              />
            </span>
            <div>
              <p className="text-xs font-semibold text-blue-700">
                Recommended: {activeSelector.recommendedAgentName}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-800">
                {activeSelector.reason}
              </p>
            </div>
          </div>
          <Link
            href={activeSelector.quickLinkHref}
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            {activeSelector.quickLinkLabel}
          </Link>
        </motion.div>
      </section>

      {/* Feature & USD Comparison */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
            Feature &amp; USD pricing comparison
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            The highlighted agent matches your selected workflow above.
          </p>
        </div>

        {/* Mobile Card Stack (< md) */}
        <div className="grid gap-4 md:hidden">
          {AGENT_COMPARISON_DATA.map((agent) => {
            const isRecommended =
              agent.bestForSelectors.includes(selectedNeed);
            const isAmber = agent.accessTone === "amber";

            return (
              <article
                key={agent.id}
                className={`rounded-xl border bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] ${
                  isRecommended
                    ? "border-blue-600 ring-1 ring-blue-600/30"
                    : "border-slate-200"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AiAgentLogo
                      agent={agent.name as AgentBrandId}
                      size="md"
                    />
                    <h3 className="text-base font-semibold text-slate-950">
                      {agent.name}
                    </h3>
                    {isRecommended ? (
                      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">
                        <Check aria-hidden="true" className="h-3 w-3" />
                        <span>Best fit</span>
                      </span>
                    ) : null}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      isAmber
                        ? "border-amber-200 bg-amber-50 text-amber-800"
                        : "border-emerald-200/70 bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isAmber ? "bg-amber-600" : "bg-emerald-600"
                      }`}
                    />
                    <span>{agent.accessLabel}</span>
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-600">
                  {agent.accessDetail}
                </p>

                <div className="mt-4 space-y-3 border-t border-slate-100 pt-3.5 text-sm">
                  <div>
                    <p className="text-xs font-semibold text-slate-700">
                      Pricing (USD)
                    </p>
                    <ul className="mt-1 space-y-0.5 font-medium text-slate-900">
                      {agent.pricingLines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-700">
                      Channels
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {agent.channels.map((channel) => (
                        <span
                          key={channel}
                          className="whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                        >
                          {channel}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-700">
                      Connectors &amp; payments
                    </p>
                    <ul className="mt-1 space-y-1 text-slate-700">
                      {agent.connectorsAndPayments.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <Check
                            aria-hidden="true"
                            className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-700">
                      Best US use case
                    </p>
                    <p className="mt-0.5 leading-relaxed text-slate-700">
                      {agent.bestUsUseCase}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop Data Table (md+) */}
        <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                  <th className="w-36 px-4 py-3.5">Agent</th>
                  <th className="w-44 px-4 py-3.5">Access status</th>
                  <th className="w-44 px-4 py-3.5">Pricing (USD)</th>
                  <th className="w-48 px-4 py-3.5">Channels</th>
                  <th className="w-56 px-4 py-3.5">
                    Connectors &amp; payments
                  </th>
                  <th className="px-4 py-3.5">Best US use case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {AGENT_COMPARISON_DATA.map((agent) => {
                  const isRecommended =
                    agent.bestForSelectors.includes(selectedNeed);
                  const isAmber = agent.accessTone === "amber";

                  return (
                    <tr
                      key={agent.id}
                      className={`align-top transition-colors ${
                        isRecommended
                          ? "border-l-2 border-l-blue-600 bg-blue-50/40"
                          : "bg-white hover:bg-slate-50/70"
                      }`}
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2 whitespace-nowrap font-semibold text-slate-950">
                          <AiAgentLogo
                            agent={agent.name as AgentBrandId}
                            size="sm"
                          />
                          <span>{agent.name}</span>
                        </div>
                        {isRecommended ? (
                          <span className="mt-2 inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">
                            <Check aria-hidden="true" className="h-3 w-3" />
                            <span>Best fit</span>
                          </span>
                        ) : null}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                            isAmber
                              ? "border-amber-200 bg-amber-50 text-amber-800"
                              : "border-emerald-200/70 bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isAmber ? "bg-amber-600" : "bg-emerald-600"
                            }`}
                          />
                          <span>{agent.accessLabel}</span>
                        </span>
                        <p className="mt-1.5 text-xs leading-snug text-slate-600">
                          {agent.accessDetail}
                        </p>
                      </td>

                      <td className="px-4 py-4 text-sm font-medium text-slate-900">
                        <ul className="space-y-1">
                          {agent.pricingLines.map((line) => (
                            <li key={line} className="whitespace-nowrap">
                              {line}
                            </li>
                          ))}
                        </ul>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {agent.channels.map((channel) => (
                            <span
                              key={channel}
                              className="inline-flex whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                            >
                              {channel}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <ul className="space-y-1.5 text-sm text-slate-700">
                          {agent.connectorsAndPayments.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-1.5 leading-snug"
                            >
                              <Check
                                aria-hidden="true"
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </td>

                      <td className="px-4 py-4 text-sm leading-relaxed text-slate-700">
                        {agent.bestUsUseCase}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-600">
          <span>Explore dedicated resources:</span>
          <div className="flex flex-wrap gap-4 font-medium text-blue-600">
            <Link
              href="/ai/instinct-invites"
              className="inline-flex items-center gap-1 hover:text-blue-700"
            >
              <span>Instinct Invite Pool</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/ai/chatgpt-dots-rules"
              className="inline-flex items-center gap-1 hover:text-blue-700"
            >
              <span>Dots Safety Rules</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/ai/feed"
              className="inline-flex items-center gap-1 hover:text-blue-700"
            >
              <span>Community Feed</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
