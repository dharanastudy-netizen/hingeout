const GROWTH_BARS = [
  { period: "2024", postings: "~200", widthPct: 4, barClass: "bg-[#94A3B8]" },
  { period: "2025", postings: "~1,200", widthPct: 23, barClass: "bg-[#2563EB]" },
  {
    period: "Jan-Jul 2026",
    postings: "5,200+",
    widthPct: 100,
    barClass: "bg-[#4F46E5]",
  },
] as const;

const ARCHETYPES = [
  {
    label: "Builder FDE",
    value: 60,
    colorClass: "bg-[#4F46E5]",
    textClass: "text-[#4F46E5]",
  },
  {
    label: "Sales Engineer+",
    value: 30,
    colorClass: "bg-[#0F172A]",
    textClass: "text-[#0F172A]",
  },
  {
    label: "Internal Tools",
    value: 10,
    colorClass: "bg-[#94A3B8]",
    textClass: "text-[#475569]",
  },
] as const;

const COMP_CARDS = [
  {
    metric: "$173,816",
    label: "Median disclosed base salary",
    source: "Bloomberry / Revealera (n = 1,000)",
    accent: "text-[#0F172A]",
  },
  {
    metric: "$280k-$320k",
    label: "Anthropic US FDE base band",
    source: "Greenhouse (SF / NYC / Seattle)",
    accent: "text-[#4F46E5]",
  },
  {
    metric: "70%",
    label: "Listings mentioning equity",
    source: "Bloomberry / Revealera (n = 1,000)",
    accent: "text-[#16A34A]",
  },
  {
    metric: "0%",
    label: "Quota-carrying in sample",
    source: "Bloomberry / Revealera (n = 1,000)",
    accent: "text-[#D97706]",
  },
] as const;

const SKILL_BARS = [
  { skill: "Python", pct: 66, group: "Core" },
  { skill: "TypeScript", pct: 35, group: "Core" },
  { skill: "AI Agents", pct: 35, group: "AI" },
  { skill: "AWS", pct: 32, group: "Cloud" },
  { skill: "LLM Experience", pct: 31, group: "AI" },
  { skill: "GCP", pct: 22, group: "Cloud" },
  { skill: "RAG", pct: 12, group: "AI" },
  { skill: "PyTorch", pct: 6, group: "ML" },
] as const;

export function FdeGrowthAndArchetypes() {
  return (
    <figure className="my-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <figcaption className="text-sm font-semibold text-[#0F172A]">
            US Forward Deployed Engineer Postings
          </figcaption>
          <p className="mt-0.5 text-xs text-[#64748B]">
            Source: Lightcast research (Sept 15, 2026)
          </p>

          <div className="mt-4 space-y-3">
            {GROWTH_BARS.map((row) => (
              <div key={row.period}>
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#475569]">{row.period}</span>
                  <span className="font-semibold text-[#0F172A]">
                    {row.postings}
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                  <div
                    style={{ width: `${row.widthPct}%` }}
                    className={`h-full rounded-full ${row.barClass}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-[#0F172A]">
            Three Archetypes Behind the FDE Title
          </p>
          <p className="mt-0.5 text-xs text-[#64748B]">
            Source: Bloomberry / Revealera (1,000 postings)
          </p>

          <div
            role="img"
            aria-label="60% Builder FDE, 30% Sales Engineer+, and 10% Internal Tools Builder."
            className="mt-4 flex h-4 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
          >
            {ARCHETYPES.map((segment) => (
              <div
                key={segment.label}
                style={{ width: `${segment.value}%` }}
                className={segment.colorClass}
              />
            ))}
          </div>

          <div className="mt-4 space-y-2 text-xs">
            {ARCHETYPES.map((segment) => (
              <div
                key={segment.label}
                className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-white px-3 py-2"
              >
                <span className="inline-flex items-center gap-2 text-[#475569]">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full ${segment.colorClass}`}
                  />
                  <span>{segment.label}</span>
                </span>
                <span className={`font-semibold ${segment.textClass}`}>
                  {segment.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

export function FdeCompAndStackGrid() {
  return (
    <figure className="my-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6">
      <figcaption className="text-sm font-semibold text-[#0F172A]">
        2026 Compensation Signals &amp; Top Technical Stack
      </figcaption>
      <p className="mt-0.5 text-xs text-[#64748B]">
        Verified from Bloomberry / Revealera (n = 1,000) and Anthropic live US
        Greenhouse listing
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {COMP_CARDS.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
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

      <div className="mt-6 border-t border-[#F1F5F9] pt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
          Share of FDE Postings Mentioning Each Skill (Bloomberry / Revealera)
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {SKILL_BARS.map((item) => (
            <div key={item.skill}>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#0F172A]">{item.skill}</span>
                <span className="font-semibold text-[#475569]">
                  {item.pct}%
                </span>
              </div>
              <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                <div
                  style={{ width: `${item.pct}%` }}
                  className={`h-full rounded-full ${
                    item.group === "AI"
                      ? "bg-[#4F46E5]"
                      : item.group === "Core"
                        ? "bg-[#0F172A]"
                        : item.group === "Cloud"
                          ? "bg-[#2563EB]"
                          : "bg-[#94A3B8]"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
