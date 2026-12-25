import { ArrowUpRight } from "lucide-react";

const POLICY_SPLIT = [
  {
    label: "Allow AI (with rules)",
    value: 46,
    colorClass: "bg-[#4F46E5]",
    textClass: "text-[#4F46E5]",
  },
  {
    label: "Ban AI outright",
    value: 34,
    colorClass: "bg-[#0F172A]",
    textClass: "text-[#0F172A]",
  },
  {
    label: "Case by case",
    value: 20,
    colorClass: "bg-[#94A3B8]",
    textClass: "text-[#475569]",
  },
] as const;

const STAT_CARDS = [
  {
    metric: "82%",
    label: "Find gen AI useful daily",
    source: "CoderPad 2026 (n > 650)",
    accent: "text-[#4F46E5]",
  },
  {
    metric: "54%",
    label: "Would lose productivity without AI",
    source: "CoderPad 2026 (n > 650)",
    accent: "text-[#0F172A]",
  },
  {
    metric: "34%",
    label: "Avg. productivity lift reported",
    source: "Karat report (400 leaders)",
    accent: "text-[#16A34A]",
  },
  {
    metric: "71%",
    label: "Say coding signal is harder to evaluate",
    source: "Karat report (400 leaders)",
    accent: "text-[#D97706]",
  },
] as const;

const COMPANY_MATRIX = [
  {
    company: "Meta",
    policy: "Allowed in designated round",
    policyNote: "Other rounds stay traditional",
    badgeClass: "border-indigo-200 bg-indigo-50 text-[#4F46E5]",
    tooling: "Sandboxed 3-panel CoderPad with built-in AI chat",
    scope: "60 minutes; multi-file bug fix, feature, edge cases",
    signal: "Code reading, verification, scoped prompts, debugging",
    sourceUrl:
      "https://www.hellointerview.com/blog/metas-ai-enabled-coding-interview-how-to-prepare",
    sourceLabel: "Hello Interview",
  },
  {
    company: "Canva",
    policy: "Expected",
    policyNote: "Replaced CS fundamentals round",
    badgeClass: "border-emerald-200 bg-emerald-50 text-[#15803D]",
    tooling: "Bring Your Own Environment (Cursor, Copilot, Claude)",
    scope: "Open-ended realistic engineering task",
    signal: "Planning, incremental steering, code ownership, trade-offs",
    sourceUrl:
      "https://www.canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews/",
    sourceLabel: "Canva Engineering",
  },
  {
    company: "Anthropic",
    policy: "Prohibited by default",
    policyNote: "Unless explicitly permitted",
    badgeClass: "border-slate-200 bg-slate-100 text-[#0F172A]",
    tooling: "Clean editor or platform per role instructions",
    scope: "Practical coding and unassisted live problem solving",
    signal: "First-principles logic, communication, edge-case rigor",
    sourceUrl: "https://www.anthropic.com/candidate-ai-guidance",
    sourceLabel: "Anthropic Guidance",
  },
] as const;

export function AiInterviewStatsGrid() {
  return (
    <figure className="my-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
      <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm font-semibold text-[#0F172A]">
          2026 Hiring Policy Split on AI in Technical Assessments
        </span>
        <span className="text-xs text-[#64748B]">
          Source: CoderPad State of Tech Hiring 2026
        </span>
      </figcaption>

      {/* Stacked percentage bar */}
      <div
        role="img"
        aria-label="46% allow AI with rules, 34% ban AI outright, and 20% decide case by case."
        className="mt-4 flex h-3.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
      >
        {POLICY_SPLIT.map((segment) => (
          <div
            key={segment.label}
            style={{ width: `${segment.value}%` }}
            className={segment.colorClass}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
        {POLICY_SPLIT.map((segment) => (
          <div key={segment.label} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 rounded-full ${segment.colorClass}`}
            />
            <span className={`font-semibold ${segment.textClass}`}>
              {segment.value}%
            </span>
            <span className="text-[#475569]">{segment.label}</span>
          </div>
        ))}
      </div>

      {/* Stat cards */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STAT_CARDS.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs"
          >
            <p className={`text-2xl font-bold tracking-tight ${card.accent}`}>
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

export function AiInterviewComparisonTable() {
  return (
    <figure className="my-6 rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
      <div className="border-b border-[#E2E8F0] px-5 py-3.5">
        <figcaption className="text-sm font-semibold text-[#0F172A]">
          Company Format Comparison: Meta vs. Canva vs. Anthropic
        </figcaption>
      </div>

      <div className="table-wrapper">
        <table className="responsive-table text-left text-sm">
          <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wide text-[#64748B]">
            <tr>
              <th className="px-5 py-3">Company</th>
              <th className="px-4 py-3">Default AI Policy</th>
              <th className="px-4 py-3">Format &amp; Tooling</th>
              <th className="px-4 py-3">Scope / Duration</th>
              <th className="px-5 py-3">Primary Signal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F5F9]">
            {COMPANY_MATRIX.map((row) => (
              <tr key={row.company} className="align-top">
                <td data-label="Company" className="px-5 py-4">
                  <div className="font-semibold text-[#0F172A]">
                    {row.company}
                  </div>
                  <a
                    href={row.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-0.5 text-xs font-medium text-[#4F46E5] hover:text-[#4338CA]"
                  >
                    <span>{row.sourceLabel}</span>
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </a>
                </td>
                <td data-label="AI Policy" className="px-4 py-4">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${row.badgeClass}`}
                  >
                    {row.policy}
                  </span>
                  <p className="mt-1.5 text-xs text-[#64748B]">
                    {row.policyNote}
                  </p>
                </td>
                <td
                  data-label="Tooling"
                  className="px-4 py-4 text-xs leading-relaxed text-[#475569] sm:text-sm"
                >
                  {row.tooling}
                </td>
                <td
                  data-label="Scope"
                  className="px-4 py-4 text-xs leading-relaxed text-[#475569] sm:text-sm"
                >
                  {row.scope}
                </td>
                <td
                  data-label="Grading Signal"
                  className="px-5 py-4 text-xs leading-relaxed text-[#0F172A] sm:text-sm"
                >
                  {row.signal}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
