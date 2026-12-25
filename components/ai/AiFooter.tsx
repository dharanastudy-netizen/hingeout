import Link from "next/link";

export function AiFooter() {
  return (
    <footer className="bg-slate-950 py-12 text-slate-300">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              href="/ai"
              className="inline-flex items-center gap-2 text-white"
            >
              <span className="text-base font-bold tracking-tight">
                HingeOut
              </span>
              <span className="rounded-md bg-blue-500/20 px-2 py-0.5 text-xs font-semibold text-blue-200">
                AI
              </span>
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              Independent US Personal AI Agents Hub. Workflows, invite pools,
              and safety guardrails verified with the community. Not affiliated
              with OpenAI, Anthropic, or Meta.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h2 className="text-xs font-semibold text-white">
                Agent Hubs
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/ai" className="hover:text-white">
                    Personal AI Hub
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai/instinct-invites"
                    className="hover:text-white"
                  >
                    Instinct Invite Pool
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai/chatgpt-dots-rules"
                    className="hover:text-white"
                  >
                    ChatGPT Dots Rules
                  </Link>
                </li>
                <li>
                  <Link href="/ai/claude-duet" className="hover:text-white">
                    Claude Duet Hub
                  </Link>
                </li>
                <li>
                  <Link href="/ai/meta-muse" className="hover:text-white">
                    Meta Muse Hub
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-white">
                Safety Guides
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link
                    href="/ai/guides/dotmail-auto-reply-to-cc-safety-guide"
                    className="hover:text-white"
                  >
                    Dotmail To/Cc Safety
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai/guides/chatgpt-wallet-spending-limits-and-biometrics"
                    className="hover:text-white"
                  >
                    Wallet $25 Spend Caps
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai/guides/instinct-at-capacity-and-invite-errors"
                    className="hover:text-white"
                  >
                    Instinct Capacity Errors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai/guides/claude-duet-mac-privacy-and-scheduled-briefs"
                    className="hover:text-white"
                  >
                    Claude Duet Mac Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai/guides/meta-muse-secure-vm-and-48h-referral-guide"
                    className="hover:text-white"
                  >
                    Muse VM &amp; 48h Bonus
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-white">
                Workflows &amp; More
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/ai/workflows" className="hover:text-white">
                    All 15 Workflows
                  </Link>
                </li>
                <li>
                  <Link href="/ai/compare" className="hover:text-white">
                    Compare Agents (USD)
                  </Link>
                </li>
                <li>
                  <Link href="/ai/feed" className="hover:text-white">
                    X Community Feed
                  </Link>
                </li>
                <li>
                  <Link href="/" className="text-white hover:underline">
                    hingeout.com
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} HingeOut AI Hub. US community edition.</p>
          <p>Community-verified invite links · USD pricing</p>
        </div>
      </div>
    </footer>
  );
}
