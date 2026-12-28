import { ArrowUpRight } from "lucide-react";

const SECURITY_BARS = [
  {
    label: "Require credentials (Astrix, 5,200+ servers)",
    value: 88,
    colorClass: "bg-[#0F172A]",
    textClass: "text-[#0F172A]",
  },
  {
    label: "File ops prone to path traversal (Endor Labs, 2,614 servers)",
    value: 82,
    colorClass: "bg-[#DC2626]",
    textClass: "text-[#DC2626]",
  },
  {
    label: "Vulnerable to command injection (Equixly)",
    value: 43,
    colorClass: "bg-[#D97706]",
    textClass: "text-[#B45309]",
  },
  {
    label: "Vulnerable to SSRF (BlueRock Security, 7,000+ servers)",
    value: 36.7,
    colorClass: "bg-[#4F46E5]",
    textClass: "text-[#4F46E5]",
  },
  {
    label: "Use OAuth authentication (Astrix, 5,200+ servers)",
    value: 8.5,
    colorClass: "bg-[#16A34A]",
    textClass: "text-[#15803D]",
  },
] as const;

const STAT_CARDS = [
  {
    metric: "97M+",
    label: "Monthly SDK downloads (Python & TS)",
    source: "Dec 2025 ecosystem update",
    accent: "text-[#4F46E5]",
  },
  {
    metric: "53%",
    label: "Rely on static API keys or PATs",
    source: "Astrix audit (Oct 2025)",
    accent: "text-[#0F172A]",
  },
  {
    metric: "492",
    label: "Public MCP servers with zero auth",
    source: "Trend Micro (July 2025)",
    accent: "text-[#DC2626]",
  },
  {
    metric: "+540%",
    label: "Surge in prompt-injection reports",
    source: "HackerOne (via DevSecOps)",
    accent: "text-[#D97706]",
  },
] as const;

const AUTH_ROWS = [
  {
    standard: "stdio transport",
    badgeClass: "border-slate-200 bg-slate-100 text-[#0F172A]",
    role: "Local developer tools and CLI processes",
    detail: "Reads credentials from environment variables; skips HTTP OAuth flow",
  },
  {
    standard: "OAuth 2.1 + PKCE",
    badgeClass: "border-emerald-200 bg-emerald-50 text-[#15803D]",
    role: "Remote HTTP-based MCP servers",
    detail: "PKCE required for all clients to prevent authorization code interception",
  },
  {
    standard: "RFC 9728",
    badgeClass: "border-indigo-200 bg-indigo-50 text-[#4F46E5]",
    role: "Protected Resource Metadata",
    detail: "Lets MCP clients discover authorization server endpoints dynamically",
  },
  {
    standard: "RFC 8707",
    badgeClass: "border-indigo-200 bg-indigo-50 text-[#4F46E5]",
    role: "Resource Indicators",
    detail: "Binds tokens to the canonical server URI via the resource parameter",
  },
  {
    standard: "RFC 8414 / 7591",
    badgeClass: "border-slate-200 bg-slate-100 text-[#0F172A]",
    role: "Server metadata & client registration",
    detail: "Standardizes auth discovery and dynamic client registration workflows",
  },
] as const;

const MCPA_DOMAINS = [
  { label: "Interactions & Execution", value: 26, colorClass: "bg-[#4F46E5]" },
  { label: "Security & Governance", value: 24, colorClass: "bg-[#0F172A]" },
  { label: "Use Cases & Ecosystem", value: 20, colorClass: "bg-[#16A34A]" },
  { label: "MCP Fundamentals", value: 16, colorClass: "bg-[#D97706]" },
  { label: "Architecture & Components", value: 14, colorClass: "bg-[#64748B]" },
] as const;

export function McpSecurityStatsGrid() {
  return (
    <figure className="my-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
      <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm font-semibold text-[#0F172A]">
          MCP Adoption vs. Public Server Security Findings
        </span>
        <a
          href="https://www.practical-devsecops.com/mcp-security-statistics/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-xs font-medium text-[#4F46E5] hover:text-[#4338CA]"
        >
          <span>Practical DevSecOps</span>
          <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
        </a>
      </figcaption>

      <div className="mt-4 space-y-3">
        {SECURITY_BARS.map((bar) => (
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

export function McpAuthAndMcpaPanel() {
  return (
    <div className="my-6 space-y-6">
      <figure className="rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
        <div className="flex flex-col gap-1 border-b border-[#E2E8F0] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <figcaption className="text-sm font-semibold text-[#0F172A]">
            MCP Transport &amp; Authorization Standards Reference
          </figcaption>
          <a
            href="https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-xs font-medium text-[#4F46E5] hover:text-[#4338CA]"
          >
            <span>MCP Authorization Spec</span>
            <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
          </a>
        </div>

        <div className="table-wrapper">
          <table className="responsive-table text-left text-sm">
            <thead className="bg-[#F8FAFC] text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              <tr>
                <th className="px-5 py-3">Transport / Standard</th>
                <th className="px-4 py-3">Role in Production MCP</th>
                <th className="px-5 py-3">Key Requirement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {AUTH_ROWS.map((row) => (
                <tr key={row.standard} className="align-top">
                  <td data-label="Standard" className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${row.badgeClass}`}
                    >
                      {row.standard}
                    </span>
                  </td>
                  <td
                    data-label="Role"
                    className="px-4 py-3.5 text-xs font-medium text-[#0F172A] sm:text-sm"
                  >
                    {row.role}
                  </td>
                  <td
                    data-label="Requirement"
                    className="px-5 py-3.5 text-xs leading-relaxed text-[#475569] sm:text-sm"
                  >
                    {row.detail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>

      <figure className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
        <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm font-semibold text-[#0F172A]">
            Linux Foundation MCPA Exam Domain Weights (90 min, 2026-07-28 release)
          </span>
          <a
            href="https://training.linuxfoundation.org/certifications/model-context-protocol-associate-mcpa/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-xs font-medium text-[#4F46E5] hover:text-[#4338CA]"
          >
            <span>Linux Foundation MCPA</span>
            <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
          </a>
        </figcaption>

        <div
          role="img"
          aria-label="MCPA exam weights: 26% Interactions and Execution, 24% Security and Governance, 20% Use Cases and Ecosystem, 16% MCP Fundamentals, 14% Architecture and Components."
          className="mt-4 flex h-4 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
        >
          {MCPA_DOMAINS.map((domain) => (
            <div
              key={domain.label}
              style={{ width: `${domain.value}%` }}
              className={domain.colorClass}
            />
          ))}
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {MCPA_DOMAINS.map((domain) => (
            <div
              key={domain.label}
              className="flex items-start gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs"
            >
              <span
                aria-hidden="true"
                className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${domain.colorClass}`}
              />
              <div>
                <p className="font-semibold text-[#0F172A]">{domain.value}%</p>
                <p className="text-[11px] leading-snug text-[#475569]">
                  {domain.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </figure>
    </div>
  );
}
