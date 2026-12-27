import { ArrowUpRight } from "lucide-react";

const GAP_BARS = [
  {
    label: "Teams running AI evals (up from 71% last year)",
    value: 87,
    colorClass: "bg-[#4F46E5]",
    textClass: "text-[#4F46E5]",
  },
  {
    label: "Involve subject-matter experts in eval workflows",
    value: 56,
    colorClass: "bg-[#0F172A]",
    textClass: "text-[#0F172A]",
  },
  {
    label: "Use production data to catch regressions",
    value: 31,
    colorClass: "bg-[#D97706]",
    textClass: "text-[#B45309]",
  },
  {
    label: "Very confident detecting regressions in production",
    value: 12,
    colorClass: "bg-[#DC2626]",
    textClass: "text-[#DC2626]",
  },
] as const;

const STAT_CARDS = [
  {
    metric: "39.6%",
    label: "AI-first job postings listing eval skills",
    source: "HeroHunt 2026 (JobsByCulture)",
    accent: "text-[#4F46E5]",
  },
  {
    metric: "$500k-$850k",
    label: "Anthropic Model Evals total comp band",
    source: "HeroHunt 2026 (Anthropic careers)",
    accent: "text-[#16A34A]",
  },
  {
    metric: "95%",
    label: "GenAI pilots with no measurable P&L impact",
    source: "MIT NANDA (via HeroHunt)",
    accent: "text-[#DC2626]",
  },
  {
    metric: "33%",
    label: "Cite security/compliance as #1 blocker",
    source: "LangChain (up from 16%)",
    accent: "text-[#D97706]",
  },
] as const;

const GRADER_ROWS = [
  {
    type: "Code-based graders",
    badgeClass: "border-indigo-200 bg-indigo-50 text-[#4F46E5]",
    checks:
      "Exact or regex match, binary pass/fail tests, static analysis, tool-call parameters, transcript counts",
    strength: "Fast, cheap, objective, reproducible, and easy to debug",
    limit: "Brittle to valid phrasings and weak on subjective quality",
  },
  {
    type: "Model-based graders",
    badgeClass: "border-emerald-200 bg-emerald-50 text-[#15803D]",
    checks:
      "Rubric-based LLM-as-a-judge scoring for faithfulness, helpfulness, tone, or policy adherence",
    strength: "Handles open-ended text and scales across large datasets",
    limit: "Needs calibration against human labels to avoid drift",
  },
  {
    type: "Human graders",
    badgeClass: "border-slate-200 bg-slate-100 text-[#0F172A]",
    checks:
      "Subject-matter expert review, pass/fail critiques, and edge-case adjudication",
    strength: "Captures domain nuance and real user standards",
    limit: "Slow and expensive to run on every code commit",
  },
] as const;

export function AiEvalsDemandStats() {
  return (
    <figure className="my-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
      <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm font-semibold text-[#0F172A]">
          The AI Evals Confidence Gap &amp; Hiring Market Snapshot
        </span>
        <a
          href="https://www.langchain.com/state-of-agent-engineering"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#4F46E5] hover:text-[#4338CA]"
        >
          <span>LangChain State of Agent Engineering</span>
          <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
        </a>
      </figcaption>

      <div className="mt-4 space-y-3">
        {GAP_BARS.map((bar) => (
          <div key={bar.label}>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-[#475569]">{bar.label}</span>
              <span className={`font-semibold ${bar.textClass}`}>
                {bar.value}%
              </span>
            </div>
            <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
              <div
                style={{ width: `${bar.value}%` }}
                className={`h-full rounded-full ${bar.colorClass}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STAT_CARDS.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs"
          >
            <p className={`text-xl font-bold tracking-tight ${card.accent}`}>
              {card.metric}
            </p>
            <p className="mt-1 text-xs font-medium leading-snug text-[#0F172A]">
              {card.label}
            </p>
            <p className="mt-2 text-[11px] text-[#64748B]">{card.source}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function AiEvalsGraderTable() {
  return (
    <figure className="my-6 rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
      <div className="flex flex-col gap-1 border-b border-[#E2E8F0] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <figcaption className="text-sm font-semibold text-[#0F172A]">
          Three Grader Types for Production AI Evaluations
        </figcaption>
        <a
          href="https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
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
              <th className="px-5 py-3">Grader Type</th>
              <th className="px-4 py-3">What It Checks</th>
              <th className="px-4 py-3">Main Strength</th>
              <th className="px-5 py-3">Key Limitation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {GRADER_ROWS.map((row) => (
              <tr key={row.type} className="align-top">
                <td data-label="Grader" className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${row.badgeClass}`}
                  >
                    {row.type}
                  </span>
                </td>
                <td
                  data-label="Checks"
                  className="px-4 py-4 text-xs leading-relaxed text-[#475569] sm:text-sm"
                >
                  {row.checks}
                </td>
                <td
                  data-label="Strength"
                  className="px-4 py-4 text-xs leading-relaxed text-[#0F172A] sm:text-sm"
                >
                  {row.strength}
                </td>
                <td
                  data-label="Limitation"
                  className="px-5 py-4 text-xs leading-relaxed text-[#475569] sm:text-sm"
                >
                  {row.limit}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:grid-cols-2 sm:p-5">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
          <p className="font-mono text-xs font-bold text-[#4F46E5]">pass@k</p>
          <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
            Probability an agent succeeds at least once in <strong className="text-[#0F172A]">k</strong> tries. Best when one valid solution solves the task.
          </p>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
          <p className="font-mono text-xs font-bold text-[#0F172A]">pass^k</p>
          <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
            Probability <strong className="text-[#0F172A]">all k</strong> attempts succeed. Best for high-stakes enterprise workflows demanding consistency.
          </p>
        </div>
      </div>
    </figure>
  );
}
