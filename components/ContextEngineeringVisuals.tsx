import { ArrowUpRight, Database, Filter, Layers, Minimize2 } from "lucide-react";

const COMPARISON_ROWS = [
  {
    dimension: "Core Question",
    prompt: "How should we phrase this instruction?",
    context: "What exact state, data, and tools belong in this model call?",
  },
  {
    dimension: "Scope",
    prompt: "Static single-turn prompt or system message",
    context: "Dynamic multi-turn, multi-agent runtime pipeline",
  },
  {
    dimension: "Primary Inputs",
    prompt: "Wording, role framing, output schema, few-shot examples",
    context: "System rules, retrieved chunks, memory, tool schemas, history",
  },
  {
    dimension: "Main Failure Mode",
    prompt: "Ambiguous wording or formatting drift",
    context: "Context rot, distractor overload, stale memory, token bloat",
  },
  {
    dimension: "Core Tools",
    prompt: "Prompt templates and regression test cases",
    context: "Compaction loops, scratchpads, hybrid retrieval, sub-agents",
  },
] as const;

const STRATEGY_CARDS = [
  {
    step: "01",
    title: "Write Context",
    subtitle: "External persistence",
    description:
      "Save facts, intermediate plans, and task checklists outside the window in scratchpads or persistent memory.",
    icon: Database,
    badgeClass: "border-indigo-200 bg-indigo-50 text-[#4F46E5]",
  },
  {
    step: "02",
    title: "Select Context",
    subtitle: "Just-in-time retrieval",
    description:
      "Pull only the specific files, memory notes, and chunks required for the current step to avoid stale copies.",
    icon: Filter,
    badgeClass: "border-emerald-200 bg-emerald-50 text-[#15803D]",
  },
  {
    step: "03",
    title: "Compress Context",
    subtitle: "Compaction & pruning",
    description:
      "Summarize completed milestones and drop noisy raw tool logs before opening a fresh working window.",
    icon: Minimize2,
    badgeClass: "border-amber-200 bg-amber-50 text-[#B45309]",
  },
  {
    step: "04",
    title: "Isolate Context",
    subtitle: "Sub-agent windows",
    description:
      "Delegate focused subtasks to specialized sub-agents so raw search dumps stay out of the main coordinator.",
    icon: Layers,
    badgeClass: "border-slate-200 bg-slate-100 text-[#0F172A]",
  },
] as const;

export function ContextPromptComparisonTable() {
  return (
    <figure className="my-6 rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
      <div className="flex flex-col gap-1 border-b border-[#E2E8F0] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <figcaption className="text-sm font-semibold text-[#0F172A]">
          Prompt Engineering vs. Context Engineering
        </figcaption>
        <a
          href="https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#4F46E5] hover:text-[#4338CA]"
        >
          <span>Anthropic Engineering</span>
          <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
        </a>
      </div>

      <div className="table-wrapper">
        <table className="responsive-table text-left text-sm">
          <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wide text-[#64748B]">
            <tr>
              <th className="px-5 py-3">Dimension</th>
              <th className="px-4 py-3">Prompt Engineering</th>
              <th className="px-5 py-3">Context Engineering</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.dimension} className="align-top">
                <td
                  data-label="Dimension"
                  className="px-5 py-3.5 text-xs font-semibold text-[#0F172A] sm:text-sm"
                >
                  {row.dimension}
                </td>
                <td
                  data-label="Prompt Eng."
                  className="px-4 py-3.5 text-xs leading-relaxed text-[#475569] sm:text-sm"
                >
                  {row.prompt}
                </td>
                <td
                  data-label="Context Eng."
                  className="px-5 py-3.5 text-xs font-medium leading-relaxed text-[#0F172A] sm:text-sm"
                >
                  {row.context}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export function ContextStrategiesGrid() {
  return (
    <figure className="my-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
      <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm font-semibold text-[#0F172A]">
          Four Core Context Engineering Strategies
        </span>
        <a
          href="https://blog.langchain.com/context-engineering-for-agents/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#4F46E5] hover:text-[#4338CA]"
        >
          <span>LangChain Framework</span>
          <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
        </a>
      </figcaption>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {STRATEGY_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${card.badgeClass}`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-bold text-[#94A3B8]">
                  {card.step}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-[#0F172A]">
                {card.title}
              </p>
              <p className="text-xs font-medium text-[#4F46E5]">
                {card.subtitle}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col gap-1 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#0F172A]">
          <strong className="font-semibold">Empirical basis:</strong> Chroma evaluated{" "}
          <strong className="font-semibold">18 LLMs</strong> (GPT-4.1, Claude 4, Gemini 2.5, Qwen3) and confirmed reliability degrades as input length grows.
        </p>
        <a
          href="https://research.trychroma.com/context-rot"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-[#B45309] hover:text-[#92400E]"
        >
          <span>Context Rot Report</span>
          <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
        </a>
      </div>
    </figure>
  );
}
